import { setup, assign } from 'xstate';

export type Font = 'inter' | 'crimson' | 'jetbrains' | 'fira' | 'space';

function getStoredFont(): Font {
	if (typeof document === 'undefined') return 'inter';
	const saved = localStorage.getItem('preferred-font') as Font | null;
	if (saved && ['inter', 'crimson', 'jetbrains', 'fira', 'space'].includes(saved)) {
		return saved;
	}
	return 'inter';
}

function applyFont(font: Font) {
	if (typeof document === 'undefined') return;
	document.documentElement.setAttribute('data-font', font);
	localStorage.setItem('preferred-font', font);
}

export const fontMachine = setup({
	types: {
		context: {} as { font: Font },
		events: {} as { type: 'SET_FONT'; font: Font } | { type: 'CYCLE' }
	}
}).createMachine({
	id: 'font',
	context: { font: getStoredFont() },
	entry: ({ context }) => applyFont(context.font),
	on: {
		SET_FONT: {
			actions: [
				assign({ font: ({ event }) => event.font }),
				({ context }) => applyFont(context.font)
			]
		},
		CYCLE: {
			actions: [
				assign({
					font: ({ context }) => {
						const fonts: Font[] = ['inter', 'crimson', 'jetbrains', 'fira', 'space'];
						const idx = fonts.indexOf(context.font);
						return fonts[(idx + 1) % fonts.length];
					}
				}),
				({ context }) => applyFont(context.font)
			]
		}
	}
});
