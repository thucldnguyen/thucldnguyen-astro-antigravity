import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import test from "node:test";
import { listProjects, projects, type Project } from "../src/data/projects.ts";

const pageTitle = "Projects | Thuc Nguyen";
const pageDescription =
	"Documented AI builds and side projects by Thuc Nguyen, with links back to the posts that describe them.";

function byId(id: string): Project {
	const project = projects.find((entry) => entry.id === id);
	assert.ok(project, `missing project ${id}`);
	return project;
}

test("documented builds stay newest first even if the source list is reversed", () => {
	const listed = listProjects([...projects].reverse());
	assert.deepEqual(
		listed.map((project) => project.id),
		["rio-farm", "mira-cartoon-studio", "geoguru", "bug-triage-agent"],
	);
	const dates = listed.map((project) => project.date);
	assert.deepEqual(
		dates,
		[...dates].sort((a, b) => b.localeCompare(a)),
	);
});

test("Mira Cartoon Studio uses only the cartoon-studio post", () => {
	const project = byId("mira-cartoon-studio");
	assert.equal(project.name, "Mira Cartoon Studio");
	assert.equal(project.date, "2026-12-05");
	assert.equal(project.dateLabel, "Dec 5, 2026");
	assert.equal(
		project.summary,
		"A reusable AI cartoon pipeline for my three-year-old daughter, Mira, using ChatGPT for the script and illustrations, ElevenLabs for Vietnamese narration, and Codex with Remotion to render MP4s.",
	);
	assert.deepEqual(project.posts, [
		{
			href: "/blog/ai-cartoon-studio-for-my-daughter/",
			label:
				"I Built an AI Cartoon Studio for My 3-Year-Old. Generating Cartoons Was the Easy Part.",
		},
	]);
	assert.equal(project.url, undefined);
	assert.equal(project.repo, undefined);
	assert.deepEqual(project.sources, [
		"src/content/blog/2026-12-05-ai-cartoon-studio-for-my-daughter.md",
		"src/pages/topics/personal-ai-agents.astro",
	]);
});

test("Rio Farm keeps the live site and the repo stated in the later post", () => {
	const project = byId("rio-farm");
	assert.equal(project.name, "Rio Farm");
	assert.equal(project.date, "2026-12-20");
	assert.equal(project.dateLabel, "Dec 20, 2026");
	assert.equal(
		project.summary,
		"My sister-in-law's macadamia farm site in Lâm Hà. In February I rebuilt riofarm.vn from Gatsby to Astro 5 in four days from Telegram. A later write-up covers the redesign, language switcher, and checkout fixes.",
	);
	assert.deepEqual(project.posts, [
		{
			href: "/blog/6-3-astra-gpt-dot-rio-farm/",
			label: "6.3 Astra Had the Eye. GPT Dot Shipped the Website.",
		},
		{
			href: "/blog/openclaw-riofarm-demo/",
			label:
				"OpenClaw rebuilding my family's farm website - Here's what surprised me",
		},
	]);
	assert.deepEqual(project.url, {
		href: "https://riofarm.vn",
		label: "riofarm.vn",
	});
	assert.deepEqual(project.repo, {
		href: "https://github.com/thucldnguyen/Riofarm-astro",
		label: "Riofarm-astro",
	});
	assert.deepEqual(project.sources, [
		"src/content/blog/2026-12-20-6-3-astra-gpt-dot-rio-farm.md",
		"src/content/blog/2026-02-18-openclaw-riofarm-demo.mdx",
	]);
});

test("GeoGuru links to the launch post and the on-site game", () => {
	const project = byId("geoguru");
	assert.equal(project.name, "GeoGuru");
	assert.equal(project.date, "2026-02-02");
	assert.equal(project.dateLabel, "Feb 2, 2026");
	assert.equal(
		project.summary,
		"A rapid-fire game on this site with a flag-guessing round and a country-shape round. Thuan Ho and I first built it in college with WPF and .NET, and I brought it back in one morning with an AI-assisted workflow.",
	);
	assert.deepEqual(project.posts, [
		{
			href: "/blog/launching-geoguru/",
			label: "Launching GeoGuru: Experiments in AI-Accelerated Game Dev",
		},
	]);
	assert.deepEqual(project.url, {
		href: "/game/geoguru/",
		label: "Play GeoGuru",
	});
	assert.equal(project.repo, undefined);
	assert.deepEqual(project.sources, [
		"src/content/blog/2026-02-02-launching-geoguru.mdx",
		"src/pages/game/geoguru/index.astro",
	]);
});

test("the bug-triage agent has no public URL because the post does not give one", () => {
	const project = byId("bug-triage-agent");
	assert.equal(project.name, "Bug Triage Agent");
	assert.equal(project.date, "2026-01-31");
	assert.equal(project.dateLabel, "Jan 31, 2026");
	assert.equal(
		project.summary,
		"An agent I built with Glean. It reads customer-reported Jira tickets, searches Quip, SharePoint, Jira, and Slack, and proposes the next action. I review the decision.",
	);
	assert.deepEqual(project.posts, [
		{
			href: "/blog/ai-first-pm/",
			label: "Designing an AI-First PM Workflow in a Real Enterprise",
		},
	]);
	assert.equal(project.url, undefined);
	assert.equal(project.repo, undefined);
	assert.deepEqual(project.sources, ["src/content/blog/2026-01-31-ai-first-pm.md"]);
});

test("the showcase does not add projects the posts do not document", () => {
	assert.equal(projects.length, 4);
	const names = projects.map((project) => project.name).join("\n");
	assert.doesNotMatch(names, /Mirror Cartoon Studio/);
	assert.doesNotMatch(names, /TestArchitect|Axon Performance|Tower of Hanoi/);
	for (const project of projects) {
		assert.match(project.date, /^\d{4}-\d{2}-\d{2}$/);
		assert.ok(project.summary.length > 0);
		assert.ok(project.posts.length > 0);
		for (const post of project.posts) {
			assert.match(post.href, /^\/blog\/[a-z0-9-]+\/$/);
		}
		if (project.url) {
			assert.match(project.url.href, /^(https:\/\/|\/)/);
		}
	}
});

test("the built /projects/ page has the title, social metadata, nav, and cards", async () => {
	const html = await readFile(resolve("dist/projects/index.html"), "utf8");
	assert.match(html, new RegExp(`<title>${pageTitle}</title>`));
	assert.match(
		html,
		new RegExp(
			`<meta name="description" content="${pageDescription}"`,
		),
	);
	assert.match(
		html,
		/<link rel="canonical" href="https:\/\/thucldnguyen\.com\/projects\/"/,
	);
	for (const key of ["og:title", "og:description", "og:url"]) {
		const expected =
			key === "og:url"
				? "https://thucldnguyen.com/projects/"
				: key === "og:title"
					? pageTitle
					: pageDescription;
		assert.match(
			html,
			new RegExp(`property="${key}" content="${expected.replaceAll("|", "\\|")}"`),
		);
	}
	assert.match(html, /name="twitter:card" content="summary_large_image"/);
	assert.match(
		html,
		new RegExp(`name="twitter:title" content="${pageTitle}"`),
	);
	assert.match(
		html,
		new RegExp(`name="twitter:description" content="${pageDescription}"`),
	);

	const projectLinks = html.match(/href="\/projects\/"/g) ?? [];
	assert.ok(
		projectLinks.length >= 2,
		"desktop and mobile nav should both link to /projects/",
	);

	const main = html.match(/<main[\s\S]*?<\/main>/)?.[0] ?? "";
	assert.match(main, /<h1[^>]*>\s*Projects\s*<\/h1>/);
	const order = [
		"Rio Farm",
		"Mira Cartoon Studio",
		"GeoGuru",
		"Bug Triage Agent",
	];
	let previous = -1;
	for (const name of order) {
		const index = main.indexOf(name);
		assert.ok(index > previous, `${name} should appear after the newer builds`);
		previous = index;
	}
	assert.match(main, /href="\/blog\/ai-cartoon-studio-for-my-daughter\/"/);
	assert.match(main, /href="\/blog\/6-3-astra-gpt-dot-rio-farm\/"/);
	assert.match(main, /href="\/blog\/openclaw-riofarm-demo\/"/);
	assert.match(main, /href="https:\/\/riofarm\.vn"/);
	assert.match(main, /href="https:\/\/github\.com\/thucldnguyen\/Riofarm-astro"/);
	assert.match(main, /href="\/blog\/launching-geoguru\/"/);
	assert.match(main, /href="\/game\/geoguru\/"/);
	assert.match(main, /href="\/blog\/ai-first-pm\/"/);
	assert.doesNotMatch(main, /github\.com\/thucldnguyen"/);
	assert.doesNotMatch(main, /Mirror Cartoon Studio/);

	const indexXml = await readFile(resolve("dist/sitemap-index.xml"), "utf8");
	const sitemapFiles = [...indexXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
		(match) => new URL(match[1]).pathname,
	);
	assert.ok(sitemapFiles.length > 0);
	const locs: string[] = [];
	for (const sitemapPath of sitemapFiles) {
		const xml = await readFile(
			resolve("dist", decodeURIComponent(sitemapPath).slice(1)),
			"utf8",
		);
		locs.push(
			...[...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]),
		);
	}
	assert.ok(locs.includes("https://thucldnguyen.com/projects/"));
});
