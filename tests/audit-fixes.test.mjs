import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import { resolve } from "node:path";
import test from "node:test";
import sharp from "sharp";

const root = resolve(import.meta.dirname, "..");

test("old Search Console URLs redirect to the current post or about page", async () => {
	const toml = await readFile(resolve(root, "netlify.toml"), "utf8");
	const expected = [
		["/web-automation-testing/cypress-pitfalls/", "/blog/web-automation-testing/cypress-pitfalls/"],
		[
			"/web-automation-testing/best-alternatives-to-selenium/",
			"/blog/web-automation-testing/best-alternatives-to-selenium/",
		],
		[
			"/career-advice/tester-to-business-analyst-guide/",
			"/blog/career-advice/tester-to-business-analyst-guide/",
		],
		["/author/thucnguyen/", "/about/"],
	];
	for (const [from, to] of expected) {
		const rule = new RegExp(
			`from = "${from.replaceAll("/", "\\/")}"\\s+to = "${to.replaceAll("/", "\\/")}"\\s+status = 301`,
		);
		assert.match(toml, rule, `${from} should 301 to ${to}`);
	}
});

test("the first page load does not emit a second page_view", async () => {
	const { createPageViewTracker } = await import("../src/utils/analyticsPageView.mjs");
	const tracker = createPageViewTracker();

	assert.equal(tracker.onPageLoad("/"), null, "before GA config");
	tracker.markInitialPageView("/");
	assert.equal(tracker.onPageLoad("/"), null, "initial astro:page-load");
	assert.deepEqual(tracker.onPageLoad("/blog/"), {
		page_path: "/blog/",
	});
	assert.deepEqual(tracker.onPageLoad("/"), {
		page_path: "/",
	});
});

test("view-transition page views still send when GA becomes ready after the first event", async () => {
	const { createPageViewTracker } = await import("../src/utils/analyticsPageView.mjs");
	const tracker = createPageViewTracker();
	assert.equal(tracker.onPageLoad("/blog/"), null);
	tracker.markInitialPageView("/blog/");
	assert.deepEqual(tracker.onPageLoad("/about/"), { page_path: "/about/" });
});

test("share meta uses jpeg dimensions and twitter name attributes", async () => {
	const { socialMetaTags } = await import("../src/utils/socialMeta.mjs");
	const tags = socialMetaTags({
		title: "Example",
		description: "A post",
		url: "https://thucldnguyen.com/blog/example/",
		image: "https://thucldnguyen.com/_astro/example.jpg",
		width: 1200,
		height: 630,
		alt: "Example scene",
		siteName: "Thuc Nguyen",
		ogType: "article",
	});
	const byKey = Object.fromEntries(tags.map((tag) => [tag.key, tag]));
	assert.equal(byKey["og:image"].attr, "property");
	assert.equal(byKey["og:image"].content, "https://thucldnguyen.com/_astro/example.jpg");
	assert.equal(byKey["og:image:width"].content, "1200");
	assert.equal(byKey["og:image:height"].content, "630");
	assert.equal(byKey["og:image:alt"].content, "Example scene");
	assert.equal(byKey["og:image:type"].content, "image/jpeg");
	for (const key of [
		"twitter:card",
		"twitter:site",
		"twitter:creator",
		"twitter:title",
		"twitter:description",
		"twitter:image",
		"twitter:image:alt",
	]) {
		assert.equal(byKey[key].attr, "name", key);
	}
	assert.equal(byKey["twitter:site"].content, "@thucldnguyen");
	assert.equal(byKey["twitter:creator"].content, "@thucldnguyen");
	assert.equal(byKey["twitter:card"].content, "summary_large_image");
	assert.equal(tags.some((tag) => tag.attr === "property" && tag.key.startsWith("twitter:")), false);
});

function metaTags(html) {
	return [...html.matchAll(/<meta\b[^>]*>/gi)].map((match) => {
		const tag = match[0];
		const attr = tag.match(/\b(property|name)="([^"]+)"/);
		const content = tag.match(/\bcontent="([^"]*)"/);
		return {
			attr: attr?.[1],
			key: attr?.[2],
			content: content?.[1] ?? "",
		};
	});
}

async function htmlPages() {
	const { readdir } = await import("node:fs/promises");
	const pages = [];
	async function walk(dir) {
		for (const entry of await readdir(dir, { withFileTypes: true })) {
			const path = resolve(dir, entry.name);
			if (entry.isDirectory()) await walk(path);
			else if (entry.name.endsWith(".html")) pages.push(path);
		}
	}
	await walk(resolve(root, "dist"));
	return pages.filter((path) => !path.includes(`${resolve(root, "dist")}/keystatic`));
}

test("every built page has a compact jpeg share image and correct twitter tags", async () => {
	const pages = await htmlPages();
	assert.ok(pages.length > 10, "expected a production build in dist/");
	const failures = [];
	for (const page of pages) {
		const html = await readFile(page, "utf8");
		const tags = metaTags(html);
		const ogImage = tags.find((tag) => tag.key === "og:image");
		const width = tags.find((tag) => tag.key === "og:image:width");
		const height = tags.find((tag) => tag.key === "og:image:height");
		const alt = tags.find((tag) => tag.key === "og:image:alt");
		const type = tags.find((tag) => tag.key === "og:image:type");
		const label = page.slice(resolve(root, "dist").length);
		if (!ogImage?.content.startsWith("https://thucldnguyen.com/")) {
			failures.push(`${label} og:image is not an absolute site URL`);
		} else if (/\.webp($|\?)/i.test(ogImage.content)) {
			failures.push(`${label} og:image is webp`);
		} else if (!/\.(jpe?g|png)($|\?)/i.test(ogImage.content)) {
			failures.push(`${label} og:image is not jpg or png: ${ogImage.content}`);
		} else {
			const relative = new URL(ogImage.content).pathname;
			const file = resolve(root, "dist", relative.slice(1));
			const info = await stat(file);
			if (info.size > 300 * 1024) {
				failures.push(`${label} og:image is ${Math.round(info.size / 1024)} KB`);
			}
			const pixels = await sharp(file).metadata();
			if (pixels.width !== 1200 || pixels.height !== 630) {
				failures.push(`${label} og file is ${pixels.width}x${pixels.height}`);
			}
		}
		if (width?.content !== "1200" || height?.content !== "630") {
			failures.push(`${label} og size ${width?.content}x${height?.content}`);
		}
		if (!alt?.content) failures.push(`${label} missing og:image:alt`);
		if (type?.content !== "image/jpeg" && type?.content !== "image/png") {
			failures.push(`${label} og:image:type ${type?.content}`);
		}
		for (const tag of tags) {
			if (tag.key?.startsWith("twitter:") && tag.attr !== "name") {
				failures.push(`${label} ${tag.key} uses ${tag.attr}`);
			}
		}
		if (!html.includes("G-G0PBB91Q24")) {
			failures.push(`${label} missing GA4 id G-G0PBB91Q24`);
		}
		const retiredGa = ["G-WBEHL", "329W9"].join("");
		const retiredGtm = ["GTM-", "TCPCLWKL"].join("");
		if (html.includes(retiredGa) || html.includes(retiredGtm)) {
			failures.push(`${label} still has an old analytics id`);
		}
		if (html.includes("gtm.js?id=")) {
			failures.push(`${label} still loads Google Tag Manager`);
		}
	}
	assert.deepEqual(failures, []);
});

test("blog index eager-loads the first card and post heroes do not preload originals", async () => {
	const blog = await readFile(resolve(root, "dist/blog/index.html"), "utf8");
	const firstImg = blog.match(/<img\b[^>]*>/)?.[0] ?? "";
	assert.match(firstImg, /loading="eager"/);
	assert.match(firstImg, /fetchpriority="high"/);
	assert.doesNotMatch(firstImg, /\balt(?:=""|(?=\s|>))/);
	const alt = firstImg.match(/\balt="([^"]+)"/);
	assert.ok(alt?.[1], "first blog card needs alt text");

	const police = await readFile(
		resolve(root, "dist/blog/future-of-police-investigation/index.html"),
		"utf8",
	);
	assert.doesNotMatch(police, /police-investigator\.[^"]+\.png/);
	assert.doesNotMatch(police, /rel="preload"[^>]+police-investigator[^>]+\.png/);
	const home = await readFile(resolve(root, "dist/index.html"), "utf8");
	assert.doesNotMatch(home, /rel="preload"[^>]+new-thumbnail[^"]+\.jpg/);
	assert.match(home, /rel="preload"[^>]+ava3[^"]+\.webp/);

	const thought = await readFile(
		resolve(root, "dist/thoughts/2026-02-14-portfolio-beat-resume/index.html"),
		"utf8",
	);
	assert.doesNotMatch(thought, /\/images\/thoughts\/2026-02-14-portfolio-beat-resume\/image\.png/);
});

function headerValues(toml, path) {
	const escaped = path.replaceAll("/", "\\/").replaceAll("*", "\\*");
	const match = toml.match(
		new RegExp(
			`\\[\\[headers\\]\\]\\s+for = "${escaped}"\\s+\\[headers\\.values\\]([^\\[]*)`,
		),
	);
	assert.ok(match, `missing [[headers]] block for ${path}`);
	const values = {};
	for (const line of match[1].split("\n")) {
		const kv = line.match(/^\s+([A-Za-z0-9-]+)\s*=\s*"(.*)"\s*$/);
		if (kv) values[kv[1]] = kv[2];
	}
	return values;
}

test("static responses declare baseline security headers and no CSP", async () => {
	const toml = await readFile(resolve(root, "netlify.toml"), "utf8");
	const headers = headerValues(toml, "/*");
	assert.equal(headers["Cache-Control"], "public, max-age=0, must-revalidate");
	assert.equal(headers["X-Content-Type-Options"], "nosniff");
	assert.equal(headers["Referrer-Policy"], "strict-origin-when-cross-origin");
	assert.equal(headers["X-Frame-Options"], "SAMEORIGIN");
	assert.equal(
		headers["Permissions-Policy"],
		[
			"camera=()",
			"microphone=()",
			"geolocation=()",
			"payment=()",
			"usb=()",
			"bluetooth=()",
			"hid=()",
			"serial=()",
			"midi=()",
			"magnetometer=()",
			"display-capture=()",
			"xr-spatial-tracking=()",
			"ambient-light-sensor=()",
			"screen-wake-lock=()",
			"idle-detection=()",
			"clipboard-read=()",
		].join(", "),
	);
	assert.equal(headers["Content-Security-Policy"], undefined);
	assert.doesNotMatch(toml, /^\s*Content-Security-Policy\s*=/im);
});

test("blog index title is distinct from the site title", async () => {
	const src = await readFile(resolve(root, "src/pages/blog/index.astro"), "utf8");
	assert.match(src, /title=\{`Blog \| \$\{SITE_TITLE\}`\}/);
	assert.doesNotMatch(src, /title=\{SITE_TITLE\}/);
});

test("built blog index title and social titles name the blog", async () => {
	const blog = await readFile(resolve(root, "dist/blog/index.html"), "utf8");
	assert.match(blog, /<title>Blog \| Thuc Nguyen<\/title>/);
	assert.match(blog, /property="og:title" content="Blog \| Thuc Nguyen"/);
	assert.match(blog, /name="twitter:title" content="Blog \| Thuc Nguyen"/);
});

test("homepage headings start at h1 and the dismiss control has a name", async () => {
	const home = await readFile(resolve(root, "dist/index.html"), "utf8");
	const headings = [...home.matchAll(/<h([1-6])\b/g)].map((match) => Number(match[1]));
	assert.equal(headings[0], 1);
	for (let i = 1; i < headings.length; i++) {
		assert.ok(
			headings[i] <= headings[i - 1] + 1,
			`heading jump h${headings[i - 1]} to h${headings[i]}`,
		);
	}
	assert.match(home, /aria-label="Dismiss notification"/);
});
