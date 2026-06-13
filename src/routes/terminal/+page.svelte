<script lang="ts">
	/**
	 * /terminal — a small unix shell over the site's content.
	 *
	 * The filesystem arrives prebuilt from +page.server.ts (real works, real
	 * blog feed), so this component is pure interaction: parse a line, walk
	 * the tree, print spans. Two deliberate design choices worth learning from:
	 *
	 * 1. NO {@html}. Output is structured as spans `{ text, cls }` rendered
	 *    through normal Svelte text interpolation — user input (echo, bad
	 *    paths) can never inject markup. Color comes from the class, not
	 *    from trusting strings.
	 * 2. Paths are arrays, not strings. `resolve()` normalizes `.` `..` and
	 *    absolute/relative input once; every command then works on the same
	 *    canonical form — the classic way real shells avoid path bugs.
	 */
	import { goto } from '$app/navigation';
	import type { PageData } from './$types';
	import type { VfsDir, VfsNode } from './+page.server';

	let { data }: { data: PageData } = $props();
	const root = data.fs as VfsDir;

	type Span = { text: string; cls?: string };
	type Line = { kind: 'input'; text: string; cwd: string } | { kind: 'output'; spans: Span[] };

	let history = $state<Line[]>([
		{ kind: 'output', spans: [{ text: 'stussysenik.com — portfolio terminal', cls: 'dir' }] },
		{
			kind: 'output',
			spans: [{ text: 'The whole site, browsable as a filesystem. Start with `cat README.txt` or `help`.' }],
		},
		{ kind: 'output', spans: [{ text: '' }] },
	]);
	let cwd = $state<string[]>([]);
	let currentInput = $state('');
	let historyIndex = $state(-1);
	let commandHistory = $state<string[]>([]);
	let inputEl: HTMLInputElement | undefined = $state();
	let scrollEl: HTMLDivElement | undefined = $state();

	const promptText = () => `~${cwd.length ? '/' + cwd.join('/') : ''}`;

	// ── path machinery ────────────────────────────────────────────────────

	function resolve(input: string): string[] {
		const out = input.startsWith('/') ? [] : [...cwd];
		for (const part of input.split('/')) {
			if (part === '' || part === '.' || part === '~') continue;
			if (part === '..') out.pop();
			else out.push(part);
		}
		return out;
	}

	function nodeAt(path: string[]): VfsNode | null {
		let node: VfsNode = root;
		for (const part of path) {
			if (node.type !== 'dir') return null;
			const next: VfsNode | undefined = node.children[part];
			if (!next) return null;
			node = next;
		}
		return node;
	}

	// ── output helpers ────────────────────────────────────────────────────

	const text = (s: string, cls?: string): Span[] => [{ text: s, cls }];
	const err = (s: string): Span[][] => [text(s, 'error')];

	function listEntries(node: VfsDir, all: boolean): [string, VfsNode][] {
		return Object.entries(node.children)
			.filter(([name]) => all || !name.startsWith('.'))
			.sort(([a], [b]) => a.localeCompare(b));
	}

	// ── commands ──────────────────────────────────────────────────────────

	const MAN: Record<string, string> = {
		help: 'help — list every command',
		man: 'man <cmd> — one-line manual for a command',
		ls: 'ls [-a] [path] — list directory contents; -a includes dotfiles',
		cd: 'cd [path] — change directory (`cd` alone returns home, `cd ..` goes up)',
		pwd: 'pwd — print the current directory',
		cat: 'cat <file> [...] — print file contents',
		tree: 'tree [path] — the directory as a tree, like the real `tree`',
		open: 'open <file|/route> — navigate to the page behind a file, or any site route',
		echo: 'echo [text] — print text back',
		date: 'date — current date and time',
		whoami: 'whoami — who you are here',
		history: 'history — commands you have run this session',
		clear: 'clear — wipe the screen (Ctrl+L works too)',
	};

	const commands: Record<string, (args: string[]) => Span[][]> = {
		help: () => [
			text('Explore:    ls · cd · pwd · cat · tree · open', 'help'),
			text('Utility:    echo · date · whoami · history · clear · man <cmd>', 'help'),
			text('Keys:       Tab completes · ↑/↓ history · Ctrl+L clears', 'muted'),
		],

		man: (args) => {
			if (!args[0]) return [text('Usage: man <cmd>', 'muted')];
			const entry = MAN[args[0]];
			return entry ? [text(entry)] : err(`man: no entry for ${args[0]}`);
		},

		pwd: () => [text('/' + cwd.join('/'))],

		ls: (args) => {
			const all = args.includes('-a');
			const target = args.find((a) => !a.startsWith('-'));
			const path = target ? resolve(target) : cwd;
			const node = nodeAt(path);
			if (!node) return err(`ls: ${target}: No such file or directory`);
			if (node.type === 'file') return [text(target ?? '')];
			const entries = listEntries(node, all);
			if (!entries.length) return [text('(empty)', 'muted')];
			return [
				entries.map(([name, child]) => ({
					text: child.type === 'dir' ? `${name}/  ` : `${name}  `,
					cls: child.type === 'dir' ? 'dir' : 'file',
				})),
			];
		},

		cd: (args) => {
			const path = args[0] ? resolve(args[0]) : [];
			const node = nodeAt(path);
			if (!node) return err(`cd: ${args[0]}: No such file or directory`);
			if (node.type !== 'dir') return err(`cd: ${args[0]}: Not a directory`);
			cwd = path;
			return [];
		},

		cat: (args) => {
			if (!args.length) return [text('Usage: cat <file>', 'muted')];
			return args.flatMap((arg) => {
				const node = nodeAt(resolve(arg));
				if (!node) return err(`cat: ${arg}: No such file or directory`);
				if (node.type === 'dir') return err(`cat: ${arg}: Is a directory`);
				return node.content.split('\n').map((line) => text(line));
			});
		},

		tree: (args) => {
			const path = args[0] ? resolve(args[0]) : cwd;
			const node = nodeAt(path);
			if (!node) return err(`tree: ${args[0]}: No such file or directory`);
			if (node.type === 'file') return [text(args[0] ?? '')];
			const lines: Span[][] = [text('/' + path.join('/'), 'dir')];
			const walk = (d: VfsDir, prefix: string) => {
				const entries = listEntries(d, false);
				entries.forEach(([name, child], i) => {
					const last = i === entries.length - 1;
					lines.push([
						{ text: prefix + (last ? '└── ' : '├── '), cls: 'muted' },
						{ text: child.type === 'dir' ? name + '/' : name, cls: child.type === 'dir' ? 'dir' : 'file' },
					]);
					if (child.type === 'dir') walk(child, prefix + (last ? '    ' : '│   '));
				});
			};
			walk(node, '');
			return lines;
		},

		open: (args) => {
			if (!args[0]) return [text('Usage: open <file|/route>', 'muted')];
			const node = nodeAt(resolve(args[0]));
			const href = node?.type === 'file' ? node.href : args[0].startsWith('/') ? args[0] : undefined;
			if (!href) return err(`open: ${args[0]}: nothing to open`);
			if (href.startsWith('/')) {
				goto(href);
				return [text(`→ ${href}`, 'dir')];
			}
			window.open(href, '_blank', 'noopener');
			return [text(`→ ${href} (new tab)`, 'dir')];
		},

		echo: (args) => [text(args.join(' '))],
		date: () => [text(new Date().toLocaleString(), 'date')],
		whoami: () => [
			[{ text: 'guest', cls: 'user' }, { text: '  (the resident is in about.txt)', cls: 'muted' }],
		],
		history: () => commandHistory.map((c, i) => text(`  ${String(i + 1).padStart(3)}  ${c}`)),
		clear: () => {
			history = [];
			return [];
		},
	};

	// ── input handling ────────────────────────────────────────────────────

	function run(raw: string) {
		history = [...history, { kind: 'input', text: raw, cwd: promptText() }];
		commandHistory = [...commandHistory, raw];
		historyIndex = commandHistory.length;

		const [cmd, ...args] = raw.split(/\s+/);
		const handler = commands[cmd];
		const lines = handler
			? handler(args)
			: err(`command not found: ${cmd} — try \`help\``);
		if (lines.length) history = [...history, ...lines.map((spans) => ({ kind: 'output' as const, spans }))];
	}

	/** Tab: complete command names for the first word, paths after it. */
	function complete() {
		const parts = currentInput.split(/\s+/);
		const last = parts[parts.length - 1] ?? '';
		let candidates: string[];

		if (parts.length === 1) {
			candidates = Object.keys(commands).filter((c) => c.startsWith(last));
		} else {
			const slash = last.lastIndexOf('/');
			const dirPart = slash >= 0 ? last.slice(0, slash + 1) : '';
			const namePart = slash >= 0 ? last.slice(slash + 1) : last;
			const node = nodeAt(resolve(dirPart || '.'));
			if (!node || node.type !== 'dir') return;
			candidates = listEntries(node, namePart.startsWith('.'))
				.filter(([name]) => name.startsWith(namePart))
				.map(([name, child]) => dirPart + name + (child.type === 'dir' ? '/' : ''));
		}

		if (candidates.length === 1) {
			parts[parts.length - 1] = candidates[0] + (parts.length === 1 ? ' ' : '');
			currentInput = parts.join(' ');
		} else if (candidates.length > 1) {
			history = [...history, { kind: 'output', spans: candidates.map((c) => ({ text: c + '  ' })) }];
		}
	}

	function handleKeydown(e: KeyboardEvent) {
		if (e.key === 'Enter') {
			const cmd = currentInput.trim();
			if (cmd) run(cmd);
			currentInput = '';
		} else if (e.key === 'Tab') {
			e.preventDefault();
			complete();
		} else if (e.key === 'l' && e.ctrlKey) {
			e.preventDefault();
			history = [];
		} else if (e.key === 'ArrowUp') {
			e.preventDefault();
			if (historyIndex > 0) {
				historyIndex--;
				currentInput = commandHistory[historyIndex];
			}
		} else if (e.key === 'ArrowDown') {
			e.preventDefault();
			if (historyIndex < commandHistory.length - 1) {
				historyIndex++;
				currentInput = commandHistory[historyIndex];
			} else {
				historyIndex = commandHistory.length;
				currentInput = '';
			}
		}
	}

	function focusTerminal() {
		// Don't steal focus from a text selection — let people copy output.
		if (!window.getSelection()?.toString()) inputEl?.focus();
	}

	$effect(() => {
		inputEl?.focus();
	});

	// Keep the latest line in view as output grows.
	$effect(() => {
		history.length;
		scrollEl?.scrollTo({ top: scrollEl.scrollHeight });
	});
</script>

<svelte:head>
	<title>Terminal — Stüssy Senik</title>
	<meta name="description" content="Explore stussysenik.com from the command line" />
	<meta name="theme-color" content="#1a1b26" />
</svelte:head>

<!-- svelte-ignore a11y_click_events_have_key_events -->
<!-- svelte-ignore a11y_no_static_element_interactions -->
<div
	bind:this={scrollEl}
	class="min-h-[80vh] max-h-[85vh] overflow-y-auto p-md font-mono text-sm leading-relaxed cursor-text"
	onclick={focusTerminal}
>
	<div>
		{#each history as line}
			{#if line.kind === 'input'}
				<div class="flex gap-1 mb-1 whitespace-pre-wrap break-all input-line">
					<span class="prompt select-none">➜ {line.cwd}</span>
					<span>{line.text}</span>
				</div>
			{:else}
				<div class="mb-1 whitespace-pre-wrap break-all">
					{#each line.spans as span}<span class={span.cls}>{span.text}</span>{/each}
				</div>
			{/if}
		{/each}
	</div>
	<div class="flex gap-1 items-center">
		<span class="prompt select-none">➜ {promptText()}</span>
		<input
			bind:this={inputEl}
			bind:value={currentInput}
			onkeydown={handleKeydown}
			type="text"
			class="flex-1 bg-transparent border-none text-inherit font-inherit p-0 outline-none"
			style="caret-color:#7aa2f7"
			spellcheck="false"
			autocomplete="off"
			autocapitalize="off"
			aria-label="terminal input"
		/>
	</div>
</div>

<style>
	.prompt { color: #7aa2f7; font-weight: 700; }
	.help { color: #bb9af7; }
	.file { color: #9aa5ce; }
	.dir { color: #7aa2f7; font-weight: bold; }
	.user { color: #e0af68; }
	.date { color: #2ac3de; }
	.error { color: #f7768e; }
	.muted { color: #565f89; }
</style>
