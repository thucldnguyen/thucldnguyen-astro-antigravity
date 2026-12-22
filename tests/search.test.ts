import assert from "node:assert/strict";
import test from "node:test";
import { buildSearchIndex, highlightMatch, searchDocuments } from "../src/utils/searchIndex.ts";

const publishedPost = {
	id: "2026-12-12-the-plan-had-every-gate",
	body: "I missed the connection because I stopped for lipstick. Give the assistant the goal, not a checklist.",
	data: {
		title: "Grok Bot Tracked My Flight. I Still Missed It.",
		description: "What I learned about giving AI the right goal.",
		date: new Date("2026-12-12T00:00:00.000Z"),
		tags: ["AI", "Product Management"],
		slug: "grok-bot-missed-flight",
	},
};

const draftPost = {
	id: "2020-01-01-search-draft-fixture",
	body: "SEARCH_DRAFT_SENTINEL must stay out of the index.",
	data: {
		title: "Unpublished draft",
		description: "This draft is not public.",
		date: new Date("2020-01-01T00:00:00.000Z"),
		tags: ["draft"],
		slug: "search-draft-fixture",
		draft: true,
	},
};

const keystaticShapedPost = {
	id: "keystatic-admin",
	body: "Admin UI",
	data: {
		title: "Keystatic",
		description: "CMS",
		date: new Date("2024-01-01T00:00:00.000Z"),
		tags: [],
		slug: "/keystatic/",
	},
};

const thought = {
	id: "2026-02-14-ai-first-product-management-kills-the-roadmap",
	data: {
		title: "AI first product management kills the roadmap",
		content:
			"AI-first product management quietly kills the roadmap. The best roadmap is a live system.",
		publishedAt: new Date("2026-02-14T01:06:00.000Z"),
	},
};

const untitledThought = {
	id: "2026-02-13-hello-world",
	data: {
		title: "2026-02-13-hello-world",
		content: "This is my first thought! Testing the micro-blogging feature.",
		publishedAt: new Date("2026-02-13T22:45:00.000Z"),
	},
};

function indexFixture() {
	return buildSearchIndex({
		posts: [publishedPost, draftPost, keystaticShapedPost],
		thoughts: [thought, untitledThought],
	});
}

test("search index keeps published posts and thoughts and drops drafts and keystatic", () => {
	const index = indexFixture();
	const urls = index.map((entry) => entry.url);

	assert.deepEqual(urls, [
		"/blog/grok-bot-missed-flight/",
		"/thoughts/2026-02-14-ai-first-product-management-kills-the-roadmap/",
		"/thoughts/2026-02-13-hello-world/",
	]);
	assert.equal(
		index.some((entry) => entry.url.includes("/keystatic") || entry.body.includes("SEARCH_DRAFT_SENTINEL")),
		false,
	);
});

test("each indexed document records type, title, excerpt, tags, body, url, and date", () => {
	const [post, roadmap] = indexFixture();

	assert.equal(post.type, "Blog");
	assert.equal(post.title, "Grok Bot Tracked My Flight. I Still Missed It.");
	assert.equal(post.description, "What I learned about giving AI the right goal.");
	assert.deepEqual(post.tags, ["AI", "Product Management"]);
	assert.match(post.body, /lipstick/);
	assert.equal(post.date, "2026-12-12");

	assert.equal(roadmap.type, "Thought");
	assert.equal(roadmap.title, "AI first product management kills the roadmap");
	assert.match(roadmap.description, /quietly kills the roadmap/);
	assert.deepEqual(roadmap.tags, []);
	assert.equal(roadmap.date, "2026-02-14");
});

test("a filename-like thought title falls back to its text", () => {
	const hello = indexFixture().find((entry) => entry.url.endsWith("/2026-02-13-hello-world/"));
	assert.ok(hello);
	assert.equal(hello.type, "Thought");
	assert.match(hello.title, /first thought/i);
	assert.equal(hello.title.includes("2026-02-13-hello-world"), false);
});

test("search ranks a title match above a body mention and returns a snippet", () => {
	const index = buildSearchIndex({
		posts: [
			publishedPost,
			{
				id: "cypress-mention",
				body: "Teams adopt Cypress without reading the pitfalls first.",
				data: {
					title: "Choosing a test runner",
					description: "A survey of tools.",
					date: new Date("2021-01-01T00:00:00.000Z"),
					tags: ["Testing"],
				},
			},
			{
				id: "cypress-title",
				body: "Some extra notes.",
				data: {
					title: "5 Pitfalls You Should Consider Before Adopting Cypress",
					description: "Cypress popularity is rising.",
					date: new Date("2019-03-15T00:00:00.000Z"),
					tags: ["Cypress", "Automation"],
					slug: "web-automation-testing/cypress-pitfalls",
				},
			},
		],
		thoughts: [thought],
	});

	const results = searchDocuments(index, "Cypress pitfalls");
	assert.equal(results[0]?.url, "/blog/web-automation-testing/cypress-pitfalls/");
	assert.equal(results[0]?.type, "Blog");
	assert.match(results[0]?.snippet ?? "", /popularity is rising/i);
	assert.notEqual(results[0]?.snippet, "5 Pitfalls You Should Consider Before Adopting Cypress");
	assert.equal(
		results.some((result) => result.url.includes("search-draft") || result.url.includes("keystatic")),
		false,
	);
});

test("search matches thought text and ignores an empty query", () => {
	const index = indexFixture();
	assert.deepEqual(searchDocuments(index, "   "), []);
	const results = searchDocuments(index, "live system");
	assert.equal(results.length, 1);
	assert.equal(results[0]?.type, "Thought");
	assert.match(results[0]?.snippet ?? "", /live system/i);
});

test("highlighting escapes html and marks the matched term", () => {
	const html = highlightMatch("Use <script> & Cypress", "cypress");
	assert.equal(html.includes("<script>"), false);
	assert.match(html, /&lt;script&gt;/);
	assert.match(html, /<mark>Cypress<\/mark>/);
});

test("markdown syntax is indexed as plain text", () => {
	const index = buildSearchIndex({
		posts: [
			{
				id: "markdown-post",
				body: "Read the [roadmap guide](/blog/example/) and **ignore the slide**.\n\n```\nroadmap = false\n```",
				data: {
					title: "Notes",
					description: "A **short** note.",
					date: new Date("2024-05-01T00:00:00.000Z"),
					tags: [],
				},
			},
		],
		thoughts: [],
	});
	const [entry] = index;
	assert.equal(entry?.body.includes("["), false);
	assert.match(entry?.body ?? "", /roadmap guide/);
	assert.match(entry?.body ?? "", /ignore the slide/);
	assert.equal(entry?.description, "A short note.");
	const results = searchDocuments(index, "ignore the slide");
	assert.equal(results.length, 1);
});
