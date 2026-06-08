<script lang="ts">
	import { tick } from 'svelte';
	import { heading, text, label } from '$lib/styles/typography';

	type Status = 'idle' | 'submitting' | 'success' | 'error';

	// Same loose check the server uses — instant feedback, server re-validates.
	const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

	let open = $state(false);
	let status = $state<Status>('idle');
	let name = $state('');
	let email = $state('');
	let company = $state(''); // honeypot — must stay empty
	let formError = $state(''); // top-level submit error (network / server)
	let fieldErrors = $state<{ name?: string; email?: string }>({});

	let nameInput = $state<HTMLInputElement>();
	let successHeading = $state<HTMLParagraphElement>();

	async function reveal() {
		open = true;
		// Move focus into the form so keyboard users land where the action is.
		await tick();
		nameInput?.focus();
	}

	function validate(): boolean {
		const next: { name?: string; email?: string } = {};
		if (!name.trim()) next.name = 'Please enter your name.';
		if (!EMAIL_RE.test(email.trim())) next.email = 'Please enter a valid email address.';
		fieldErrors = next;
		return Object.keys(next).length === 0;
	}

	async function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		formError = '';

		if (!validate()) {
			// Send focus to the first field that needs fixing.
			await tick();
			const target = fieldErrors.name ? 'cv-name' : 'cv-email';
			document.getElementById(target)?.focus();
			return;
		}

		status = 'submitting';
		try {
			const res = await fetch('/api/cv-request', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ name: name.trim(), email: email.trim(), company })
			});
			const data = await res.json().catch(() => ({}));

			if (!res.ok) {
				if (data?.field === 'name' || data?.field === 'email') {
					fieldErrors = { [data.field]: data.error };
					status = 'idle';
					await tick();
					document.getElementById(`cv-${data.field}`)?.focus();
					return;
				}
				throw new Error(data?.error || 'Request failed.');
			}

			status = 'success';
			await tick();
			successHeading?.focus();
		} catch (err) {
			status = 'error';
			formError = err instanceof Error ? err.message : 'Something went wrong — please try again.';
		}
	}
</script>

<section class="request-cv" aria-labelledby="request-cv-heading">
	<div class="flex items-baseline gap-sm mb-lg pb-sm border-b border-color">
		<span class="text-accent text-sm">◆</span>
		<h2 id="request-cv-heading" class={heading({ level: 'section' })}>FULL CV + RÉSUMÉ</h2>
	</div>

	{#if status === 'success'}
		<!-- tabindex -1 so we can park focus here after submit; announced politely. -->
		<p
			bind:this={successHeading}
			tabindex="-1"
			class={`${text({ size: 'sm' })} max-w-prose request-cv__success`}
			aria-live="polite"
		>
			Thanks{name ? `, ${name.trim()}` : ''} — your request is in. I'll email the full CV +
			résumé to <strong>{email.trim()}</strong> shortly.
		</p>
	{:else if !open}
		<p class={`${text({ size: 'sm', color: 'muted' })} max-w-prose mb-lg`}>
			The page above is the short version. Want the complete CV and a downloadable résumé? Ask and
			I'll send it straight to your inbox.
		</p>
		<button type="button" class="request-cv__cta" onclick={reveal}>
			Request full CV + résumé →
		</button>
	{:else}
		<p class={`${text({ size: 'sm', color: 'muted' })} max-w-prose mb-lg`}>
			Drop your name and email — I'll personally send over the full CV and résumé.
		</p>
		<form class="request-cv__form" onsubmit={handleSubmit} novalidate>
			<!-- Honeypot: off-screen, hidden from assistive tech, skipped by keyboard. -->
			<div class="request-cv__hp" aria-hidden="true">
				<label for="cv-company">Company (leave blank)</label>
				<input
					id="cv-company"
					type="text"
					tabindex="-1"
					autocomplete="off"
					bind:value={company}
				/>
			</div>

			<div class="request-cv__field">
				<label for="cv-name" class={label({ size: 'xs', color: 'secondary', upper: true })}>Name</label>
				<input
					id="cv-name"
					type="text"
					bind:this={nameInput}
					bind:value={name}
					autocomplete="name"
					maxlength="100"
					disabled={status === 'submitting'}
					aria-invalid={fieldErrors.name ? 'true' : undefined}
					aria-describedby={fieldErrors.name ? 'cv-name-err' : undefined}
					oninput={() => (fieldErrors = { ...fieldErrors, name: undefined })}
				/>
				{#if fieldErrors.name}
					<span id="cv-name-err" class="request-cv__error" role="alert">{fieldErrors.name}</span>
				{/if}
			</div>

			<div class="request-cv__field">
				<label for="cv-email" class={label({ size: 'xs', color: 'secondary', upper: true })}>Email</label>
				<input
					id="cv-email"
					type="email"
					bind:value={email}
					autocomplete="email"
					inputmode="email"
					maxlength="200"
					disabled={status === 'submitting'}
					aria-invalid={fieldErrors.email ? 'true' : undefined}
					aria-describedby={fieldErrors.email ? 'cv-email-err' : undefined}
					oninput={() => (fieldErrors = { ...fieldErrors, email: undefined })}
				/>
				{#if fieldErrors.email}
					<span id="cv-email-err" class="request-cv__error" role="alert">{fieldErrors.email}</span>
				{/if}
			</div>

			<div class="request-cv__actions">
				<button
					type="submit"
					class="request-cv__cta"
					disabled={status === 'submitting'}
					aria-busy={status === 'submitting'}
				>
					{status === 'submitting' ? 'Sending…' : 'Send request'}
				</button>
			</div>

			<!-- Network/server errors land here; assertive so they interrupt. -->
			<p class="request-cv__error request-cv__error--form" role="alert" aria-live="assertive">
				{status === 'error' ? formError : ''}
			</p>
		</form>
	{/if}
</section>

<style>
	.request-cv__cta {
		display: inline-flex;
		align-items: center;
		gap: 0.4em;
		font-family: var(--font-mono, monospace);
		font-size: 0.8125rem;
		color: var(--color-accent);
		background: transparent;
		border: 1px solid var(--color-accent);
		border-radius: 4px;
		padding: 0.5rem 0.9rem;
		cursor: pointer;
		transition:
			background-color 150ms ease,
			color 150ms ease,
			border-color 150ms ease;
	}
	.request-cv__cta:hover:not(:disabled) {
		background: var(--color-accent);
		color: var(--color-bg, #fff);
	}
	.request-cv__cta:focus-visible {
		outline: 2px solid var(--color-accent);
		outline-offset: 2px;
	}
	.request-cv__cta:disabled {
		opacity: 0.6;
		cursor: progress;
	}

	.request-cv__form {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		max-width: 22rem;
		/* Calm reveal; suppressed for reduced-motion users below. */
		animation: request-cv-in 220ms cubic-bezier(0, 0, 0.2, 1);
	}

	.request-cv__field {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
	}

	.request-cv__field input {
		font-family: var(--font-mono, monospace);
		font-size: 0.875rem;
		color: var(--color-text);
		background: var(--color-surface, transparent);
		border: 1px solid var(--color-color, var(--color-border, currentColor));
		border-radius: 4px;
		padding: 0.5rem 0.65rem;
		transition:
			border-color 150ms ease,
			box-shadow 150ms ease;
	}
	.request-cv__field input:focus-visible {
		outline: none;
		border-color: var(--color-accent);
		box-shadow: 0 0 0 2px var(--color-accent-subtle, rgba(0, 0, 0, 0.08));
	}
	.request-cv__field input[aria-invalid='true'] {
		border-color: var(--color-danger, #d33);
	}

	.request-cv__error {
		font-family: var(--font-mono, monospace);
		font-size: 0.75rem;
		color: var(--color-danger, #d33);
	}
	.request-cv__error--form:empty {
		display: none;
	}

	.request-cv__success strong {
		color: var(--color-accent);
	}

	/* Visually hide the honeypot without display:none (some bots skip those). */
	.request-cv__hp {
		position: absolute;
		left: -9999px;
		width: 1px;
		height: 1px;
		overflow: hidden;
	}

	@keyframes request-cv-in {
		from {
			opacity: 0;
			transform: translateY(4px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.request-cv__form {
			animation: none;
		}
		.request-cv__cta,
		.request-cv__field input {
			transition: none;
		}
	}
</style>
