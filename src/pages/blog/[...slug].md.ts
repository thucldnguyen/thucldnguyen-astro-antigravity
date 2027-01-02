import { getCollection } from "astro:content";
import { blogMarkdownTargets } from "../../utils/markdownExport";

export const prerender = true;

export async function getStaticPaths() {
	const posts = await getCollection("blog");
	return blogMarkdownTargets(posts).map((target) => ({
		params: {
			slug: target.path.slice("/blog/".length, -".md".length),
		},
		props: { markdown: target.markdown },
	}));
}

export function GET({ props }: { props: { markdown: string } }) {
	return new Response(props.markdown, {
		headers: {
			"Content-Type": "text/markdown; charset=utf-8",
		},
	});
}
