import { createHash } from "node:crypto";
import { mkdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const WIDTH = 1200;
const HEIGHT = 630;
const MAX_BYTES = 300 * 1024;

function sourcePath(image) {
	if (image && typeof image === "object" && typeof image.fsPath === "string") {
		return image.fsPath;
	}
	if (typeof image === "string" && image.startsWith("/") && !image.startsWith("//")) {
		return path.join(process.cwd(), "public", image);
	}
	throw new Error("Share image has no filesystem path");
}

/**
 * Write a 1200x630 JPEG share image and return its public URL.
 * LinkedIn and X accept JPEG. WebP share images and multi-megabyte originals do not.
 * The file is written into dist during production builds (public/ is already copied
 * by then) and into public/og during dev.
 */
export async function buildShareImage(image, prod = false) {
	const fsPath = sourcePath(image);
	const fileStat = await stat(fsPath);
	const hash = createHash("sha1")
		.update(fsPath)
		.update(String(fileStat.size))
		.update(String(Math.round(fileStat.mtimeMs)))
		.digest("hex")
		.slice(0, 12);
	const filename = `${hash}.jpg`;
	const outDir = path.join(process.cwd(), prod ? "dist" : "public", "og");
	await mkdir(outDir, { recursive: true });

	let quality = 70;
	let buffer;
	do {
		buffer = await sharp(fsPath, { failOn: "none" })
			.rotate()
			.resize(WIDTH, HEIGHT, fsPath.replace(/\\/g, "/").endsWith("/assets/two-rides-two-poems-two-postcards/hero.webp")
				? { fit: "contain", background: "#f4eddd" }
				: { fit: "cover", position: "centre" })
			.flatten({ background: "#ffffff" })
			.jpeg({ quality, mozjpeg: true })
			.toBuffer();
		quality -= 10;
	} while (buffer.length > MAX_BYTES && quality >= 30);

	await writeFile(path.join(outDir, filename), buffer);
	return {
		src: `/og/${filename}`,
		attributes: { width: WIDTH, height: HEIGHT },
	};
}
