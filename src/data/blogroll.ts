/**
 * Curated blogs for /blogroll/ and /blogroll.opml.
 *
 * Leave this empty until there is a real list to publish. Do not add blogs
 * that are only examples. A 2019 testing roundup lives in the blog archive;
 * it is not this list, and it does not include feed URLs.
 *
 * Entry shape — copy an object into `blogroll` to publish it:
 *
 * - name:     display name of the blog or author
 * - url:      site URL (https)
 * - feedUrl:  optional RSS or Atom URL. Omit it, or leave it blank, when the
 *             site has no feed. Those entries stay on the page and out of the
 *             OPML file.
 * - category: optional group label. The page and the OPML file cluster entries
 *             that share a category. A blank category is uncategorized.
 * - note:     optional one-line reason the blog is on the list
 */
export interface BlogrollEntry {
	name: string;
	url: string;
	feedUrl?: string;
	category?: string;
	note?: string;
}

export const blogroll: BlogrollEntry[] = [];
