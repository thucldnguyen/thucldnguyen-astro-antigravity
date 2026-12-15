/**
 * gtag("config") already sends a page_view for the first load.
 * astro:page-load also fires on that first load, so the manual event has to
 * skip it and only run for later view transitions.
 */
export function createPageViewTracker() {
	return {
		gaReady: false,
		initialPath: null,
		markInitialPageView(path) {
			this.gaReady = true;
			this.initialPath = path;
		},
		onPageLoad(path) {
			if (!this.gaReady) return null;
			if (this.initialPath !== null && this.initialPath === path) {
				this.initialPath = null;
				return null;
			}
			return { page_path: path };
		},
	};
}
