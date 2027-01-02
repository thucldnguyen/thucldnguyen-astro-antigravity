import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import {
	blogMarkdownPath,
	blogMarkdownTargets,
	renderBlogMarkdown,
	renderThoughtMarkdown,
	thoughtMarkdownPath,
} from "../src/utils/markdownExport.ts";

const origin = "https://thucldnguyen.com";

test("blog markdown paths go through blogSlug", () => {
	assert.equal(
		blogMarkdownPath({
			id: "2019-03-15-cypress-pitfalls",
			data: { slug: "/blog/web-automation-testing/cypress-pitfalls/" },
		}),
		"/blog/web-automation-testing/cypress-pitfalls.md",
	);
	assert.equal(
		blogMarkdownPath({
			id: "2026-12-12-the-plan-had-every-gate",
			data: { slug: "grok-bot-missed-flight" },
		}),
		"/blog/grok-bot-missed-flight.md",
	);
	assert.equal(
		blogMarkdownPath({ id: "plain-id", data: {} }),
		"/blog/plain-id.md",
	);
});

test("markdown targets include published posts and skip drafts", () => {
	const published = {
		id: "keep",
		body: "Published.",
		data: { title: "Keep", description: "Shown", slug: "keep-me", draft: false, date: new Date("2026-01-01T00:00:00.000Z") },
	};
	const future = {
		id: "future",
		body: "Later.",
		data: { title: "Future", description: "Still public", slug: "future-post", date: new Date("2099-01-01T00:00:00.000Z") },
	};
	const underscore = {
		id: "_notes",
		body: "Notes.",
		data: { title: "Notes", description: "Filename", date: new Date("2026-01-03T00:00:00.000Z") },
	};
	const draft = {
		id: "hide",
		body: "Secret.",
		data: { title: "Secret", description: "Hidden", slug: "secret", draft: true, date: new Date("2026-01-02T00:00:00.000Z") },
	};

	const targets = blogMarkdownTargets([published, future, underscore, draft]);
	assert.deepEqual(
		targets.map((target) => target.path),
		["/blog/keep-me.md", "/blog/future-post.md", "/blog/_notes.md"],
	);
	assert.equal(targets.some((target) => target.markdown.includes("Secret")), false);
});

test("published post markdown lists metadata and then the body", () => {
	const markdown = renderBlogMarkdown(
		{
			id: "2026-01-31-ai-first-pm",
			body: "At Axon, judgment stays human.\n",
			data: {
				title: "Designing an AI-First PM Workflow",
				description: "Why I stopped thinking of AI as a chatbot.",
				date: new Date("2026-01-31T17:00:00.000Z"),
				tags: ["AI", "Product Management"],
				slug: "/blog/ai-first-pm",
			},
		},
		origin,
	);

	assert.equal(
		markdown,
		[
			"# Designing an AI-First PM Workflow",
			"",
			"- Date: 2026-01-31",
			"- Description: Why I stopped thinking of AI as a chatbot.",
			"- Canonical: https://thucldnguyen.com/blog/ai-first-pm/",
			"- Tags: AI, Product Management",
			"",
			"At Axon, judgment stays human.",
			"",
		].join("\n"),
	);
});

test("markdown omits tags when a post has none and flattens description whitespace", () => {
	const markdown = renderBlogMarkdown({
		id: "no-tags",
		body: "Body copy.",
		data: {
			title: "No tags",
			description: "Line one.\n  Line two.",
			date: new Date("2019-03-15T12:00:00.000Z"),
			slug: "no-tags",
		},
	});

	assert.match(markdown, /- Description: Line one\. Line two\./);
	assert.doesNotMatch(markdown, /^- Tags:/m);
	assert.match(markdown, /- Canonical: https:\/\/thucldnguyen\.com\/blog\/no-tags\//);
});

test("mdx imports and components become markdown", () => {
	const markdown = renderBlogMarkdown({
		id: "mdx",
		body: [
			"import GameCTA from '../../components/GameCTA.astro';",
			"import BlogImage from '../../components/BlogImage.astro';",
			"import shot from '../../assets/chat-gap-analysis-1.jpg';",
			"",
			"Hello.",
			"",
			"<GameCTA />",
			"",
			'<div class="flex flex-wrap justify-center gap-6 my-8">',
			'  <BlogImage src={shot} alt="A prompt" />',
			"</div>",
			"",
		].join("\n"),
		data: {
			title: "Components",
			description: "Clean body",
			date: new Date("2026-02-02T00:00:00.000Z"),
			slug: "components",
		},
	});

	assert.doesNotMatch(markdown, /^import /m);
	assert.doesNotMatch(markdown, /<GameCTA/);
	assert.doesNotMatch(markdown, /<BlogImage/);
	assert.doesNotMatch(markdown, /<div/);
	assert.match(markdown, /Hello\./);
	assert.match(markdown, /\[Play GeoGuru\]\(\/game\/geoguru\/\)/);
	assert.match(markdown, /^!\[A prompt\]\(\.\.\/\.\.\/assets\/chat-gap-analysis-1\.jpg\)$/m);
});

test("thought markdown uses the thought id, title, date, and content", () => {
	assert.equal(
		thoughtMarkdownPath({ id: "2026-02-14-portfolio-beat-resume" }),
		"/thoughts/2026-02-14-portfolio-beat-resume.md",
	);

	const titled = renderThoughtMarkdown({
		id: "2026-02-14-ai-first-product-management-kills-the-roadmap",
		data: {
			title: "AI first product management kills the roadmap",
			content: "The roadmap is fiction.\n\nLearn faster.",
			publishedAt: new Date("2026-02-14T00:00:00.000Z"),
		},
	});
	assert.match(titled, /^# AI first product management kills the roadmap\n/);
	assert.match(titled, /- Date: 2026-02-14\n/);
	assert.match(
		titled,
		/- Canonical: https:\/\/thucldnguyen\.com\/thoughts\/2026-02-14-ai-first-product-management-kills-the-roadmap\/\n/,
	);
	assert.match(titled, /The roadmap is fiction\.\n\nLearn faster\.\n$/);
	assert.doesNotMatch(titled, /^- Description:/m);
	assert.doesNotMatch(titled, /^- Tags:/m);

	const untitled = renderThoughtMarkdown({
		id: "2026-02-14-portfolio-beat-resume",
		data: {
			title: "",
			content: "Portfolios beat resumes.",
			publishedAt: new Date("2026-02-14T01:07:00.000Z"),
		},
	});
	assert.match(untitled, /^# Portfolios beat resumes\.\n/);
	assert.match(
		untitled,
		/- Canonical: https:\/\/thucldnguyen\.com\/thoughts\/2026-02-14-portfolio-beat-resume\//,
	);

	const longUntitled = renderThoughtMarkdown({
		id: "long-untitled",
		data: {
			title: "  ",
			content:
				"Breaking into product used to mean learning frameworks, roadmaps, and stakeholder management. In the AI era, that playbook is outdated.",
			publishedAt: new Date("2026-02-14T01:07:00.000Z"),
		},
	});
	assert.match(
		longUntitled,
		/^# Breaking into product used to mean learning frameworks, roadmaps, and stakeholder management\.\n/,
	);
	assert.match(longUntitled, /In the AI era, that playbook is outdated\./);
});

function headerValues(toml: string, path: string) {
	const escaped = path.replaceAll("/", "\\/").replaceAll("*", "\\*");
	const match = toml.match(
		new RegExp(
			`\\[\\[headers\\]\\]\\s+for = "${escaped}"\\s+\\[headers\\.values\\]([^\\[]*)`,
		),
	);
	assert.ok(match, `missing [[headers]] block for ${path}`);
	const values: Record<string, string> = {};
	for (const line of match[1].split("\n")) {
		const kv = line.match(/^\s+([A-Za-z0-9-]+)\s*=\s*"(.*)"\s*$/);
		if (kv) values[kv[1]] = kv[2];
	}
	return values;
}

test("netlify serves raw markdown with the llms.txt cache convention", async () => {
	const toml = await readFile(new URL("../netlify.toml", import.meta.url), "utf8");
	for (const pattern of ["/blog/*.md", "/blog/*/*.md", "/thoughts/*.md"]) {
		const headers = headerValues(toml, pattern);
		assert.equal(headers["Content-Type"], "text/markdown; charset=utf-8", pattern);
		assert.equal(headers["Cache-Control"], "public, max-age=86400", pattern);
	}
	const llms = headerValues(toml, "/llms*.txt");
	assert.equal(llms["Content-Type"], "text/plain; charset=utf-8");
});

test("llms.txt keeps featured articles and points at raw markdown", async () => {
	const llms = await readFile(new URL("../public/llms.txt", import.meta.url), "utf8");
	assert.match(llms, /https:\/\/thucldnguyen\.com\/blog\/ai-first-pm\//);
	assert.match(llms, /https:\/\/thucldnguyen\.com\/blog\/the-great-unshackling\//);
	assert.match(llms, /https:\/\/thucldnguyen\.com\/llms-full\.txt/);
	assert.match(llms, /https:\/\/thucldnguyen\.com\/blog\/ai-first-pm\.md/);
});
