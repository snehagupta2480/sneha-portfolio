import { parseContact } from "@/lib/contact";

const MAX_BYTES = 20_000;

export async function POST(request: Request) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO;
  if (!key || !to) {
    return Response.json({ error: "The contact form is not set up." }, { status: 503 });
  }

  let body: Record<string, unknown>;
  try {
    const text = await request.text();
    if (text.length > MAX_BYTES) {
      return Response.json({ error: "That message is too long." }, { status: 413 });
    }
    const json: unknown = JSON.parse(text);
    if (typeof json !== "object" || json === null) throw new Error("Not an object");
    body = json as Record<string, unknown>;
  } catch {
    return Response.json({ error: "The request was not valid JSON." }, { status: 400 });
  }

  // People never see this field. Bots fill it in, so accept and drop the message.
  if (body.website) return Response.json({ ok: true });

  const result = parseContact(body);
  if (!result.ok) return Response.json({ errors: result.errors }, { status: 422 });

  const { name, email, message } = result.data;
  try {
    const sent = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: "Portfolio <onboarding@resend.dev>",
        to,
        reply_to: email,
        subject: `Portfolio message from ${name}`,
        text: `${message}\n\nFrom: ${name} <${email}>`,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!sent.ok) throw new Error(`Resend returned ${sent.status}`);
  } catch (error) {
    console.error("Contact email failed:", error);
    return Response.json({ error: "Your message was not sent." }, { status: 502 });
  }
  return Response.json({ ok: true });
}
