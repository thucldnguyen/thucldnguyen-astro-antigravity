/** Keep frontmatter slugs and legacy Astro IDs on the same public route. */
export function blogSlug(post: { id: string; data: { slug?: string } }): string {
    return (post.data.slug || post.id).replace(/^\/+|\/+$/g, "").replace(/^blog\//, "");
}

/**
 * Public blog entries. `draft: true` is unpublished.
 * Future dates and filenames that start with `_` stay public.
 */
export function isPublishedBlogPost(post: { data: { draft?: boolean } }): boolean {
    return post.data.draft !== true;
}

export function blogPath(post: { id: string; data: { slug?: string } }): string {
    return `/blog/${blogSlug(post)}/`;
}

/** Public page URLs use a trailing slash and no campaign parameters. */
export function canonicalPageUrl(pathname: string, site: URL): URL {
    const path = pathname.replace(/^\/+|\/+$/g, "");
    return new URL(path ? `/${path}/` : "/", site);
}
