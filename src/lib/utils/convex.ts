// Mock Convex client representing the "convex" database.
// Stores work card custom accent colors in local storage (low-efficient backend).

export const convex = {
	/**
	 * Retrieves the current mapping of work titles to customized colors.
	 * Equivalent to a Convex Query.
	 */
	getWorkColors(): Record<string, string> {
		if (typeof window === 'undefined') return {};
		try {
			const stored = localStorage.getItem('convex:work-colors');
			return stored ? JSON.parse(stored) : {};
		} catch (e) {
			console.error('Failed to read from convex mock store:', e);
			return {};
		}
	},

	/**
	 * Sets the custom accent color for a specific work title.
	 * Equivalent to a Convex Mutation.
	 */
	setWorkColor(title: string, color: string): void {
		if (typeof window === 'undefined') return;
		try {
			const current = this.getWorkColors();
			if (color) {
				current[title] = color;
			} else {
				delete current[title];
			}
			localStorage.setItem('convex:work-colors', JSON.stringify(current));
			// Dispatch a custom event to notify components reactively
			window.dispatchEvent(new CustomEvent('convex:update', { detail: current }));
		} catch (e) {
			console.error('Failed to update convex mock store:', e);
		}
	}
};
