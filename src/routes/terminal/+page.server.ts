/**
 * Virtual filesystem for /terminal — built once at prerender time.
 *
 * WHY a server load: the terminal should let visitors explore *real* site
 * content (works, the merged blog feed, profile), not a hardcoded fake `ls`.
 * The blog feed half lives in a `.server.ts` module (Sanity fetch), so the
 * assembly happens here at build time and the page receives a plain,
 * serializable tree. With `prerender = true` (site-wide), none of this runs
 * at request time — the whole filesystem ships as static page data.
 *
 * SHAPE: a classic recursive node tree, the same structure a real fs walk
 * would give you. Files carry their rendered text content; `href` marks
 * files that map to a navigable page so the shell's `open` command works.
 */
import { works } from '$lib/data/works';
import { profile, socialLinks } from '$lib/data/content';
import { nowLine } from '$lib/data/now';
import { mergedFeed } from '$lib/posts/feed.server';

export interface VfsFile {
	type: 'file';
	content: string;
	/** Route or URL this file represents — target of the `open` command. */
	href?: string;
}

export interface VfsDir {
	type: 'dir';
	children: Record<string, VfsNode>;
}

export type VfsNode = VfsFile | VfsDir;

const dir = (children: Record<string, VfsNode>): VfsDir => ({ type: 'dir', children });
const file = (content: string, href?: string): VfsFile => ({ type: 'file', content, href });

/** The public site map the terminal exposes — one line per route. */
const SITE_ROUTES: [route: string, blurb: string][] = [
	['/', 'home — index of everything'],
	['/works', 'case-study browser: live, interactive projects'],
	['/blog', 'writing — hybrid markdown + CMS feed'],
	['/now', "what I'm focused on right now"],
	['/cv', 'curriculum vitae'],
	['/books', 'library — books + films, visual cover grids'],
	['/likes', 'are.na-powered likes feed'],
	['/gallery', 'visual work'],
	['/photography', 'photographs'],
	['/labs', 'experiments'],
	['/talks', 'talks'],
	['/process', 'how I work'],
	['/terminal', 'you are here'],
];

export async function load() {
	const posts = await mergedFeed();

	const aboutTxt = [
		profile.name.toUpperCase(),
		profile.taglines.map((t) => t.text).join(' · '),
		`${profile.location} — edition ${profile.edition}`,
		'',
		profile.shortBio,
		'',
		profile.longBio,
	].join('\n');

	const contactTxt = [
		'Reach me here:',
		'',
		...socialLinks.map((l) => `  ${l.label.padEnd(12)}${l.url}`),
	].join('\n');

	// Same single line the home page and /now render — synced via $lib/data/now.
	const nowTxt = [nowLine, '', 'Full page: open now.txt — or visit /now'].join('\n');

	const sitemapTxt = [
		'stussysenik.com — site map',
		'',
		...SITE_ROUTES.map(([route, blurb]) => `  ${route.padEnd(14)}${blurb}`),
		'',
		'Tip: `open /works` navigates there from this shell.',
	].join('\n');

	const readmeTxt = [
		'PORTFOLIO TERMINAL',
		'',
		'Everything on stussysenik.com, browsable as a filesystem.',
		'',
		'  ls            look around (try `ls -a`)',
		'  cd works      enter a directory',
		'  cat byoa.txt  read a file',
		'  tree          see the whole map at once',
		'  open <file>   jump to the real page behind a file',
		'  help          all commands · `man <cmd>` for details',
	].join('\n');

	const worksDir = dir(
		Object.fromEntries([
			[
				'README.txt',
				file(
					'One .txt per project. `cat` a file for the statement and stack;\n`open` it to launch the live app.',
					'/works'
				),
			],
			...works.map((w) => [
				`${w.slug}.txt`,
				file(
					[
						w.title.toUpperCase(),
						w.category ? `category: ${w.category}` : null,
						`live:     ${w.url}`,
						'',
						w.statement,
						w.research ? `\n— research —\n${w.research}` : null,
						w.materials?.length ? `\nbuilt with: ${w.materials.join(', ')}` : null,
					]
						.filter((line): line is string => line !== null)
						.join('\n'),
					w.url
				),
			]),
		])
	);

	const blogDir = dir(
		Object.fromEntries([
			[
				'README.txt',
				file(
					'One .md per post — newest first in `ls`. `cat` for the excerpt,\n`open` to read the full post.',
					'/blog'
				),
			],
			...posts.map((p) => [
				`${p.slug}.md`,
				file(
					[
						p.title,
						`${p.publishedAt.slice(0, 10)} · ${p.readTime} min read${p.tags?.length ? ` · ${p.tags.join(', ')}` : ''}`,
						'',
						p.excerpt ?? '(no excerpt)',
						'',
						`Full post: open blog/${p.slug}.md`,
					].join('\n'),
					`/blog/${p.slug}`
				),
			]),
		])
	);

	const root = dir({
		'README.txt': file(readmeTxt),
		'about.txt': file(aboutTxt, '/'),
		'contact.txt': file(contactTxt),
		'now.txt': file(nowTxt, '/now'),
		'sitemap.txt': file(sitemapTxt),
		works: worksDir,
		blog: blogDir,
		// Hidden, like any good home directory — teaches `ls -a`.
		'.secrets': dir({
			'hint.txt': file(
				'You found the hidden directory. Two more easter eggs live at\n/os and /gifts — and the command palette opens with `/`.'
			),
		}),
	});

	return { fs: root };
}
