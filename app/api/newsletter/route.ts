import { NextResponse } from "next/server";

/**
 * Footer newsletter signups.
 * Forwards each address as JSON to NEWSLETTER_WEBHOOK_URL (a mailing list provider,
 * Zapier, Make, Slack…), falling back to CONTACT_WEBHOOK_URL so signups are never lost.
 * With neither set, production returns 503 and the form says it could not sign you up.
 */
export async function POST(req: Request) {
  let body: Record<string, unknown>;

  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  // Honeypot filled: pretend it worked.
  if (typeof body.company === "string" && body.company.trim()) {
    return NextResponse.json({ ok: true });
  }

  const email =
    typeof body.email === "string" ? body.email.trim().slice(0, 320) : "";

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { error: "Enter a valid email address" },
      { status: 400 },
    );
  }

  const webhook =
    process.env.NEWSLETTER_WEBHOOK_URL || process.env.CONTACT_WEBHOOK_URL;

  if (!webhook) {
    if (process.env.NODE_ENV !== "production") {
      // eslint-disable-next-line no-console
      console.info("[newsletter] No webhook set. Signup:", email);

      return NextResponse.json({ ok: true });
    }

    return NextResponse.json(
      { error: "Newsletter is not configured" },
      { status: 503 },
    );
  }

  const res = await fetch(webhook, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      type: "newsletter",
      email,
      text: `Newsletter signup: ${email}`,
    }),
  });

  if (!res.ok) {
    return NextResponse.json(
      { error: "Could not sign you up" },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
