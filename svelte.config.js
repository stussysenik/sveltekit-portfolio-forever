import { mdsvex } from 'mdsvex';
import adapter from '@sveltejs/adapter-static';
import rehypeKatex from 'rehype-katex';
import remarkMath from 'remark-math';

/** @type {import('mdsvex').MdsvexOptions} */
const mdsvexOptions = {
	extensions: ['.svx', '.md'],
	remarkPlugins: [[remarkMath, { singleDollar: true }]],
	rehypePlugins: [[rehypeKatex, { output: 'html' }]],
	highlight: {
		highlighter: async (code, lang) => {
			const { codeToHtml } = await import('shiki');
			const html = await codeToHtml(code, {
				lang: lang || 'text',
				theme: 'github-dark-dimmed'
			});
			return `{@html \`${html.replace(/`/g, '\\`')}\` }`;
		}
	}
};

/** @type {import('@sveltejs/kit').Config} */
const config = {
	compilerOptions: {
		runes: ({ filename }) => filename.split(/[/\\]/).includes('node_modules') ? undefined : true
	},
	kit: {
		adapter: adapter(),
		prerender: {
			handleHttpError: ({ path, referrer, message }) => {
				if (path.startsWith('/labs/') || path === '/feed.xml' || path === '/feed.json') {
					console.warn(`Ignoring missing route: ${path}`);
					return;
				}
				throw new Error(message);
			}
		}
	},
	preprocess: [mdsvex(mdsvexOptions)],
	extensions: ['.svelte', '.svx', '.md']
};

export default config;
