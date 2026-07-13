// ============================================================
//  GENERATIVE BRAND SYSTEM — the single source of truth
// ============================================================
//  Edit the SEEDS below. Nothing else is hand-authored.
//  Change a number here → it propagates to the UnoCSS theme,
//  the :root CSS variables, and the TypeScript types.
//
//  No clamp() math is written by hand. A fluid type step is just
//  a [minPx, maxPx] pair — e.g. ['2xl']: [28, 40] means
//  "28px on a small phone, 40px on a wide desktop" — and the
//  clamp() is generated for you. Spacing is whole multiples of
//  one base unit. That is the whole system; everything reads as
//  plain intent, not CSS arithmetic.
// ============================================================

// ──────────────────────────────────────────────────────────
//  1. SEEDS — the only knobs. Plain language. Edit here.
// ──────────────────────────────────────────────────────────

export const seed = {
	/** Fluid type interpolates across this viewport window (px). */
	viewport: { min: 320, max: 1440 },

	/** Base for the spacing scale. Every space token is a multiple of this. */
	spaceUnitRem: 1, // 1rem = 16px

	/**
	 * Type scale — each step is [minPx, maxPx].
	 * min = smallest phone (viewport.min), max = wide desktop (viewport.max).
	 * The clamp() is generated; you never write vw math.
	 */
	fontSizePx: {
		'3xs': [9, 10],
		'2xs': [10, 12],
		xs: [12, 14],
		sm: [14, 16],
		base: [16, 18],
		lg: [18, 22],
		xl: [22, 30],
		'2xl': [28, 40],
		'3xl': [36, 56],
		'4xl': [48, 80],
		display: [56, 128],
		hero: [64, 160],
	},

	/** Spacing scale — multiples of spaceUnitRem. Plain ratios, no math. */
	spaceScale: {
		'3xs': 0.0625, // 1px
		'2xs': 0.125, //  2px
		xs: 0.25, //      4px
		sm: 0.5, //       8px
		md: 1, //        16px (base)
		lg: 1.5, //      24px
		xl: 2, //        32px
		'2xl': 3, //     48px
		'3xl': 4, //     64px
		'4xl': 6, //     96px
		'5xl': 8, //    128px
		'6xl': 12, //   192px
	},

	/** Line-height — unitless. Tight for display, open for prose. */
	lineHeight: {
		tight: 1.05,
		snug: 1.2,
		normal: 1.55,
		relaxed: 1.7,
	},

	/** Letter-spacing (tracking) in em. Negative tightens large display type. */
	tracking: {
		tighter: -0.04,
		tight: -0.025,
		normal: -0.011,
		wide: 0.025,
		wider: 0.08,
		widest: 0.15,
	},

	/** Font weights. */
	weight: {
		light: 300,
		normal: 400,
		medium: 500,
		semibold: 600,
		bold: 700,
	},

	/** Type families. */
	font: {
		sans: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
		mono: "'JetBrains Mono', ui-monospace, 'SF Mono', 'Cascadia Code', monospace",
		serif: "'Crimson Pro', Georgia, 'Times New Roman', serif",
		display: "'Space Grotesk', system-ui, -apple-system, sans-serif",
	},

	/**
	 * Colors — OKLCh, perceptually uniform.
	 * Neutrals share hue 285; the accent owns hue 264.
	 * (A future pass can derive these ramps from a single brand hue;
	 *  for now each stop is explicit so values stay verifiable.)
	 */
	color: {
		// 60% — background / neutral
		bg: 'oklch(0.985 0.002 80)',
		'bg-alt': 'oklch(0.970 0.002 80)',
		surface: 'oklch(1.000 0 0)',
		'surface-raised': 'oklch(1.000 0 0)',
		// 30% — text / secondary
		text: 'oklch(0.145 0.005 285)',
		'text-secondary': 'oklch(0.365 0.005 285)',
		'text-muted': 'oklch(0.485 0.005 285)',
		'text-subtle': 'oklch(0.670 0.005 285)',
		// 10% — accent / signal
		accent: 'oklch(0.546 0.245 264)',
		'accent-hover': 'oklch(0.488 0.243 264)',
		'accent-subtle': 'oklch(0.932 0.042 264)',
		success: 'oklch(0.560 0.140 160)',
		warning: 'oklch(0.780 0.160 80)',
		danger: 'oklch(0.560 0.200 25)',
		// categories
		design: 'oklch(0.580 0.180 350)',
		technology: 'oklch(0.540 0.200 260)',
		art: 'oklch(0.720 0.160 85)',
		film: 'oklch(0.540 0.160 300)',
		// borders
		border: 'oklch(0.910 0.002 80)',
		'border-strong': 'oklch(0.670 0.005 285)',
		'border-subtle': 'oklch(0.970 0.002 80)',
	},
} as const;

// ──────────────────────────────────────────────────────────
//  2. DERIVATION — pure functions. Do not hand-edit output.
// ──────────────────────────────────────────────────────────

const PX_PER_REM = 16;
const px = (n: number) => n / PX_PER_REM;
const round = (n: number) => Math.round(n * 10000) / 10000;

/**
 * Generate a fluid clamp() from a min/max pixel pair.
 * Linear interpolation between viewport.min and viewport.max,
 * clamped flat outside that window. Endpoints are exact.
 */
export function fluid(minPx: number, maxPx: number, vp = seed.viewport): string {
	if (minPx === maxPx) return `${round(px(minPx))}rem`;
	const slope = (maxPx - minPx) / (vp.max - vp.min); // px per px of viewport
	const vw = round(slope * 100); // vw coefficient
	const interceptRem = round(px(minPx - slope * vp.min)); // px → rem at vw=0
	return `clamp(${round(px(minPx))}rem, ${interceptRem}rem + ${vw}vw, ${round(px(maxPx))}rem)`;
}

const mapValues = <T, R>(obj: Record<string, T>, fn: (v: T, k: string) => R): Record<string, R> =>
	Object.fromEntries(Object.entries(obj).map(([k, v]) => [k, fn(v, k)]));

// ── Derived token tables ──────────────────────────────────

export const fontSize = mapValues(seed.fontSizePx, ([min, max]) => fluid(min, max));
export const spacing = mapValues(seed.spaceScale, (mult) => `${round(seed.spaceUnitRem * mult)}rem`);
export const lineHeight = mapValues(seed.lineHeight, (v) => `${v}`);
export const tracking = mapValues(seed.tracking, (em) => `${em}em`);
export const fontWeight = mapValues(seed.weight, (v) => `${v}`);
export const color = { ...seed.color };
export const fontFamily = { ...seed.font };

// ──────────────────────────────────────────────────────────
//  3. EMITTERS — feed the consumers (Uno theme + :root vars).
// ──────────────────────────────────────────────────────────

/** UnoCSS `theme` block, derived from the seeds. */
export const unoTheme = {
	colors: color,
	fontFamily: mapValues(fontFamily, (v) => v.split(',').map((s) => s.trim())),
	fontSize,
	spacing,
};

/** Flat `--name: value` map for the :root preflight. */
export function cssVars(): Record<string, string> {
	const vars: Record<string, string> = {};
	for (const [k, v] of Object.entries(spacing)) vars[`--space-${k}`] = v;
	for (const [k, v] of Object.entries(fontSize)) vars[`--font-size-${k}`] = v;
	for (const [k, v] of Object.entries(lineHeight)) vars[`--line-height-${k}`] = v;
	for (const [k, v] of Object.entries(tracking)) vars[`--letter-spacing-${k}`] = v;
	for (const [k, v] of Object.entries(fontWeight)) vars[`--font-weight-${k}`] = v;
	for (const [k, v] of Object.entries(color)) vars[`--color-${k}`] = v;
	vars['--space-unit'] = `${seed.spaceUnitRem}rem`;
	vars['--font-sans'] = fontFamily.sans;
	vars['--font-mono'] = fontFamily.mono;
	return vars;
}

/** Render the :root block as a CSS string (for the Uno preflight). */
export function rootCss(): string {
	const body = Object.entries(cssVars())
		.map(([k, v]) => `  ${k}: ${v};`)
		.join('\n');
	return `:root {\n${body}\n}`;
}
