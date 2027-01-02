import { blogPath, blogSlug, isPublishedBlogPost } from "./publishedUrls.ts";

export const SITE_ORIGIN = "https://thucldnguyen.com";

export interface BlogMarkdownEntry {
	id: string;
	body?: string;
	data: {
		title: string;
		description: string;
		date: Date;
		tags?: string[];
		slug?: string;
		draft?: boolean;
	};
}

export interface ThoughtMarkdownEntry {
	id: string;
	data: {
		title?: string;
		content: string;
		publishedAt: Date;
	};
}

export function blogMarkdownPath(post: { id: string; data: { slug?: string } }): string {
	return `/blog/${blogSlug(post)}.md`;
}

export function thoughtMarkdownPath(thought: { id: string }): string {
	return `/thoughts/${thought.id}.md`;
}

/** UTC calendar day, so build output does not depend on the machine timezone. */
export function formatMarkdownDate(date: Date): string {
	const year = date.getUTCFullYear();
	const month = String(date.getUTCMonth() + 1).padStart(2, "0");
	const day = String(date.getUTCDate()).padStart(2, "0");
	return `${year}-${month}-${day}`;
}

function oneLine(value: string): string {
	return value.replace(/\s+/g, " ").trim();
}

/**
 * Turn a content body into Markdown a reader can copy.
 * Drops MDX imports and replaces the site's component tags with Markdown.
 */
export function cleanMarkdownBody(source: string): string {
	const imports = new Map<string, string>();
	const kept: string[] = [];
	for (const line of source.split("\n")) {
		const imported = line.match(/^import\s+(\w+)\s+from\s+['"]([^'"]+)['"];?\s*$/);
		if (imported) {
			imports.set(imported[1], imported[2]);
			continue;
		}
		if (/^import\s/.test(line.trim())) continue;
		kept.push(line);
	}

	let text = kept.join("\n");
	text = text.replace(/^[ \t]*<BlogImage\b([^>]*)\/>[ \t]*$/gm, (_match, attrs: string) => {
		const alt = attrs.match(/\balt="([^"]*)"/)?.[1] ?? "";
		const srcName = attrs.match(/\bsrc=\{(\w+)\}/)?.[1];
		const src = srcName ? imports.get(srcName) : undefined;
		return src ? `![${alt}](${src})` : alt ? `![${alt}]` : "";
	});
	text = text.replace(/^[ \t]*<GameCTA\s*\/>[ \t]*$/gm, "[Play GeoGuru](/game/geoguru/)");
	text = text.replace(/^[ \t]*<\/?div\b[^>]*>[ \t]*$/gm, "");
	return text.replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
}

export function renderBlogMarkdown(post: BlogMarkdownEntry, siteOrigin = SITE_ORIGIN): string {
	const tags = (post.data.tags ?? []).map((tag) => tag.trim()).filter(Boolean);
	const lines = [
		`# ${post.data.title.trim()}`,
		"",
		`- Date: ${formatMarkdownDate(post.data.date)}`,
		`- Description: ${oneLine(post.data.description)}`,
		`- Canonical: ${new URL(blogPath(post), siteOrigin).href}`,
	];
	if (tags.length > 0) lines.push(`- Tags: ${tags.join(", ")}`);
	lines.push("", cleanMarkdownBody(post.body ?? ""), "");
	return lines.join("\n");
}

export function blogMarkdownTargets<T extends BlogMarkdownEntry>(
	posts: readonly T[],
	siteOrigin = SITE_ORIGIN,
) {
	return posts.filter(isPublishedBlogPost).map((post) => ({
		path: blogMarkdownPath(post),
		markdown: renderBlogMarkdown(post, siteOrigin),
	}));
}

function thoughtTitle(thought: ThoughtMarkdownEntry): string {
	const title = thought.data.title?.trim();
	if (title) return title;
	const content = oneLine(thought.data.content);
	const sentence = content.match(/^.{1,160}?[.!?]/);
	if (sentence && sentence[0].length < content.length) return sentence[0];
	if (content.length <= 120) return content;
	const clipped = content.slice(0, 117);
	const lastSpace = clipped.lastIndexOf(" ");
	const base = (lastSpace > 40 ? clipped.slice(0, lastSpace) : clipped).trimEnd();
	return `${base}...`;
}

export function renderThoughtMarkdown(
	thought: ThoughtMarkdownEntry,
	siteOrigin = SITE_ORIGIN,
): string {
	const canonical = new URL(`/thoughts/${thought.id}/`, siteOrigin).href;
	return [
		`# ${thoughtTitle(thought)}`,
		"",
		`- Date: ${formatMarkdownDate(thought.data.publishedAt)}`,
		`- Canonical: ${canonical}`,
		"",
		thought.data.content.trim(),
		"",
	].join("\n");
}
