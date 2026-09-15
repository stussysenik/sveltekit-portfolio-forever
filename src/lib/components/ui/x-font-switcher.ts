import { LitElement, html, css } from 'lit';
import { createActor } from 'xstate';
import { fontMachine, type Font } from '../../machines/font';

export class XFontSwitcher extends LitElement {
	static properties = {
		isOpen: { type: Boolean, state: true },
		current: { type: String, state: true }
	};

	static styles = css`
		:host {
			display: inline-block;
			position: relative;
		}
		.switcher-btn {
			background: transparent; border: none; cursor: pointer;
			font-family: var(--font-mono, monospace); font-size: var(--font-size-2xs, 0.65rem);
			font-weight: 500; color: var(--color-text-subtle, #666); padding: 0 2px;
			transition: color 100ms linear;
		}
		.switcher-btn:hover { color: var(--color-text, #000); }
		.overlay {
			position: fixed; inset: 0; z-index: 10;
		}
		.switcher-drop {
			position: absolute; bottom: calc(100% + 4px); right: 0;
			background: var(--color-bg, #fff); border: 1px solid var(--border-color, #eaeaea);
			border-radius: var(--radius-sm, 4px); padding: var(--space-2xs, 4px);
			box-shadow: var(--shadow-md, 0 4px 6px -1px rgba(0, 0, 0, 0.1)); z-index: 110; min-width: 124px;
			display: flex; flex-direction: column; gap: 1px;
		}
		.switcher-item {
			display: flex; align-items: baseline; justify-content: space-between; gap: var(--space-sm, 8px);
			width: 100%; text-align: left; background: transparent; border: none;
			padding: var(--space-xs, 8px) var(--space-sm, 8px); border-radius: var(--radius-xs, 2px);
			font-size: var(--font-size-2xs, 0.65rem);
			color: var(--color-text-muted, #444); cursor: pointer;
			transition:
				color var(--duration-fast, 150ms) var(--easing, ease),
				background-color var(--duration-fast, 150ms) var(--easing, ease);
		}
		.switcher-item:hover { background: var(--color-bg-alt, #f9f9f9); }
		.switcher-item.active { color: var(--color-text, #000); font-weight: 600; }
		.face-inter { font-family: 'Inter', sans-serif; }
		.face-mono { font-family: var(--font-mono, monospace); }
		.face-areal { font-family: 'Areal', sans-serif; }
		.face-crimson { font-family: 'Crimson Pro', Georgia, serif; }
		.switcher-tag {
			font-family: var(--font-mono, monospace); font-size: var(--font-size-3xs, 0.5rem);
			letter-spacing: var(--letter-spacing-wide, 0.05em); color: var(--color-text-subtle, #666);
			text-transform: uppercase;
		}
	`;

	// Declared, not initialized as class fields: native class fields overwrite the
	// accessors Lit generates from `static properties` and block every update.
	declare isOpen: boolean;
	declare current: Font;
	private actor: any;

	constructor() {
		super();
		this.isOpen = false;
		this.current = 'jetbrains';
	}

	connectedCallback() {
		super.connectedCallback();
		this.actor = createActor(fontMachine);
		this.actor.subscribe((state: any) => {
			this.current = state.context.font;
		});
		this.actor.start();
	}

	disconnectedCallback() {
		super.disconnectedCallback();
		if (this.actor) this.actor.stop();
	}

	toggleMenu() {
		this.isOpen = !this.isOpen;
	}

	closeMenu() {
		this.isOpen = false;
	}

	setFont(f: Font) {
		if (this.actor) this.actor.send({ type: 'SET_FONT', font: f });
		this.closeMenu();
	}

	render() {
		return html`
			<div class="relative inline-flex">
				<button
					@click=${this.toggleMenu}
					class="switcher-btn"
					aria-label="Switch font"
				>
					Aa
				</button>
				${this.isOpen ? html`
					<div class="overlay" role="presentation" @click=${this.closeMenu}></div>
					<div class="switcher-drop">
						<button
							@click=${() => this.setFont('areal')}
							class="switcher-item face-areal ${this.current === 'areal' ? 'active' : ''}"
						>
							<span>Areal</span>
							<span class="switcher-tag">Sans</span>
						</button>
						<button
							@click=${() => this.setFont('inter')}
							class="switcher-item face-inter ${this.current === 'inter' ? 'active' : ''}"
						>
							<span>Inter</span>
							<span class="switcher-tag">Sans</span>
						</button>
						<button
							@click=${() => this.setFont('jetbrains')}
							class="switcher-item face-mono ${this.current === 'jetbrains' ? 'active' : ''}"
						>
							<span>Mono</span>
							<span class="switcher-tag">Code</span>
						</button>
						<button
							@click=${() => this.setFont('crimson')}
							class="switcher-item face-crimson ${this.current === 'crimson' ? 'active' : ''}"
						>
							<span>Crimson</span>
							<span class="switcher-tag">Serif</span>
						</button>
					</div>
				` : ''}
			</div>
		`;
	}
}

if (typeof customElements !== 'undefined' && !customElements.get('x-font-switcher')) {
	customElements.define('x-font-switcher', XFontSwitcher);
}
