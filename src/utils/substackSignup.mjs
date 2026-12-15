/**
 * Subscribe URL for a Substack publication, or null when the signup should not render.
 * Accepts a publication home (`https://name.substack.com` or a custom domain)
 * and ignores a trailing slash, `/embed`, or `/subscribe` path.
 * @param {string | null | undefined} publicationUrl
 * @returns {string | null}
 */
export function substackSubscribeUrl(publicationUrl) {
	const trimmed = String(publicationUrl ?? "").trim();
	if (!trimmed) return null;

	let url;
	try {
		url = new URL(trimmed);
	} catch {
		return null;
	}

	if (url.protocol !== "https:" && url.protocol !== "http:") return null;
	if (!url.hostname || url.username || url.password) return null;

	return `${url.origin}/subscribe`;
}
