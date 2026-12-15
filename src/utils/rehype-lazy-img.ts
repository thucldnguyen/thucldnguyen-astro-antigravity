/**
 * Content images are below the fold. Lazy-load them, and cap very large
 * sources so Astro's image pipeline does not emit full-resolution files.
 * Sharp will not enlarge an image that is already smaller than the cap.
 */
import path from "node:path";
import sharp from "sharp";
import { visit } from "unist-util-visit";

const MAX_CONTENT_WIDTH = 1600;

export function rehypeLazyImg() {
	return async (tree: import("unist").Node, file: { path?: string }) => {
		const images: import("hast").Element[] = [];
		visit(tree, "element", (node: import("hast").Element) => {
			if (node.tagName === "img") images.push(node);
		});

		const base = file.path ? path.dirname(file.path) : process.cwd();
		for (const node of images) {
			node.properties = node.properties || {};
			node.properties.loading = "lazy";
			node.properties.decoding = "async";

			const src = node.properties.src;
			if (typeof src !== "string" || node.properties.width) continue;
			if (/^(https?:|data:|\/)/.test(src)) continue;

			try {
				const absolute = path.resolve(base, decodeURI(src));
				const meta = await sharp(absolute).metadata();
				if (meta.width && meta.width > MAX_CONTENT_WIDTH) {
					node.properties.width = MAX_CONTENT_WIDTH;
				}
				// Animated GIFs become multi-megabyte WebPs at the default quality.
				if (meta.format === "gif" || absolute.toLowerCase().endsWith(".gif")) {
					node.properties.quality = 45;
				}
			} catch {
				// Keep the intrinsic size when the file cannot be measured.
			}
		}
	};
}
