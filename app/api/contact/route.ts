import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactSchema } from "@/lib/contact-schema";
import { site } from "@/data/site";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Best-effort limit per server instance: 5 messages per IP in 10 minutes.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 600_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = contactSchema.safeParse(body);
  // "company" is the honeypot field.
  if (!parsed.success || body.company) return fail("Please check the form and try again.", 400);

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  if (limited(ip)) return fail("Too many messages. Please try again later.", 429);

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return fail("The contact form is not set up on this server.", 503);

  const { email, message } = parsed.data;
  const name = parsed.data.name.replace(/[\r\n]+/g, " ");

  try {
    const { error } = await new Resend(apiKey).emails.send({
      from: "Harshana Praveen Portfolio <contact@harshanapraveen.best>",
      to: site.email,
      replyTo: email,
      subject: `New portfolio message from ${name}`,
      text: `From: ${name} <${email}>\n\n${message}`,
      html: `<p><strong>${escapeHtml(name)}</strong> (${escapeHtml(email)}) sent you a message:</p><p>${escapeHtml(message).replace(/\n/g, "<br />")}</p>`,
    });
    if (error) return fail("Your message was not sent.", 502);
    return NextResponse.json({ success: true });
  } catch {
    return fail("Your message was not sent.", 500);
  }
}
