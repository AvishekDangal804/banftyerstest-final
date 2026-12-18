import { NextRequest, NextResponse } from "next/server";
import { EMAIL_RE, PHONE_RE, enquiryTypes, extraTyreCategories, limits, states } from "@/data/enquiry";
import { getProductBySlug, getRanges } from "@/lib/products";
import { site } from "@/data/site";

/**
 * Contact form endpoint.
 *
 * Enquiries are emailed to the BANFF inbox through Resend (https://resend.com).
 * Required environment variables (set them in Vercel → Project → Settings →
 * Environment Variables, and in .env.local for local testing):
 *
 *   RESEND_API_KEY       API key from Resend
 *   CONTACT_TO_EMAIL     inbox that receives enquiries (comma-separate for several)
 *   CONTACT_FROM_EMAIL   sender on a domain verified in Resend,
 *                        e.g. "BANFF Website <enquiries@banfftyres.com.au>"
 *
 * If any are missing, or the email service rejects the message, the visitor
 * is told the enquiry was NOT sent. A success message is only shown after the
 * email service has accepted the email.
 */

const RESEND_ENDPOINT = process.env.RESEND_API_URL || "https://api.resend.com/emails";

type Fields = {
  name: string;
  business: string;
  email: string;
  phone: string;
  state: string;
  enquiryType: string;
  tyreCategory: string;
  vehicle: string;
  product: string;
  message: string;
};

/* ---------- Spam protection: simple per-IP rate limit ----------
 * Best effort: on serverless hosting each instance keeps its own count, so
 * this slows down repeated submissions rather than blocking them outright.
 * The honeypot field below catches most automated spam. */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

/** Strip characters that could break an email header. */
function headerSafe(s: string): string {
  return s.replace(/[\r\n]+/g, " ").slice(0, 150);
}

function directContact(): string {
  return site.contact.email ? ` You can also email us at ${site.contact.email}.` : "";
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid submission. Please try again." }, { status: 400 });
  }

  // Honeypot filled → accept quietly so bots get no signal. Nothing is sent.
  if (text(body.company) !== "") {
    return NextResponse.json({ ok: true });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many enquiries from this connection. Please wait a few minutes and try again." },
      { status: 429 },
    );
  }

  const f: Fields = {
    name: text(body.name),
    business: text(body.business),
    email: text(body.email),
    phone: text(body.phone),
    state: text(body.state),
    enquiryType: text(body.enquiryType),
    tyreCategory: text(body.tyreCategory),
    vehicle: text(body.vehicle),
    product: text(body.product),
    message: text(body.message),
  };

  // ---------- Validation (mirrors the form) ----------
  const errors: Record<string, string> = {};
  const rangeOptions = getRanges("tyre").map((r) => ({ value: r.slug, label: r.name }));
  const categoryOptions = [...rangeOptions, ...extraTyreCategories];

  if (!f.name) errors.name = "Please enter your full name.";
  else if (f.name.length > limits.name) errors.name = "Name is too long.";
  if (f.business.length > limits.business) errors.business = "Business name is too long.";
  if (!f.email) errors.email = "Please enter your email address.";
  else if (f.email.length > limits.email || !EMAIL_RE.test(f.email)) errors.email = "Please enter a valid email address.";
  if (f.phone && !PHONE_RE.test(f.phone)) errors.phone = "Please enter a valid phone number.";
  if (f.state && !states.some((s) => s.value === f.state)) errors.state = "Please choose a state or territory.";
  if (!enquiryTypes.some((t) => t.value === f.enquiryType)) errors.enquiryType = "Please choose an enquiry type.";
  if (f.tyreCategory && !categoryOptions.some((c) => c.value === f.tyreCategory))
    errors.tyreCategory = "Please choose a tyre category.";
  if (f.vehicle.length > limits.vehicle) errors.vehicle = "Please shorten this field.";
  if (f.message.length < limits.messageMin) errors.message = "Please tell us a little more about your enquiry.";
  else if (f.message.length > limits.message) errors.message = "Message is too long.";
  if (body.privacy !== true && body.privacy !== "on" && body.privacy !== "true")
    errors.privacy = "Please agree to the privacy policy so we can reply.";

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ error: "Please check the highlighted fields.", fields: errors }, { status: 400 });
  }

  // ---------- Delivery ----------
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL?.split(",").map((s) => s.trim()).filter(Boolean) ?? [];
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || to.length === 0 || !from) {
    console.error(
      "[contact] Enquiry NOT sent: email delivery is not configured (RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL).",
    );
    return NextResponse.json(
      { error: `Sorry, our enquiry form is not accepting messages right now, so your enquiry was not sent.${directContact()}` },
      { status: 503 },
    );
  }

  const typeLabel = enquiryTypes.find((t) => t.value === f.enquiryType)!.label;
  const stateLabel = states.find((s) => s.value === f.state)?.label ?? "";
  const categoryLabel = categoryOptions.find((c) => c.value === f.tyreCategory)?.label ?? "";
  const productName = f.product ? (getProductBySlug(f.product)?.name ?? "") : "";

  const rows: [string, string][] = [
    ["Enquiry type", typeLabel],
    ["Name", f.name],
    ["Business", f.business],
    ["Email", f.email],
    ["Phone", f.phone],
    ["State / territory", stateLabel],
    ["Tyre category", categoryLabel],
    ["Product", productName],
    ["Vehicle / tyre size", f.vehicle],
  ];
  const filled = rows.filter(([, v]) => v);

  const textBody = [
    ...filled.map(([k, v]) => `${k}: ${v}`),
    "",
    "Message:",
    f.message,
    "",
    "Sent from the contact form on the BANFF Tyres website. Reply to this email to answer the sender.",
  ].join("\n");

  const htmlBody = `<div style="font-family:Arial,sans-serif;font-size:14px;color:#1b1d20">
<h2 style="margin:0 0 12px">New ${escapeHtml(typeLabel.toLowerCase())}</h2>
<table cellpadding="6" style="border-collapse:collapse">${filled
    .map(
      ([k, v]) =>
        `<tr><td style="color:#645f58;vertical-align:top;white-space:nowrap">${escapeHtml(k)}</td><td>${escapeHtml(v)}</td></tr>`,
    )
    .join("")}</table>
<p style="margin:16px 0 4px;color:#645f58">Message</p>
<p style="margin:0;white-space:pre-wrap">${escapeHtml(f.message)}</p>
<p style="margin:20px 0 0;color:#857f76;font-size:12px">Sent from the contact form on the BANFF Tyres website. Reply to this email to answer the sender.</p>
</div>`;

  const subject = headerSafe(`${typeLabel}: ${f.business || f.name}${productName ? ` (${productName})` : ""}`);

  try {
    const res = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to, reply_to: f.email, subject, text: textBody, html: htmlBody }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      console.error(`[contact] Enquiry NOT sent: email service returned ${res.status}. ${detail.slice(0, 300)}`);
      throw new Error("delivery failed");
    }
  } catch (err) {
    if (!(err instanceof Error && err.message === "delivery failed")) console.error("[contact] Enquiry NOT sent:", err);
    return NextResponse.json(
      { error: `Sorry, we couldn't send your enquiry just now. Please try again in a moment.${directContact()}` },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
