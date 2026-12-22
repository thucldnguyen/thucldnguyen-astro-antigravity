import type { BlogrollEntry } from "../data/blogroll.ts";

export type { BlogrollEntry };

export const OPML_CONTENT_TYPE = "text/x-opml; charset=utf-8";
export const BLOGROLL_TITLE = "Blogroll | Thuc Nguyen";
export const BLOGROLL_DESCRIPTION =
	"Blogs Thuc Nguyen reads and recommends, with an OPML file you can import into a feed reader.";

const OPML_DOCS = "http://opml.org/spec2.opml";

export interface BlogrollOpmlOptions {
	title: string;
	ownerName: string;
	entries: readonly BlogrollEntry[];
	dateCreated?: Date;
	docs?: string;
}

export interface BlogrollGroup {
	category?: string;
	entries: BlogrollEntry[];
}

/** XML 1.0 text, safe for element content and double-quoted attributes. */
export function escapeXml(value: string): string {
	return value
		.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll(">", "&gt;")
		.replaceAll('"', "&quot;")
		.replaceAll("'", "&apos;");
}

function categoryOf(entry: BlogrollEntry): string | undefined {
	const category = entry.category?.trim();
	return category || undefined;
}

function hasFeed(entry: BlogrollEntry): boolean {
	return Boolean(entry.feedUrl?.trim());
}

/** First-seen category order. Blank categories share one uncategorized group. */
export function groupBlogroll(entries: readonly BlogrollEntry[]): BlogrollGroup[] {
	const groups: BlogrollGroup[] = [];
	const indexByCategory = new Map<string, number>();

	for (const entry of entries) {
		const category = categoryOf(entry);
		const key = category ?? "";
		const existing = indexByCategory.get(key);
		if (existing === undefined) {
			indexByCategory.set(key, groups.length);
			groups.push({
				...(category ? { category } : {}),
				entries: [entry],
			});
		} else {
			groups[existing]?.entries.push(entry);
		}
	}

	return groups;
}

function attr(name: string, value: string): string {
	return ` ${name}="${escapeXml(value)}"`;
}

function feedOutline(entry: BlogrollEntry): string {
	const note = entry.note?.trim();
	return `<outline type="rss"${attr("text", entry.name)}${attr("title", entry.name)}${attr("xmlUrl", entry.feedUrl?.trim() ?? "")}${attr("htmlUrl", entry.url)}${note ? attr("description", note) : ""} />`;
}

/** OPML 2.0 document. Entries without a feed URL are left out. */
export function buildBlogrollOpml(options: BlogrollOpmlOptions): string {
	const lines = [
		`<?xml version="1.0" encoding="UTF-8"?>`,
		`<opml version="2.0">`,
		`  <head>`,
		`    <title>${escapeXml(options.title)}</title>`,
		`    <ownerName>${escapeXml(options.ownerName)}</ownerName>`,
	];
	if (options.dateCreated) {
		lines.push(`    <dateCreated>${escapeXml(options.dateCreated.toUTCString())}</dateCreated>`);
	}
	lines.push(`    <docs>${escapeXml(options.docs ?? OPML_DOCS)}</docs>`);
	lines.push(`  </head>`, `  <body>`);

	for (const group of groupBlogroll(options.entries.filter(hasFeed))) {
		if (group.category) {
			lines.push(`    <outline${attr("text", group.category)}${attr("title", group.category)}>`);
			for (const entry of group.entries) {
				lines.push(`      ${feedOutline(entry)}`);
			}
			lines.push(`    </outline>`);
		} else {
			for (const entry of group.entries) {
				lines.push(`    ${feedOutline(entry)}`);
			}
		}
	}

	lines.push(`  </body>`, `</opml>`, ``);
	return lines.join("\n");
}

export function blogrollOpmlResponse(
	entries: readonly BlogrollEntry[],
	dateCreated = new Date(),
): Response {
	return new Response(
		buildBlogrollOpml({
			title: BLOGROLL_TITLE,
			ownerName: "Thuc Nguyen",
			entries,
			dateCreated,
		}),
		{
			headers: {
				"Content-Type": OPML_CONTENT_TYPE,
			},
		},
	);
}
