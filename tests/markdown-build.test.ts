import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { blogSlug } from "../src/utils/publishedUrls.ts";

const root = fileURLToPath(new URL("../", import.meta.url));

interface ContentFile {
	id: string;
	draft: boolean;
	slug: string;
	body: string;
}

function frontmatter(raw: string) {
	const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
	return match?.[1] ?? "";
}

function field(front: string, name: string) {
	const match = front.match(new RegExp(`^${name}:\\s*(.+)$`, "m"));
	if (!match) return undefined;
	return match[1].trim().replace(/^['"]|['"]$/g, "");
}

function contentFiles(dir: string, extensions: RegExp): ContentFile[] {
	return readdirSync(path.join(root, dir))
		.filter((name) => extensions.test(name))
		.map((name) => {
			const raw = readFileSync(path.join(root, dir, name), "utf8");
			const front = frontmatter(raw);
			const id = name.replace(extensions, "");
			const slug = field(front, "slug");
			return {
				id,
				draft: /^draft:\s*true\s*$/m.test(front),
				slug: blogSlug({ id, data: { slug } }),
				body: raw.slice(raw.indexOf("---", 3) + 3),
			};
		});
}

function linkTags(html: string) {
	return [...html.matchAll(/<link\b[^>]*>/gi)].map((match) => match[0]);
}

test("built markdown files match published posts and skip drafts", () => {
	const dist = path.join(root, "dist");
	assert.ok(existsSync(dist), "dist/ is produced by npm run build");

	const posts = contentFiles("src/content/blog", /\.(md|mdx|mdoc)$/);
	assert.ok(posts.length > 0, "expected blog content");
	const published = posts.filter((post) => !post.draft);
	const drafts = posts.filter((post) => post.draft);

	for (const post of published) {
		const file = path.join(dist, "blog", `${post.slug}.md`);
		assert.ok(existsSync(file), `missing ${post.slug}.md`);
		const markdown = readFileSync(file, "utf8");
		assert.match(markdown, /^# /);
		assert.match(markdown, /^- Date: \d{4}-\d{2}-\d{2}$/m);
		assert.match(markdown, /^- Description: .+/m);
		assert.match(
			markdown,
			new RegExp(`^- Canonical: https://thucldnguyen\\.com/blog/${post.slug.replaceAll("/", "\\/")}/$`, "m"),
		);
		assert.doesNotMatch(markdown, /^template:/m);
		assert.doesNotMatch(markdown, /^slug:/m);
		assert.doesNotMatch(markdown, /^import /m);
		assert.doesNotMatch(markdown, /<BlogImage/);
		assert.doesNotMatch(markdown, /<GameCTA/);
	}

	for (const post of drafts) {
		assert.equal(
			existsSync(path.join(dist, "blog", `${post.slug}.md`)),
			false,
			`draft leaked to ${post.slug}.md`,
		);
		assert.equal(
			existsSync(path.join(dist, "blog", post.slug, "index.html")),
			false,
			`draft leaked to /blog/${post.slug}/`,
		);
	}

	const expected = new Set(published.map((post) => path.join(dist, "blog", `${post.slug}.md`)));
	const actual = markdownFiles(path.join(dist, "blog"));
	assert.deepEqual(actual.sort(), [...expected].sort());

	const ai = readFileSync(path.join(dist, "blog/ai-first-pm.md"), "utf8");
	assert.match(ai, /Company Kickoff/);
	const geo = readFileSync(path.join(dist, "blog/launching-geoguru.md"), "utf8");
	assert.match(geo, /Thuan Ho/);
	assert.match(geo, /\[Play GeoGuru\]\(\/game\/geoguru\/\)/);
	const openclaw = readFileSync(path.join(dist, "blog/openclaw-riofarm-demo.md"), "utf8");
	assert.match(openclaw, /!\[The prompt: Thuc asks what info to add/);
});

test("a published post page exposes copy and alternate markdown links", () => {
	const html = readFileSync(
		path.join(root, "dist/blog/future-of-police-investigation/index.html"),
		"utf8",
	);
	assert.match(html, /<button\b[^>]*type="button"[^>]*data-copy-markdown="\/blog\/future-of-police-investigation\.md"/);
	assert.match(html, />\s*Copy as Markdown\s*</);
	assert.match(html, /aria-live="polite"/);
	assert.match(html, /href="\/blog\/future-of-police-investigation\.md"/);

	const alternate = linkTags(html).filter(
		(tag) => /rel="alternate"/.test(tag) && /type="text\/markdown"/.test(tag),
	);
	assert.equal(alternate.length, 1);
	assert.match(
		alternate[0],
		/href="https:\/\/thucldnguyen\.com\/blog\/future-of-police-investigation\.md"/,
	);

	const about = readFileSync(path.join(root, "dist/about/index.html"), "utf8");
	assert.doesNotMatch(about, /Copy as Markdown/);
	assert.equal(
		linkTags(about).some((tag) => /type="text\/markdown"/.test(tag)),
		false,
	);
});

test("built thought markdown follows the same metadata shape", () => {
	const thoughts = contentFiles("src/content/thoughts", /\.(md|mdx|yaml)$/);
	assert.ok(thoughts.length > 0, "expected thoughts");
	for (const thought of thoughts) {
		const file = path.join(root, "dist/thoughts", `${thought.id}.md`);
		assert.ok(existsSync(file), `missing thoughts/${thought.id}.md`);
		const markdown = readFileSync(file, "utf8");
		assert.match(markdown, /^# /);
		assert.match(markdown, /^- Date: \d{4}-\d{2}-\d{2}$/m);
		assert.match(
			markdown,
			new RegExp(`^- Canonical: https://thucldnguyen\\.com/thoughts/${thought.id}/$`, "m"),
		);
		assert.doesNotMatch(markdown, /^title:/m);
		assert.doesNotMatch(markdown, /^publishedAt:/m);
	}

	const html = readFileSync(
		path.join(root, "dist/thoughts/2026-02-14-portfolio-beat-resume/index.html"),
		"utf8",
	);
	const alternate = linkTags(html).filter(
		(tag) => /rel="alternate"/.test(tag) && /type="text\/markdown"/.test(tag),
	);
	assert.equal(alternate.length, 1);
	assert.match(
		alternate[0],
		/href="https:\/\/thucldnguyen\.com\/thoughts\/2026-02-14-portfolio-beat-resume\.md"/,
	);
});

test("sitemap stays on html pages", () => {
	const index = readFileSync(path.join(root, "dist/sitemap-index.xml"), "utf8");
	assert.doesNotMatch(index, /\.md/);
	const locs = [...index.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
	for (const loc of locs) {
		const relative = new URL(loc).pathname.replace(/^\//, "");
		const xml = readFileSync(path.join(root, "dist", relative), "utf8");
		assert.doesNotMatch(xml, /\.md</);
	}
});

function markdownFiles(dir: string): string[] {
	if (!existsSync(dir)) return [];
	const files: string[] = [];
	for (const entry of readdirSync(dir, { withFileTypes: true })) {
		const full = path.join(dir, entry.name);
		if (entry.isDirectory()) files.push(...markdownFiles(full));
		else if (entry.name.endsWith(".md")) files.push(full);
	}
	return files;
}
