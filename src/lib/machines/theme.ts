import { setup, assign } from 'xstate';

export type Theme = 'minimal' | 'terminal' | 'accessible';

function getStoredTheme(): Theme {
	if (typeof document === 'undefined') return 'minimal';
	const saved = localStorage.getItem('theme') as Theme | null;
	if (saved && ['minimal', 'terminal', 'accessible'].includes(saved)) {
		return saved;
	}
	return 'minimal';
}

function applyTheme(theme: Theme) {
	if (typeof document === 'undefined') return;
	document.documentElement.setAttribute('data-theme', theme);
	localStorage.setItem('theme', theme);
}

export const themeMachine = setup({
	types: {
		context: {} as { theme: Theme },
		events: {} as { type: 'SET_THEME'; theme: Theme } | { type: 'CYCLE' }
	}
}).createMachine({
	id: 'theme',
	context: { theme: getStoredTheme() },
	entry: ({ context }) => applyTheme(context.theme),
	on: {
		SET_THEME: {
			actions: [
				assign({ theme: ({ event }) => event.theme }),
				({ context }) => applyTheme(context.theme)
			]
		},
		CYCLE: {
			actions: [
				assign({
					theme: ({ context }) => {
						const themes: Theme[] = ['minimal', 'terminal', 'accessible'];
						const idx = themes.indexOf(context.theme);
						return themes[(idx + 1) % themes.length];
					}
				}),
				({ context }) => applyTheme(context.theme)
			]
		}
	}
});
