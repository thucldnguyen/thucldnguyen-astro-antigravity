import { getCollection } from "astro:content";
import { renderThoughtMarkdown } from "../../utils/markdownExport";

export const prerender = true;

export async function getStaticPaths() {
	const thoughts = await getCollection("thoughts");
	return thoughts.map((thought) => ({
		params: { slug: thought.id },
		props: { markdown: renderThoughtMarkdown(thought) },
	}));
}

export function GET({ props }: { props: { markdown: string } }) {
	return new Response(props.markdown, {
		headers: {
			"Content-Type": "text/markdown; charset=utf-8",
		},
	});
}
