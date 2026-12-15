/**
 * Open Graph and Twitter card tags for a share image.
 * Twitter tags use name=, which is what X reads. Open Graph stays on property=.
 */
export function socialMetaTags({
	title,
	description,
	url,
	image,
	width,
	height,
	alt,
	siteName,
	ogType,
}) {
	const type = image.toLowerCase().includes(".png") ? "image/png" : "image/jpeg";
	return [
		{ attr: "property", key: "og:type", content: ogType },
		{ attr: "property", key: "og:url", content: url },
		{ attr: "property", key: "og:title", content: title },
		{ attr: "property", key: "og:description", content: description },
		{ attr: "property", key: "og:image", content: image },
		{ attr: "property", key: "og:image:width", content: String(width) },
		{ attr: "property", key: "og:image:height", content: String(height) },
		{ attr: "property", key: "og:image:alt", content: alt },
		{ attr: "property", key: "og:image:type", content: type },
		{ attr: "property", key: "og:site_name", content: siteName },
		{ attr: "name", key: "twitter:card", content: "summary_large_image" },
		{ attr: "name", key: "twitter:site", content: "@thucldnguyen" },
		{ attr: "name", key: "twitter:creator", content: "@thucldnguyen" },
		{ attr: "name", key: "twitter:url", content: url },
		{ attr: "name", key: "twitter:title", content: title },
		{ attr: "name", key: "twitter:description", content: description },
		{ attr: "name", key: "twitter:image", content: image },
		{ attr: "name", key: "twitter:image:alt", content: alt },
	];
}
