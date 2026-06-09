import { json, type RequestHandler } from '@sveltejs/kit';
import { env } from '$env/dynamic/private';

// This route is dynamic (serverless on Vercel). The rest of the site is
// prerendered via the root +layout.ts, so we must opt this endpoint out —
// otherwise the build would try to render a POST handler at build time.
export const prerender = false;

// Where the "someone wants your CV" ping lands. Reply-To is set to the
// requester, so hitting Reply in Gmail goes straight back to them.
const NOTIFY_TO = 'itsmxzou@gmail.com';

// Resend's sandbox sender. It can deliver to the Resend account owner's
// own verified address with zero domain setup — perfect for a notify-only
// flow. Swap to a verified-domain address later for branded mail.
const FROM = 'CV Requests <onboarding@resend.dev>';

// Deliberately loose: one @, one dot after it, no spaces. We are not trying
// to fully validate emails (impossible) — just to reject obvious garbage.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const MAX_NAME = 100;
const MAX_EMAIL = 200;

export const POST: RequestHandler = async ({ request }) => {
	let payload: unknown;
	try {
		payload = await request.json();
	} catch {
		return json({ error: 'Malformed request.' }, { status: 400 });
	}

	const body = (payload ?? {}) as Record<string, unknown>;
	// Collapse any whitespace (incl. newlines) so a crafted `name` can't inject
	// extra lines/content into the notification email's subject or body.
	const name = typeof body.name === 'string' ? body.name.trim().replace(/\s+/g, ' ') : '';
	const email = typeof body.email === 'string' ? body.email.trim() : '';
	// Honeypot: a hidden field real users never see. Bots autofill it.
	const company = typeof body.company === 'string' ? body.company.trim() : '';

	// Pretend success so the bot gets no signal, but send nothing.
	if (company) return json({ ok: true });

	if (!name || name.length > MAX_NAME) {
		return json({ error: 'Please enter your name.', field: 'name' }, { status: 422 });
	}
	if (!EMAIL_RE.test(email) || email.length > MAX_EMAIL) {
		return json({ error: 'Please enter a valid email address.', field: 'email' }, { status: 422 });
	}

	const apiKey = env.RESEND_API_KEY;
	if (!apiKey) {
		// Missing config is an operator error, not the visitor's fault.
		console.error('[cv-request] RESEND_API_KEY is not set');
		return json({ error: 'The request form is temporarily unavailable.' }, { status: 503 });
	}

	const res = await fetch('https://api.resend.com/emails', {
		method: 'POST',
		headers: {
			Authorization: `Bearer ${apiKey}`,
			'Content-Type': 'application/json'
		},
		body: JSON.stringify({
			from: FROM,
			to: [NOTIFY_TO],
			reply_to: email,
			subject: `CV request from ${name}`,
			text:
				`${name} (${email}) requested your full CV + résumé from stussysenik.com/cv.\n\n` +
				`Reply to this email to send it straight to them.`
		})
	});

	if (!res.ok) {
		const detail = await res.text().catch(() => '');
		console.error('[cv-request] Resend error', res.status, detail);
		return json({ error: 'Could not send right now — please try again in a moment.' }, { status: 502 });
	}

	return json({ ok: true });
};
