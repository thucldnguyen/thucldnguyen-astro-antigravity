import {
	highlightMatch,
	searchDocuments,
	type SearchDocument,
	type SearchResult,
} from "../utils/searchIndex";

const INDEX_URL = "/search-index.json";
const SHORTCUT_FLAG = "__thucldnguyenSiteSearch";

interface SearchBox {
	input: HTMLInputElement;
	results: HTMLElement;
	status: HTMLElement;
	idPrefix: string;
	activeIndex: number;
	items: SearchResult[];
	query: string;
	syncUrl: boolean;
}

const boxes: SearchBox[] = [];
let indexPromise: Promise<SearchDocument[]> | null = null;
let returnFocus: HTMLElement | null = null;

function loadIndex() {
	if (!indexPromise) {
		indexPromise = fetch(INDEX_URL).then(async (response) => {
			if (!response.ok) throw new Error(String(response.status));
			return (await response.json()) as SearchDocument[];
		});
	}
	return indexPromise;
}

function formatDate(isoDate: string): string {
	const [year, month, day] = isoDate.split("-").map(Number);
	if (!year || !month || !day) return isoDate;
	return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString("en-US", {
		year: "numeric",
		month: "short",
		day: "numeric",
		timeZone: "UTC",
	});
}

function liveBoxes(): SearchBox[] {
	return boxes.filter((box) => box.input.isConnected);
}

function setStatus(box: SearchBox, message: string) {
	box.status.textContent = message;
}

function renderBox(box: SearchBox) {
	box.results.replaceChildren();
	const query = box.query.trim();
	if (!query) {
		setStatus(box, "Type to search blog posts and thoughts.");
		box.input.removeAttribute("aria-activedescendant");
		return;
	}
	if (box.items.length === 0) {
		setStatus(box, "No matching posts or thoughts.");
		box.input.removeAttribute("aria-activedescendant");
		return;
	}
	setStatus(
		box,
		`${box.items.length} ${box.items.length === 1 ? "result" : "results"}`,
	);
	for (const [index, result] of box.items.entries()) {
		const link = document.createElement("a");
		link.href = result.url;
		link.id = `${box.idPrefix}-option-${index}`;
		link.setAttribute("role", "option");
		link.setAttribute("aria-selected", index === box.activeIndex ? "true" : "false");
		link.className = [
			"search-result block rounded-xl px-3 py-3 outline-none transition-colors",
			"hover:bg-violet-50 dark:hover:bg-violet-950/40",
			"focus-visible:bg-violet-50 dark:focus-visible:bg-violet-950/40",
			index === box.activeIndex ? "bg-violet-50 dark:bg-violet-950/50" : "",
		].join(" ");

		const top = document.createElement("span");
		top.className = "flex items-start gap-2";
		const badge = document.createElement("span");
		badge.className =
			result.type === "Blog"
				? "shrink-0 rounded-full bg-violet-100 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-violet-800 dark:bg-violet-900/70 dark:text-violet-200"
				: "shrink-0 rounded-full bg-fuchsia-100 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-fuchsia-800 dark:bg-fuchsia-900/70 dark:text-fuchsia-200";
		badge.textContent = result.type;
		const title = document.createElement("span");
		title.className = "min-w-0 font-semibold text-slate-900 dark:text-white";
		title.innerHTML = highlightMatch(result.title, query);
		top.append(badge, title);

		const meta = document.createElement("span");
		meta.className = "mt-1 block text-xs text-slate-500 dark:text-slate-400";
		const tags = result.tags.slice(0, 4).join(", ");
		meta.textContent = [formatDate(result.date), tags].filter(Boolean).join(" · ");

		const snippet = document.createElement("span");
		snippet.className = "mt-1 block text-sm text-slate-600 dark:text-slate-300";
		snippet.innerHTML = highlightMatch(result.snippet, query);

		link.append(top, meta, snippet);
		box.results.append(link);
	}
	const active = document.getElementById(`${box.idPrefix}-option-${box.activeIndex}`);
	if (active) {
		box.input.setAttribute("aria-activedescendant", active.id);
		active.scrollIntoView({ block: "nearest" });
	}
}

async function runSearch(box: SearchBox) {
	const query = box.input.value;
	box.query = query;
	if (box.syncUrl) {
		const url = new URL(window.location.href);
		const trimmed = query.trim();
		if (trimmed) url.searchParams.set("q", trimmed);
		else url.searchParams.delete("q");
		history.replaceState(null, "", `${url.pathname}${url.search}`);
	}
	if (!query.trim()) {
		box.items = [];
		box.activeIndex = 0;
		renderBox(box);
		return;
	}
	setStatus(box, "Loading search index…");
	try {
		const documents = await loadIndex();
		if (!box.input.isConnected || box.input.value !== query) return;
		box.items = searchDocuments(documents, query).slice(0, 20);
		box.activeIndex = 0;
		renderBox(box);
	} catch {
		if (box.input.isConnected) setStatus(box, "Search is unavailable right now.");
	}
}

function moveActive(box: SearchBox, delta: number) {
	if (box.items.length === 0) return;
	const count = box.items.length;
	box.activeIndex = (box.activeIndex + delta + count) % count;
	renderBox(box);
}

function openActive(box: SearchBox) {
	const result = box.items[box.activeIndex];
	if (!result) return;
	window.location.href = result.url;
}

function wireBox(
	input: HTMLInputElement,
	results: HTMLElement,
	status: HTMLElement,
	idPrefix: string,
	syncUrl: boolean,
) {
	if (input.dataset.wired === "true") return;
	input.dataset.wired = "true";
	const box: SearchBox = {
		input,
		results,
		status,
		idPrefix,
		activeIndex: 0,
		items: [],
		query: input.value,
		syncUrl,
	};
	boxes.push(box);
	input.addEventListener("input", () => {
		void runSearch(box);
	});
	input.addEventListener("keydown", (event) => {
		if (event.key === "ArrowDown") {
			event.preventDefault();
			moveActive(box, 1);
		} else if (event.key === "ArrowUp") {
			event.preventDefault();
			moveActive(box, -1);
		} else if (event.key === "Enter") {
			if (box.items.length > 0) {
				event.preventDefault();
				openActive(box);
			}
		}
	});
	if (input.value.trim()) void runSearch(box);
	else renderBox(box);
}

function dialogElements() {
	const dialog = document.getElementById("search-dialog");
	const input = document.getElementById("search-input");
	const results = document.getElementById("search-results");
	const status = document.getElementById("search-status");
	if (
		!(dialog instanceof HTMLElement) ||
		!(input instanceof HTMLInputElement) ||
		!(results instanceof HTMLElement) ||
		!(status instanceof HTMLElement)
	) {
		return null;
	}
	return { dialog, input, results, status };
}

function focusableIn(dialog: HTMLElement): HTMLElement[] {
	return [
		...dialog.querySelectorAll<HTMLElement>(
			'a[href], button:not([disabled]):not([tabindex="-1"]), input:not([disabled])',
		),
	];
}

export function openSearch() {
	const parts = dialogElements();
	if (!parts) return;
	returnFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
	parts.dialog.hidden = false;
	document.documentElement.classList.add("search-lock");
	document.getElementById("search-open")?.setAttribute("aria-expanded", "true");
	parts.input.focus();
	parts.input.select();
}

export function closeSearch() {
	const parts = dialogElements();
	if (!parts || parts.dialog.hidden) return;
	parts.dialog.hidden = true;
	document.documentElement.classList.remove("search-lock");
	document.getElementById("search-open")?.setAttribute("aria-expanded", "false");
	if (returnFocus?.isConnected) returnFocus.focus();
}

function toggleSearch() {
	const dialog = document.getElementById("search-dialog");
	if (!(dialog instanceof HTMLElement)) return;
	if (dialog.hidden) openSearch();
	else closeSearch();
}

function onDocumentClick(event: MouseEvent) {
	const target = event.target instanceof Element ? event.target : null;
	if (!target) return;
	if (target.closest("#search-open")) {
		event.preventDefault();
		openSearch();
		return;
	}
	if (target.closest("#mobile-search-open")) {
		event.preventDefault();
		document.getElementById("close-menu-btn")?.click();
		openSearch();
		return;
	}
	if (target.closest("[data-search-close]")) {
		event.preventDefault();
		closeSearch();
	}
}

function onDocumentKeydown(event: KeyboardEvent) {
	const dialog = document.getElementById("search-dialog");
	if (!(dialog instanceof HTMLElement) || dialog.hidden) return;
	if (event.key === "Escape") {
		event.preventDefault();
		closeSearch();
		return;
	}
	if (event.key !== "Tab") return;
	const items = focusableIn(dialog);
	if (items.length === 0) return;
	const first = items[0];
	const last = items[items.length - 1];
	if (!first || !last) return;
	const active = document.activeElement;
	if (event.shiftKey && (active === first || !dialog.contains(active))) {
		event.preventDefault();
		last.focus();
	} else if (!event.shiftKey && active === last) {
		event.preventDefault();
		first.focus();
	}
}

function ensureGlobalListeners() {
	const flag = globalThis as typeof globalThis & { [SHORTCUT_FLAG]?: boolean };
	if (flag[SHORTCUT_FLAG]) return;
	flag[SHORTCUT_FLAG] = true;
	// Capture runs before Astro's client router, which would otherwise follow the
	// search link instead of opening the dialog.
	document.addEventListener("click", onDocumentClick, true);
	document.addEventListener("keydown", onDocumentKeydown);
	window.addEventListener("keydown", (event) => {
		if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
			event.preventDefault();
			const pageInput = document.getElementById("page-search-input");
			if (document.getElementById("search-page") && pageInput instanceof HTMLInputElement) {
				pageInput.focus();
				pageInput.select();
				return;
			}
			toggleSearch();
		}
	});
	void loadIndex();
}

function boot() {
	ensureGlobalListeners();
	const kbd = document.getElementById("search-kbd");
	if (kbd) {
		const apple = /Mac|iPhone|iPad/.test(navigator.platform);
		kbd.textContent = apple ? "⌘K" : "Ctrl K";
	}
	const modal = dialogElements();
	if (modal) {
		wireBox(modal.input, modal.results, modal.status, "search", false);
	}
	const pageInput = document.getElementById("page-search-input");
	const pageResults = document.getElementById("page-search-results");
	const pageStatus = document.getElementById("page-search-status");
	if (
		pageInput instanceof HTMLInputElement &&
		pageResults instanceof HTMLElement &&
		pageStatus instanceof HTMLElement
	) {
		// /search/?q= is a static page, so the query is read in the browser.
		const fromUrl = new URLSearchParams(window.location.search).get("q");
		if (fromUrl && pageInput.value !== fromUrl) pageInput.value = fromUrl;
		wireBox(pageInput, pageResults, pageStatus, "page-search", true);
	}
	for (const box of liveBoxes()) {
		if (!box.query.trim()) renderBox(box);
	}
}

boot();
document.addEventListener("astro:page-load", boot);
