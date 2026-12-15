/** Newest posts shown in the homepage "Latest posts" section. */
export const LATEST_POST_LIMIT = 6;

/** Newest flagged posts shown in the homepage "Featured writings" section. */
export const FEATURED_POST_LIMIT = 3;

interface HomepagePost {
	data: {
		date: Date;
		featured?: boolean;
	};
}

/**
 * Pick homepage sections from the site's published blog collection.
 *
 * Callers pass the same entries the blog index lists (`getCollection("blog")`).
 * This site has no separate draft or future-date filter, so both sections
 * follow that same set.
 *
 * Featured posts stay in Latest posts when they are among the newest entries.
 * Featuring a post highlights it; it does not remove it from the chronological list.
 */
export function selectHomepagePosts<T extends HomepagePost>(posts: readonly T[]): {
	featured: T[];
	latest: T[];
} {
	const byDate = [...posts].sort(
		(a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
	);
	return {
		latest: byDate.slice(0, LATEST_POST_LIMIT),
		featured: byDate
			.filter((post) => post.data.featured === true)
			.slice(0, FEATURED_POST_LIMIT),
	};
}
