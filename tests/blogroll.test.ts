import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { blogroll } from "../src/data/blogroll.ts";
import {
	BLOGROLL_DESCRIPTION,
	BLOGROLL_TITLE,
	OPML_CONTENT_TYPE,
	buildBlogrollOpml,
	groupBlogroll,
	type BlogrollEntry,
} from "../src/utils/blogrollOpml.ts";
import { GET as blogrollOpml } from "../src/pages/blogroll.opml.ts";

const root = fileURLToPath(new URL("../", import.meta.url));

function escapeHtml(value: string): string {
	return value
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll(">", "&gt;")
		.replaceAll('"', "&quot;");
}

function escapeRegExp(value: string): string {
	return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** Fixture data lives only in this test. */
const fixtures: BlogrollEntry[] = [
	{
		name: "Tom & Jerry",
		url: "https://example.com/tom?a=1&b=2",
		feedUrl: "https://example.com/feed.xml",
		category: "Craft & Code",
		note: `Reads <well> & "often"`,
	},
	{
		name: "Page only",
		url: "https://example.com/nofeed",
		category: "Craft & Code",
		note: "No feed, so it stays out of the OPML file.",
	},
	{
		name: "Second Craft",
		url: "https://example.com/second",
		feedUrl: "https://example.com/second/rss",
		category: "Craft & Code",
	},
	{
		name: "Loose 'Quote'",
		url: "https://example.com/loose",
		feedUrl: "https://example.com/loose/atom.xml",
		note: "Uncategorized",
	},
	{
		name: "Blank feed",
		url: "https://example.com/blank",
		feedUrl: "   ",
		category: "Skip",
	},
	{
		name: "Whitespace category",
		url: "https://example.com/space",
		category: "   ",
	},
];

const fixedDate = new Date("2026-12-19T02:08:00.000Z");

test("OPML generator escapes attributes and nests feeds by category", () => {
	const xml = buildBlogrollOpml({
		title: `Blogroll & "notes"`,
		ownerName: "Thuc Nguyen",
		entries: fixtures,
		dateCreated: fixedDate,
	});

	assert.equal(
		xml,
		[
			`<?xml version="1.0" encoding="UTF-8"?>`,
			`<opml version="2.0">`,
			`  <head>`,
			`    <title>Blogroll &amp; &quot;notes&quot;</title>`,
			`    <ownerName>Thuc Nguyen</ownerName>`,
			`    <dateCreated>Sat, 19 Dec 2026 02:08:00 GMT</dateCreated>`,
			`    <docs>http://opml.org/spec2.opml</docs>`,
			`  </head>`,
			`  <body>`,
			`    <outline text="Craft &amp; Code" title="Craft &amp; Code">`,
			`      <outline type="rss" text="Tom &amp; Jerry" title="Tom &amp; Jerry" xmlUrl="https://example.com/feed.xml" htmlUrl="https://example.com/tom?a=1&amp;b=2" description="Reads &lt;well&gt; &amp; &quot;often&quot;" />`,
			`      <outline type="rss" text="Second Craft" title="Second Craft" xmlUrl="https://example.com/second/rss" htmlUrl="https://example.com/second" />`,
			`    </outline>`,
			`    <outline type="rss" text="Loose &apos;Quote&apos;" title="Loose &apos;Quote&apos;" xmlUrl="https://example.com/loose/atom.xml" htmlUrl="https://example.com/loose" description="Uncategorized" />`,
			`  </body>`,
			`</opml>`,
			``,
		].join("\n"),
	);
});

test("OPML generator omits every entry that has no feed", () => {
	const xml = buildBlogrollOpml({
		title: BLOGROLL_TITLE,
		ownerName: "Thuc Nguyen",
		entries: [
			{ name: "Site", url: "https://example.com" },
			{ name: "Also", url: "https://example.com/a", feedUrl: "" },
		],
	});
	assert.match(xml, /<opml version="2\.0">/);
	assert.match(xml, /<body>\n {2}<\/body>/);
	assert.doesNotMatch(xml, /type="rss"/);
	assert.doesNotMatch(xml, /example\.com/);
});

test("OPML generator drops characters that are illegal in XML 1.0", () => {
	const xml = buildBlogrollOpml({
		title: "Ok",
		ownerName: "Thuc Nguyen",
		entries: [
			{
				name: "Bell\u0007Name",
				url: "https://example.com/bell",
				feedUrl: "https://example.com/bell.xml",
			},
		],
	});
	assert.match(xml, /text="BellName"/);
	assert.doesNotMatch(xml, /\u0007/);
});

test("grouping keeps first-seen category order and trims blank categories", () => {
	const groups = groupBlogroll(fixtures);
	assert.deepEqual(
		groups.map((group) => group.category ?? null),
		["Craft & Code", null, "Skip"],
	);
	assert.deepEqual(
		groups[0]?.entries.map((entry) => entry.name),
		["Tom & Jerry", "Page only", "Second Craft"],
	);
	assert.deepEqual(
		groups[1]?.entries.map((entry) => entry.name),
		["Loose 'Quote'", "Whitespace category"],
	);
});

test("OPML endpoint returns OPML 2.0 with the feed content type", async () => {
	const response = await blogrollOpml();
	assert.equal(response.headers.get("content-type"), OPML_CONTENT_TYPE);
	assert.equal(OPML_CONTENT_TYPE, "text/x-opml; charset=utf-8");
	const xml = await response.text();
	assert.match(xml, /^<\?xml version="1\.0" encoding="UTF-8"\?>/);
	assert.match(xml, /<opml version="2\.0">/);
	assert.match(xml, new RegExp(`<title>${BLOGROLL_TITLE}</title>`));
	assert.match(xml, /<ownerName>Thuc Nguyen<\/ownerName>/);
	assert.match(xml, /<docs>http:\/\/opml\.org\/spec2\.opml<\/docs>/);
	assert.match(xml, /<\/body>\s*<\/opml>\s*$/);
	const feedOutlines = xml.match(/type="rss"/g) ?? [];
	assert.equal(
		feedOutlines.length,
		blogroll.filter((entry) => entry.feedUrl?.trim()).length,
	);
});

test("production blogroll is real data, not fixture hosts", () => {
	for (const entry of blogroll) {
		assert.ok(entry.name.trim(), "entry name");
		assert.match(entry.url, /^https:\/\//);
		assert.doesNotMatch(`${entry.url} ${entry.feedUrl ?? ""}`, /example\.(com|org|net)/i);
		if (entry.feedUrl !== undefined) {
			assert.match(entry.feedUrl.trim(), /^https:\/\//);
		}
	}
});

test("built /blogroll/ page renders the list or an intentional empty state", () => {
	const file = path.join(root, "dist/blogroll/index.html");
	assert.ok(existsSync(file), "dist/blogroll/index.html is produced by npm run build");
	const html = readFileSync(file, "utf8").replaceAll("&#39;", "'");

	assert.match(html, /<title>Blogroll \| Thuc Nguyen<\/title>/);
	assert.match(html, /rel="canonical" href="https:\/\/thucldnguyen\.com\/blogroll\/"/);
	const description = escapeRegExp(escapeHtml(BLOGROLL_DESCRIPTION));
	assert.match(html, new RegExp(`name="description" content="${description}"`));
	assert.match(html, /property="og:title" content="Blogroll \| Thuc Nguyen"/);
	assert.match(html, new RegExp(`property="og:description" content="${description}"`));
	assert.match(html, /property="og:url" content="https:\/\/thucldnguyen\.com\/blogroll\/"/);
	assert.match(html, /property="og:image"/);
	assert.match(html, /name="twitter:card" content="summary_large_image"/);
	assert.match(html, /name="twitter:title" content="Blogroll \| Thuc Nguyen"/);
	assert.match(html, /name="twitter:description"/);
	assert.match(html, /rel="alternate"[^>]*type="text\/x-opml"[^>]*href="\/blogroll\.opml"/);
	assert.match(html, /<h1[^>]*>\s*Blogroll\s*<\/h1>/);
	assert.match(html, /href="\/blogroll\.opml"/);
	assert.match(html, /Download OPML/);
	assert.match(html, /href="\/blogroll\/"/);

	if (blogroll.length === 0) {
		assert.match(html, /Curated list coming soon/);
		assert.doesNotMatch(html, /class="[^"]*blogroll-entry/);
		assert.doesNotMatch(html, /example\.com/);
		assert.doesNotMatch(html, /joecolantonio|techwell|logigear|applitools|asktester|blazemeter|satisfice|saucelabs|smartbear/i);
	} else {
		assert.doesNotMatch(html, /Curated list coming soon/);
		for (const entry of blogroll) {
			assert.ok(html.includes(escapeHtml(entry.name)), entry.name);
			assert.ok(html.includes(escapeHtml(entry.url)), entry.url);
			if (entry.note) assert.ok(html.includes(escapeHtml(entry.note)), entry.note);
			if (entry.relatedPost) {
				assert.ok(html.includes(`href="${escapeHtml(entry.relatedPost.url)}"`), entry.relatedPost.url);
				assert.ok(html.includes(escapeHtml(entry.relatedPost.title)), entry.relatedPost.title);
				assert.ok(
					existsSync(path.join(root, "dist", entry.relatedPost.url, "index.html")),
					`related post ${entry.relatedPost.url} is published`,
				);
			}
			if (entry.feedUrl) assert.ok(html.includes(escapeHtml(entry.feedUrl)), entry.feedUrl);
		}
		assert.match(html, /class="[^"]*blogroll-entry/);
	}
});

test("built /blogroll.opml is the production OPML document", () => {
	const file = path.join(root, "dist/blogroll.opml");
	assert.ok(existsSync(file), "dist/blogroll.opml is produced by npm run build");
	const xml = readFileSync(file, "utf8");
	assert.match(xml, /<opml version="2\.0">/);
	assert.match(xml, /<head>/);
	assert.match(xml, /<body>/);
	assert.match(xml, /<\/opml>\s*$/);
	const published = buildBlogrollOpml({
		title: BLOGROLL_TITLE,
		ownerName: "Thuc Nguyen",
		entries: blogroll,
		dateCreated: new Date("2026-12-19T00:00:00.000Z"),
	}).replace(/<dateCreated>[^<]*<\/dateCreated>/, "<dateCreated>DATE</dateCreated>");
	const actual = xml.replace(/<dateCreated>[^<]*<\/dateCreated>/, "<dateCreated>DATE</dateCreated>");
	assert.equal(actual, published);
});

test("Netlify serves the OPML file as text/x-opml", () => {
	const toml = readFileSync(path.join(root, "netlify.toml"), "utf8");
	assert.match(
		toml,
		/for = "\/blogroll\.opml"[\s\S]*Content-Type = "text\/x-opml; charset=utf-8"/,
	);
});
