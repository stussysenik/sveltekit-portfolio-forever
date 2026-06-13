# sv

Everything you need to build a Svelte project, powered by [`sv`](https://github.com/sveltejs/cli).

## Creating a project

If you're seeing this, you've probably already done this step. Congrats!

```sh
# create a new project
npx sv create my-app
```

To recreate this project with the same configuration:

```sh
# recreate this project
npx sv@0.15.3 create --template minimal --types ts --add mdsvex sveltekit-adapter="adapter:static" --no-install /data/05-25-2026/sveltekit-portfolio-forever
```

## Developing

Once you've created a project and installed dependencies with `npm install` (or `pnpm install` or `yarn`), start a development server:

```sh
npm run dev

# or start the server and open the app in a new browser tab
npm run dev -- --open
```

## Building

To create a production version of your app:

```sh
npm run build
```

You can preview the production build with `npm run preview`.

> To deploy your app, you may need to install an [adapter](https://svelte.dev/docs/kit/adapters) for your target environment.

## AI pair programming with aider

This repo is configured for [aider](https://aider.chat) running Claude, via `.aider.conf.yml` (model `claude-sonnet-4-6`, diff edit format, auto-commits off, watch mode on).

### One-time setup

Install aider as a global [uv](https://docs.astral.sh/uv/) tool — don't use `uv init` (that scaffolds a Python project inside the repo):

```sh
uv tool install --force --python python3.12 aider-chat@latest
```

Aider calls the Anthropic API directly (it can't use a Claude Code subscription), so create a key at [console.anthropic.com](https://console.anthropic.com) and put it in a `.env` file at the repo root (gitignored; aider auto-loads it):

```sh
ANTHROPIC_API_KEY=sk-ant-...
```

### Usage

From the VS Code integrated terminal, run aider with whatever file you're working on, e.g. the /now page:

```sh
aider src/routes/now/+page.md
```

Then chat your edits. Watch mode is enabled, so in code files (`.svelte`, `.ts`) you can instead leave a comment ending in `AI!` — e.g. `// center this vertically AI!` — save, and aider acts on it while you stay in the editor. For markdown pages, use the chat.

Aider does not auto-commit (`auto-commits: false`): review its edits and commit yourself.
