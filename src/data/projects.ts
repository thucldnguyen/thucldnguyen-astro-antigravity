/**
 * Documented builds for /projects/.
 *
 * Add a project by appending an entry. The page sorts by `date`, newest first,
 * so file order does not matter. Use a date the source post actually states.
 * Set `url` or `repo` only when that post gives the address. Leave them off
 * otherwise. `sources` records where the facts came from and is not rendered.
 */

export type ProjectLink = {
	href: string;
	label: string;
};

export type Project = {
	id: string;
	name: string;
	/** ISO date (YYYY-MM-DD) used for newest-first ordering. */
	date: string;
	/** Date text taken from the source post. */
	dateLabel: string;
	summary: string;
	posts: ProjectLink[];
	/** Live site, only when a source post states one. */
	url?: ProjectLink;
	/** Source repository, only when a source post states one. */
	repo?: ProjectLink;
	/** Repo paths that establish the facts. Not rendered. */
	sources: string[];
};

export const projects: Project[] = [
	{
		id: "mira-cartoon-studio",
		name: "Mira Cartoon Studio",
		date: "2026-12-05",
		dateLabel: "Dec 5, 2026",
		summary:
			"A reusable AI cartoon pipeline for my three-year-old daughter, Mira, using ChatGPT for the script and illustrations, ElevenLabs for Vietnamese narration, and Codex with Remotion to render MP4s.",
		posts: [
			{
				href: "/blog/ai-cartoon-studio-for-my-daughter/",
				label:
					"I Built an AI Cartoon Studio for My 3-Year-Old. Generating Cartoons Was the Easy Part.",
			},
		],
		sources: [
			"src/content/blog/2026-12-05-ai-cartoon-studio-for-my-daughter.md",
			"src/pages/topics/personal-ai-agents.astro",
		],
	},
	{
		id: "rio-farm",
		name: "Rio Farm",
		date: "2026-12-20",
		dateLabel: "Dec 20, 2026",
		summary:
			"My sister-in-law's macadamia farm site in Lâm Hà. In February I rebuilt riofarm.vn from Gatsby to Astro 5 in four days from Telegram. A later write-up covers the redesign, language switcher, and checkout fixes.",
		posts: [
			{
				href: "/blog/6-3-astra-gpt-dot-rio-farm/",
				label: "6.3 Astra Had the Eye. GPT Dot Shipped the Website.",
			},
			{
				href: "/blog/openclaw-riofarm-demo/",
				label:
					"OpenClaw rebuilding my family's farm website - Here's what surprised me",
			},
		],
		url: {
			href: "https://riofarm.vn",
			label: "riofarm.vn",
		},
		repo: {
			href: "https://github.com/thucldnguyen/Riofarm-astro",
			label: "Riofarm-astro",
		},
		sources: [
			"src/content/blog/2026-12-20-6-3-astra-gpt-dot-rio-farm.md",
			"src/content/blog/2026-02-18-openclaw-riofarm-demo.mdx",
		],
	},
	{
		id: "geoguru",
		name: "GeoGuru",
		date: "2026-02-02",
		dateLabel: "Feb 2, 2026",
		summary:
			"A rapid-fire game on this site with a flag-guessing round and a country-shape round. Thuan Ho and I first built it in college with WPF and .NET, and I brought it back in one morning with an AI-assisted workflow.",
		posts: [
			{
				href: "/blog/launching-geoguru/",
				label: "Launching GeoGuru: Experiments in AI-Accelerated Game Dev",
			},
		],
		url: {
			href: "/game/geoguru/",
			label: "Play GeoGuru",
		},
		sources: [
			"src/content/blog/2026-02-02-launching-geoguru.mdx",
			"src/pages/game/geoguru/index.astro",
		],
	},
	{
		id: "bug-triage-agent",
		name: "Bug Triage Agent",
		date: "2026-01-31",
		dateLabel: "Jan 31, 2026",
		summary:
			"An agent I built with Glean. It reads customer-reported Jira tickets, searches Quip, SharePoint, Jira, and Slack, and proposes the next action. I review the decision.",
		posts: [
			{
				href: "/blog/ai-first-pm/",
				label: "Designing an AI-First PM Workflow in a Real Enterprise",
			},
		],
		sources: ["src/content/blog/2026-01-31-ai-first-pm.md"],
	},
];

/** Newest documented date first. Equal dates keep the order of `entries`. */
export function listProjects(entries: readonly Project[] = projects): Project[] {
	return entries
		.map((project, index) => ({ project, index }))
		.sort((a, b) => {
			const byDate = b.project.date.localeCompare(a.project.date);
			return byDate === 0 ? a.index - b.index : byDate;
		})
		.map(({ project }) => project);
}
