import { blogPath } from "./publishedUrls.ts";

export type SearchEntryType = "Blog" | "Thought";

export interface SearchDocument {
	id: string;
	type: SearchEntryType;
	title: string;
	description: string;
	tags: string[];
	body: string;
	url: string;
	date: string;
}

export interface SearchResult {
	id: string;
	type: SearchEntryType;
	title: string;
	description: string;
	tags: string[];
	url: string;
	date: string;
	snippet: string;
}

interface IndexablePost {
	id: string;
	body?: string | null;
	data: {
		title: string;
		description?: string;
		date: Date;
		tags?: string[];
		slug?: string;
		draft?: boolean;
	};
}

interface IndexableThought {
	id: string;
	data: {
		title?: string;
		content: string;
		publishedAt: Date;
	};
}

const SNIPPET_RADIUS = 90;

/** A post is public when it is not explicitly marked as a draft. */
export function isPublishedBlogPost(post: { data: { draft?: boolean } }): boolean {
	return post.data.draft !== true;
}

/** Turn markdown into the text a reader would search. */
export function toPlainText(value: string): string {
	return value
		.replace(/```[\s\S]*?```/g, " ")
		.replace(/`([^`]+)`/g, "$1")
		.replace(/!\[[^\]]*]\([^)]*\)/g, " ")
		.replace(/\[([^\]]+)]\([^)]*\)/g, "$1")
		.replace(/<[^>]+>/g, " ")
		.replace(/^#{1,6}\s+/gm, "")
		.replace(/(\*\*|__|\*|_|~~)/g, "")
		.replace(/\s+/g, " ")
		.trim();
}

function dateKey(date: Date): string {
	return date.toISOString().slice(0, 10);
}

function excerpt(text: string, max = 180): string {
	const plain = toPlainText(text);
	if (plain.length <= max) return plain;
	return `${plain.slice(0, max - 1).trimEnd()}…`;
}

function thoughtTitle(thought: IndexableThought): string {
	const title = thought.data.title?.trim() ?? "";
	const placeholder = title.length === 0 || /^\d{4}-\d{2}-\d{2}-/.test(title);
	if (!placeholder) return title;
	const plain = toPlainText(thought.data.content);
	const sentence = plain.split(/(?<=[.!?])\s/)[0] || plain || thought.id;
	if (sentence.length <= 90) return sentence;
	return `${sentence.slice(0, 87).trimEnd()}…`;
}

function isExcludedUrl(url: string): boolean {
	return url.toLowerCase().includes("/keystatic");
}

function postDocument(post: IndexablePost): SearchDocument | null {
	if (!isPublishedBlogPost(post)) return null;
	const url = blogPath(post);
	if (isExcludedUrl(url)) return null;
	const body = toPlainText(post.body ?? "");
	const description = toPlainText(post.data.description ?? "");
	return {
		id: post.id,
		type: "Blog",
		title: post.data.title,
		description,
		tags: [...(post.data.tags ?? [])],
		body,
		url,
		date: dateKey(post.data.date),
	};
}

function thoughtDocument(thought: IndexableThought): SearchDocument | null {
	const url = `/thoughts/${thought.id}/`;
	if (isExcludedUrl(url)) return null;
	const body = toPlainText(thought.data.content ?? "");
	return {
		id: thought.id,
		type: "Thought",
		title: thoughtTitle(thought),
		description: excerpt(thought.data.content ?? ""),
		tags: [],
		body,
		url,
		date: dateKey(thought.data.publishedAt),
	};
}

/** Build the static search corpus from published blog posts and thoughts. */
export function buildSearchIndex(input: {
	posts: readonly IndexablePost[];
	thoughts: readonly IndexableThought[];
}): SearchDocument[] {
	const documents = [
		...input.posts.map(postDocument),
		...input.thoughts.map(thoughtDocument),
	].filter((entry): entry is SearchDocument => entry !== null);
	return documents.sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
}

function normalize(value: string): string {
	return value
		.toLowerCase()
		.normalize("NFKD")
		.replace(/[\u0300-\u036f]/g, "")
		.replace(/[^a-z0-9]+/g, " ")
		.trim();
}

function queryTerms(query: string): string[] {
	return normalize(query).split(/\s+/).filter(Boolean);
}

function fieldHas(text: string, term: string): boolean {
	return normalize(text).includes(term);
}

function scoreDocument(doc: SearchDocument, terms: string[]): number {
	const fields: Array<[string, number]> = [
		[doc.title, 10],
		[doc.tags.join(" "), 6],
		[doc.description, 4],
		[doc.body, 1],
	];
	let score = 0;
	for (const term of terms) {
		let matched = false;
		for (const [text, weight] of fields) {
			if (fieldHas(text, term)) {
				score += weight;
				matched = true;
			}
		}
		if (!matched) return 0;
	}
	return score;
}

function snippetFor(doc: SearchDocument, terms: string[]): string {
	// Prefer the excerpt or body so the snippet is not a second copy of the title.
	const prose = [doc.description, doc.body].filter((text) => text.trim().length > 0);
	const source =
		prose.find((text) => terms.every((term) => text.toLowerCase().includes(term))) ??
		prose.find((text) => terms.some((term) => text.toLowerCase().includes(term))) ??
		doc.title;
	const lower = source.toLowerCase();
	let index = -1;
	for (const term of terms) {
		const found = lower.indexOf(term);
		if (found !== -1 && (index === -1 || found < index)) index = found;
	}
	if (index === -1) return source.slice(0, SNIPPET_RADIUS * 2);
	let start = Math.max(0, index - SNIPPET_RADIUS);
	if (start > 0) {
		const word = source.indexOf(" ", start);
		if (word !== -1 && word < index) start = word + 1;
	}
	const end = Math.min(source.length, index + SNIPPET_RADIUS);
	const prefix = start > 0 ? "…" : "";
	const suffix = end < source.length ? "…" : "";
	return `${prefix}${source.slice(start, end).trim()}${suffix}`;
}

/** Rank documents where every query word appears in the title, tags, excerpt, or body. */
export function searchDocuments(documents: readonly SearchDocument[], query: string): SearchResult[] {
	const terms = queryTerms(query);
	if (terms.length === 0) return [];
	return documents
		.map((doc) => ({ doc, score: scoreDocument(doc, terms) }))
		.filter((entry) => entry.score > 0)
		.sort((a, b) => b.score - a.score || b.doc.date.localeCompare(a.doc.date))
		.map(({ doc }) => ({
			id: doc.id,
			type: doc.type,
			title: doc.title,
			description: doc.description,
			tags: doc.tags,
			url: doc.url,
			date: doc.date,
			snippet: snippetFor(doc, terms),
		}));
}

function escapeHtml(value: string): string {
	return value
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll(">", "&gt;")
		.replaceAll('"', "&quot;");
}

/** Escape text, then wrap case-insensitive term matches in <mark>. */
export function highlightMatch(value: string, query: string): string {
	const terms = queryTerms(query).sort((a, b) => b.length - a.length);
	const escaped = escapeHtml(value);
	if (terms.length === 0) return escaped;
	const pattern = new RegExp(`(${terms.map(escapeRegExp).join("|")})`, "gi");
	return escaped.replace(pattern, "<mark>$1</mark>");
}

function escapeRegExp(value: string): string {
	return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
