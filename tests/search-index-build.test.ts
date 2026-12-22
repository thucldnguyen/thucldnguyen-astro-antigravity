import assert from "node:assert/strict";
import { access, readdir, readFile } from "node:fs/promises";
import { basename, resolve } from "node:path";
import test from "node:test";
import { blogPath } from "../src/utils/publishedUrls.ts";

const root = resolve(import.meta.dirname, "..");

function frontmatter(text: string): { slug?: string; draft: boolean } {
	const block = text.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? "";
	const slugLine = block.match(/^slug:\s*(.+)$/m)?.[1]?.trim();
	const slug = slugLine?.replace(/^['"]|['"]$/g, "");
	return { slug, draft: /^draft:\s*true\s*$/m.test(block) };
}

test("the production build writes a search index of published posts and thoughts", async () => {
	const raw = await readFile(resolve(root, "dist/search-index.json"), "utf8");
	const index = JSON.parse(raw) as Array<{
		type: string;
		title: string;
		description: string;
		tags: unknown;
		body: string;
		url: string;
		date: string;
	}>;
	assert.ok(Array.isArray(index) && index.length > 0, "search-index.json should be a non-empty array");

	const blogNames = (await readdir(resolve(root, "src/content/blog"))).filter((name) =>
		/\.(md|mdx|mdoc)$/.test(name),
	);
	const published: string[] = [];
	const drafts: string[] = [];
	for (const name of blogNames) {
		const text = await readFile(resolve(root, "src/content/blog", name), "utf8");
		const meta = frontmatter(text);
		const id = basename(name).replace(/\.(md|mdx|mdoc)$/, "");
		const url = blogPath({ id, data: { slug: meta.slug } });
		(meta.draft ? drafts : published).push(url);
	}
	assert.ok(drafts.length > 0, "a draft fixture should exist so the built index can prove exclusion");

	const thoughtNames = (await readdir(resolve(root, "src/content/thoughts"))).filter((name) =>
		/\.(md|mdx|yaml|yml)$/.test(name),
	);
	const thoughts = thoughtNames.map(
		(name) => `/thoughts/${basename(name).replace(/\.(md|mdx|yaml|yml)$/, "")}/`,
	);

	const urls = index.map((entry) => entry.url);
	for (const url of published) assert.ok(urls.includes(url), `missing published post ${url}`);
	for (const url of thoughts) assert.ok(urls.includes(url), `missing thought ${url}`);
	for (const url of drafts) assert.equal(urls.includes(url), false, `draft was indexed: ${url}`);

	assert.equal(raw.includes("SEARCH_DRAFT_SENTINEL"), false);
	assert.equal(
		urls.some((url) => url.toLowerCase().includes("/keystatic")),
		false,
		"keystatic URLs must not be searchable",
	);
	assert.equal(
		index.filter((entry) => entry.type === "Blog").length,
		published.length,
	);
	assert.equal(
		index.filter((entry) => entry.type === "Thought").length,
		thoughts.length,
	);
	assert.equal(index.length, published.length + thoughts.length);

	for (const entry of index) {
		assert.ok(entry.type === "Blog" || entry.type === "Thought", entry.url);
		assert.equal(typeof entry.title, "string");
		assert.ok(entry.title.length > 0, entry.url);
		assert.equal(typeof entry.description, "string");
		assert.ok(Array.isArray(entry.tags), entry.url);
		assert.equal(typeof entry.body, "string");
		assert.match(entry.url, /^\/(blog|thoughts)\/.+/);
		assert.match(entry.date, /^\d{4}-\d{2}-\d{2}$/);
	}

	const home = await readFile(resolve(root, "dist/index.html"), "utf8");
	assert.match(home, /id="search-open"/);
	assert.match(home, /id="search-dialog"/);
	assert.match(home, /aria-keyshortcuts="Control\+K Meta\+K"/);
	const searchPage = await readFile(resolve(root, "dist/search/index.html"), "utf8");
	assert.match(searchPage, /id="page-search-input"/);
	assert.match(searchPage, /rel="canonical" href="https:\/\/thucldnguyen.com\/search\/"/);

	await assert.rejects(
		access(resolve(root, "dist/blog/search-draft-fixture/index.html")),
		"draft fixture should not be published",
	);
});
