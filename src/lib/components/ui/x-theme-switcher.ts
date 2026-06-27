import { LitElement, html, css } from 'lit';
import { createActor } from 'xstate';
import { themeMachine } from '../../machines/theme';

export class XThemeSwitcher extends LitElement {
	static properties = {
		isDark: { type: Boolean, state: true }
	};

	static styles = css`
		button {
			display: inline-flex; align-items: center; justify-content: center;
			background: transparent; border: none; cursor: pointer;
			padding: 2px; line-height: 0;
			color: var(--color-text-subtle);
			transition: color 120ms linear;
		}
		button:hover { color: var(--color-text); }
		button.dark { color: var(--color-text-muted); }
		button.dark:hover { color: var(--color-text); }
	`;

	isDark = false;
	private actor: any;

	connectedCallback() {
		super.connectedCallback();
		this.actor = createActor(themeMachine);
		this.actor.subscribe((state: any) => {
			this.isDark = state.context.theme === 'terminal';
		});
		this.actor.start();
	}

	disconnectedCallback() {
		super.disconnectedCallback();
		if (this.actor) this.actor.stop();
	}

	toggle() {
		if (this.actor) this.actor.send({ type: 'CYCLE' });
	}

	render() {
		return html`
			<button
				@click=${this.toggle}
				class=${this.isDark ? 'dark' : ''}
				aria-label=${this.isDark ? 'Switch to light theme' : 'Switch to dark theme'}
				title=${this.isDark ? 'Light' : 'Dark'}
			>
				<svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true">
					<circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" stroke-width="1.6" />
					${this.isDark 
						? html`<circle cx="8" cy="8" r="3.4" fill="currentColor" />` 
						: ''}
				</svg>
			</button>
		`;
	}
}

if (typeof customElements !== 'undefined' && !customElements.get('x-theme-switcher')) {
	customElements.define('x-theme-switcher', XThemeSwitcher);
}
