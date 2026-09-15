/**
 * Works data — the projects shown on /works.
 *
 * /works is a master/detail "case-study browser": a grid of live tiles (master)
 * that morphs into a detail view showing the live, interactive site on the left
 * and the authored layer on the right, with the real URL always visible as the
 * way out. Every entry follows the same skeleton so a reviewer's eyes learn the
 * layout on card #1:
 *
 *   grid card  → title · one-liner · stack chips · category
 *   detail     → statement (why) · research (thinking) · materials · impact
 *
 * ORDER IS THE ARGUMENT: technical/systems work leads (answer engine, physics
 * sims, LLM tools), art/music closes. A reviewer who stops after three tiles saw
 * a systems builder; one who reaches the end saw range as a bonus ending.
 *
 * Authoring: this file is the single source of truth — edit the prose here, no CMS.
 *
 * NOTE: statements/research/materials below are drafts in your voice — refine
 * freely. `oneLiner` and `impact` are EMPTY SLOTS: the UI renders a visible
 * placeholder until you author them. Nobody writes those lines but you.
 */

export type WorkEmbed =
	/** Loads live and interactive inside the detail pane (must allow framing). */
	| 'iframe'
	/** Can't be framed (auth wall / X-Frame-Options: DENY) — shows a launch panel instead. */
	| 'launch';

export interface WorkMedia {
	type: 'image' | 'video';
	/** Absolute public path, e.g. "/works/byoa/grid.png". */
	src: string;
	caption?: string;
	/** Poster frame for videos. */
	poster?: string;
}

export interface Work {
	slug: string;
	title: string;
	url: string;
	category?: string;
	/** How the user gets to use the app in the detail pane. */
	embed: WorkEmbed;
	/** Extra <iframe allow> permissions (e.g. camera for AR filters). */
	allow?: string;
	/** SLOT (user-authored): one line — what it is + why, ~90 chars. Unfilled → UI shows placeholder. */
	oneLiner?: string;
	/** Artist's statement — the "why" in your voice. */
	statement: string;
	/** Research notes / the thinking behind it. */
	research?: string;
	/** What it's built from — stack, tools, materials. Card shows the first few. */
	materials?: string[];
	/** SLOT (user-authored): one concrete line of outcome. Unfilled → UI shows placeholder. */
	impact?: string;
	/** Photos / videos, served locally. */
	media?: WorkMedia[];
	/** Overrides the grid tile's logical embed width (px); rare, see WorksGrid. */
	viewport?: number;
	/** Keeps the entry authored here but pulls it from /works entirely. */
	hidden?: boolean;
}

export const works: Work[] = [
	// FYOA: archived — link isn't working right now
	// {
	// 	slug: 'fyoa',
	// 	title: 'FYOA: Find your own answer',
	// 	category: 'personal software',
	// 	url: 'https://guest.perplexica.stussysenik.com',
	// 	embed: 'iframe',
	// 	statement:
	// 		'A self-hosted answer engine: ask a question, get a sourced, synthesized answer instead of ten blue links. "Find your own answer" reframes search as a dialogue you own end to end — from the index to the model — rather than something rented from an ad-driven engine.',
	// 	research:
	// 		'Built on Perplexica / SearXNG. Explores privacy-respecting, self-hosted retrieval-augmented search: keeping the retrieval layer and the model under your own roof so the answer — and the data behind it — stays yours.',
	// 	materials: ['RAG', 'SearXNG', 'Perplexica', 'Self-hosted LLM'],
	// 	media: [],
	// },
	{
		slug: 'sp1200',
		title: 'SP-1200 web sampler',
		category: 'music',
		url: 'https://stussysenik-sp1200.vercel.app',
		embed: 'iframe',
		statement:
			'Faithful web recreation of the E-mu SP-1200 — 12-bit, 26.04kHz, 8-voice sampler/sequencer. A legendary drum machine from 1987, recreated in the browser with all its gritty, lo-fi character intact.',
		research:
			'Exploring the constraints that defined a classic: how 12-bit sampling at 26.04kHz became not a limitation but a sound — the warm, crunchy character that producers still chase decades later.',
		materials: ['Web Audio API', 'SvelteKit', 'TypeScript', 'Vercel'],
		media: [],
	},
	{
		slug: 'byoa',
		title: 'build your own algorithm',
		category: 'personal software',
		// /guest drops visitors into a read-only, media-rich demo and sends CSP
		// frame-ancestors allowing this portfolio to embed it live.
		url: 'https://curate-your-own-network.stussysenik.com/guest',
		embed: 'iframe',
		statement:
			'A personal curation engine where saving is the algorithm. Instead of an opaque feed deciding what you see, you build the signal by hand — every save, tag, and space is an act of authorship over your own attention. This is the read-only guest view; the live app captures from anywhere and remembers visually.',
		research:
			'Explores curation-as-authorship and the shift from recommendation feeds to self-directed discovery — a "second brain" in the lineage of mymind and tools-for-thought. The premise: the most personal algorithm is the one you train yourself, one deliberate save at a time.',
		materials: ['Next.js', 'TypeScript', 'Supabase (Postgres + Storage)', 'Tailwind CSS', 'Browser extension'],
		media: [],
		hidden: true, // temporarily pulled from /works
	},
	{
		slug: 'ph213',
		title: 'PH-213 physics viz',
		// Root = the Waves tab: animated superposition curves (the most dynamic of
		// the three sims — it moves in the tile).
		url: 'https://ph213.vercel.app',
		category: 'science',
		embed: 'iframe',
		statement:
			'Interactive visualizations for an electricity, current, and magnetism course — waves, fields, and circuits you can grab and tune. Built to make invisible physics legible by touch.',
		research:
			'Learning through manipulation: turning textbook equations into live, parameter-driven simulations that build intuition faster than static diagrams.',
		materials: ['React', 'Canvas', 'Vercel'],
	},
	{
		slug: 'untangle-your-problem',
		title: 'Untangle your problem',
		url: 'https://reflex-untangle-your-problem.onrender.com/',
		category: 'tool',
		embed: 'iframe',
		statement:
			'Dump your tangled stream of consciousness; get back a calm, ordered menu of next actions. It turns decision-paralysis into a single first step you can actually take.',
		research:
			'Externalizing cognition — using an LLM to convert anxious, unstructured "brain dumps" into a small, executable plan, lowering the activation energy to start.',
		materials: ['LLM', 'Reflex (Python)', 'Render'],
	},
	{
		slug: 'checklisting',
		title: 'checklisting..',
		url: 'https://infinite-checklist.vercel.app',
		category: 'tool',
		embed: 'iframe',
		statement:
			'An endless checklist with one gesture — double-tap anywhere to add. Stripped to the single act of capturing a thought before it escapes.',
		research:
			'Minimal-friction capture: how removing every step except the one that matters changes whether a tool actually gets used.',
		materials: ['React', 'localStorage', 'Vercel'],
	},
	{
		slug: 'clean-typewriter',
		title: 'clean typewriter',
		url: 'https://clean-writer.vercel.app',
		category: 'tool',
		embed: 'iframe',
		statement:
			"A writing surface with no backspace and no undo — every keystroke is final. By removing the escape hatch, drafting becomes momentum instead of endless self-editing: you write forward now, and revise later, the way the old machines forced you to.",
		research:
			'A study in friction-as-feature and the tyranny of the blank page — how removing a single affordance (delete) can reshape behaviour and quiet the inner critic.',
		materials: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel'],
	},
	{
		slug: 'ipod-emulator',
		title: 'iPod emulator',
		url: 'https://ipod-music.vercel.app/3d',
		category: 'tool',
		embed: 'iframe',
		statement:
			'A fully themeable iPod you can re-skin, re-shape, and export as an image. It treats a dead object of consumer nostalgia as a canvas — part interface museum, part toy, part design tool.',
		research:
			'Explores skeuomorphism and interface nostalgia: why the click-wheel still feels good, and what we gave up when software stopped having texture.',
		materials: ['React', 'Canvas / SVG', 'Vercel'],
	},
	{
		slug: 'ar-dance-game-filter',
		title: 'AR dance filter',
		url: 'https://bboy-filter.vercel.app',
		category: 'AR/XR',
		embed: 'iframe',
		allow: 'camera; microphone',
		statement:
			'A webcam AR filter that turns your body into the controller for a b-boy dance game. Movement becomes input; the screen rewards you for getting loose — no app, no headset, just the browser and you.',
		research:
			'Real-time pose estimation in the browser — exploring embodied, camera-as-controller play and how low the barrier to AR can go on the open web.',
		materials: ['MediaPipe', 'TensorFlow.js', 'WebGL / Three.js', 'Vercel'],
		hidden: true, // temporarily pulled from /works
	},
	{
		slug: 'spinning-wheel-filter',
		title: 'spinning wheel filter',
		url: 'https://spinning-wheel-filter.vercel.app',
		category: 'AR/XR',
		embed: 'iframe',
		allow: 'camera; microphone',
		statement:
			'A face-tracking AR lottery — a wheel of fortune spun by your expressions. A small, silly ritual that makes randomness feel personal.',
		research:
			'Face-mesh tracking and playful chance: turning the webcam into a stage for micro-moments of delight.',
		materials: ['MediaPipe Face Mesh', 'Canvas', 'Vercel'],
		hidden: true, // temporarily pulled from /works
	},
	{
		slug: 'creative-block',
		title: 'creative block flashcard',
		url: 'https://creative-block.vercel.app',
		category: 'art',
		embed: 'iframe',
		statement:
			"A single deadpan flashcard for when you're stuck: “9/10 humans recommend taking a 💩.” Permission to step away, delivered with a straight face.",
		research:
			'Humour as a creative-unblocking tool — the incubation effect, where stepping away (and laughing) does more than grinding.',
		materials: ['React', 'Vercel'],
	},
	{
		slug: 'dvd-corner-classic',
		title: 'DVD corner classic',
		url: 'https://dvd-video-animation.vercel.app',
		category: 'art',
		embed: 'iframe',
		statement:
			'The bouncing DVD logo, faithfully recreated — and the collective hope that it lands perfectly in the corner. An ode to ambient, accidental suspense.',
		research:
			'A study in nostalgia and emergent anticipation: how a screensaver became a shared cultural waiting game.',
		materials: ['Canvas', 'Vercel'],
	},
	{
		slug: 'wavelength-radio',
		title: '@WAVELENGTH RADIO',
		url: 'https://wavelength-radio.vercel.app',
		category: 'music DJ',
		embed: 'iframe',
		allow: 'autoplay',
		statement:
			'An online radio station and visual mixtape — a tracklist, a fortune-cookie ticker, and a map, broadcasting a mood. A love letter to college radio and the lost art of the curated set.',
		research:
			'Curated listening as authorship: building atmosphere and identity through sequence, in the lineage of college and pirate radio (radio.cooper.edu).',
		materials: ['React', 'Web Audio API', 'Vercel'],
	},
];

/** The works actually rendered on /works — `hidden` entries stay authored above. */
export const visibleWorks = works.filter((w) => !w.hidden);
