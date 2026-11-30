/**
 * Shared helpers for tag URLs.
 *
 * Every tag link, tag page path, canonical and sitemap entry must go through
 * these helpers so that the URL we publish is the final URL (lowercase,
 * hyphenated, trailing slash) and never one that Netlify has to 301-redirect.
 */

/**
 * Turn a raw tag ("Public Safety", "AI", "public-safety") into its URL slug
 * ("public-safety", "ai"). Tags that differ only by case, spaces, underscores
 * or hyphens produce the same slug and therefore share one tag page.
 */
export function slugifyTag(tag: string): string {
	return tag
		.normalize("NFKD")
		.replace(/[\u0300-\u036f]/g, "") // strip accents
		.trim()
		.toLowerCase()
		.replace(/[\s_]+/g, "-") // spaces / underscores -> hyphen
		.replace(/[^\p{L}\p{N}-]+/gu, "") // drop anything that isn't URL-safe
		.replace(/-+/g, "-") // collapse repeated hyphens
		.replace(/^-|-$/g, ""); // trim leading/trailing hyphens
}

/** Root-relative URL of a tag page, always with a trailing slash. */
export function tagUrl(tag: string): string {
	return `/tags/${slugifyTag(tag)}/`;
}

/**
 * Pick a readable display label among variants of the same tag.
 * Prefers the variant with the most capital letters (e.g. "AI" over "ai",
 * "Public Safety" over "public-safety"), then the most used, then A–Z.
 */
export function pickTagLabel(variants: Map<string, number>): string {
	const capitals = (s: string) => (s.match(/\p{Lu}/gu) || []).length;
	return [...variants.entries()].sort(
		([a, aCount], [b, bCount]) =>
			capitals(b) - capitals(a) || bCount - aCount || a.localeCompare(b),
	)[0][0];
}

export interface TagGroup<T> {
	slug: string;
	label: string;
	variants: string[];
	items: T[];
}

/**
 * Group items (e.g. blog posts) by tag slug. Each item appears at most once per
 * group even if it lists several variants of the same tag.
 */
export function groupByTag<T>(
	items: T[],
	getTags: (item: T) => (string | undefined | null)[] | undefined,
): TagGroup<T>[] {
	const groups = new Map<
		string,
		{ variants: Map<string, number>; items: Set<T> }
	>();
	for (const item of items) {
		for (const raw of getTags(item) ?? []) {
			if (!raw) continue;
			const slug = slugifyTag(raw);
			if (!slug) continue;
			let group = groups.get(slug);
			if (!group) {
				group = { variants: new Map(), items: new Set() };
				groups.set(slug, group);
			}
			group.variants.set(raw, (group.variants.get(raw) ?? 0) + 1);
			group.items.add(item);
		}
	}
	return [...groups.entries()]
		.map(([slug, g]) => ({
			slug,
			label: pickTagLabel(g.variants),
			variants: [...g.variants.keys()].sort(),
			items: [...g.items],
		}))
		.sort((a, b) => a.label.localeCompare(b.label));
}

/** Drop tags that collapse to the same slug, keeping the first occurrence. */
export function uniqueTagsBySlug(tags: string[]): string[] {
	const seen = new Set<string>();
	return tags.filter((tag) => {
		const slug = slugifyTag(tag);
		if (!slug || seen.has(slug)) return false;
		seen.add(slug);
		return true;
	});
}
