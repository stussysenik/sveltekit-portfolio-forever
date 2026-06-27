import { LitElement, html, css } from 'lit';

export class XBadge extends LitElement {
	static properties = {
		color: { type: String }
	};

	static styles = css`
		:host {
			display: inline-flex;
			align-items: center;
			justify-content: center;
			padding: 0.125rem 0.375rem;
			font-family: var(--font-mono, monospace);
			font-size: var(--font-size-2xs, 0.65rem);
			text-transform: lowercase;
			border-radius: var(--radius-sm, 4px);
			border: 1px solid var(--border-color-subtle, #eaeaea);
			color: var(--color-text-subtle, #666);
			background: var(--color-surface, #fff);
			white-space: nowrap;
			transition: all var(--duration-fast, 150ms) var(--easing, ease);
		}

		:host([color='accent']) {
			color: var(--color-accent, #000);
			border-color: var(--color-accent, #000);
			background: transparent;
		}
	`;

	color = 'subtle';

	render() {
		return html`<slot></slot>`;
	}
}

if (typeof customElements !== 'undefined' && !customElements.get('x-badge')) {
	customElements.define('x-badge', XBadge);
}
