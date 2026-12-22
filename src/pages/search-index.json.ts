import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { buildSearchIndex } from "../utils/searchIndex";

export const prerender = true;

/** Static JSON corpus for client-side search. Drafts never enter this file. */
export const GET: APIRoute = async () => {
	const [posts, thoughts] = await Promise.all([
		getCollection("blog"),
		getCollection("thoughts"),
	]);
	const index = buildSearchIndex({ posts, thoughts });
	return new Response(JSON.stringify(index), {
		headers: {
			"Content-Type": "application/json; charset=utf-8",
		},
	});
};
