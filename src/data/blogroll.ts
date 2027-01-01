/**
 * Curated blogs for /blogroll/ and /blogroll.opml.
 *
 * Do not add blogs that are only examples. A 2019 testing roundup lives in the blog archive;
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
 * - relatedPost: optional link to one of my own posts, shown below the note
 */
export interface BlogrollEntry {
	name: string;
	url: string;
	feedUrl?: string;
	category?: string;
	note?: string;
	relatedPost?: {
		title: string;
		url: string;
	};
}

export const blogroll: BlogrollEntry[] = [
	{
		name: "Direct the ship, don’t row: Sherif Mansour on what it takes to be a great product manager in the AI era",
		url: "https://www.atlassian.com/blog/leadership/sherif-mansour-lennys-podcast-pm-craft-ai-era",
		note: "I agree with the author that PMs should not row. PMs should direct the ship instead. But in an emergency, a PM should also row. If there's a critical UX issue or UX bug that I can fix, I want to fix it and help the team move fast.",
		relatedPost: {
			title: "I’m a PM and I Ship Code to Prod",
			url: "/blog/pm-shipped-code-to-prod/",
		},
	},
];
