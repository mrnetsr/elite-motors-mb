import { z } from "zod";

const DEFAULT_FROM_EMAIL = "service@mail.elitemotorsmb.com";
const DEFAULT_SHOP_EMAILS = [
  "admin@orchidsconsulting.com",
  "elitemotorsmb@dslextreme.com",
  "shaneobst@yahoo.com",
];

const HTML_ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => HTML_ESCAPES[char]);
}

function singleLine(value) {
  return String(value ?? "").replace(/[\r\n\t]+/g, " ").trim();
}

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 10;
const recentRequests = new Map();

export function isRateLimited(key) {
  const now = Date.now();
  const hits = (recentRequests.get(key) || []).filter(
    (time) => now - time < RATE_LIMIT_WINDOW_MS
  );
  hits.push(now);
  if (recentRequests.size > 5000) recentRequests.clear();
  recentRequests.set(key, hits);
  return hits.length > RATE_LIMIT_MAX;
}

export const requestSchema = z.object({
  customer_name: z.string().trim().min(1).max(120),
  email: z.string().trim().min(3).max(160).regex(/^\S+@\S+\.\S+$/),
  phone: z.string().trim().min(7).max(40),
  model: z.string().trim().min(1).max(60),
  model_year: z.string().trim().max(10).default(""),
  mileage: z.string().trim().max(40).default(""),
  vin: z.string().trim().max(40).default(""),
  service: z.string().trim().min(1).max(400),
  preferred_date: z.string().trim().max(20).default(""),
  preferred_time: z.string().trim().max(40).default(""),
  loaner_requested: z.boolean().default(false),
  notes: z.string().trim().max(2000).default(""),
});

export function formatDay(iso) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso || "")) return iso || "Not selected";
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

async function sendResendEmail({ apiKey, from, to, subject, html, replyTo }) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to,
      subject,
      html,
      ...(replyTo ? { reply_to: replyTo } : {}),
    }),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    console.error(`Resend error (${res.status}) sending to ${Array.isArray(to) ? to.join(", ") : to}:`, errText);
    return { success: false, error: errText };
  }

  return { success: true };
}

export async function createServiceRequest(env, data) {
  const apiKey = env?.RESEND_API_KEY || globalThis.process?.env?.RESEND_API_KEY;
  const fromEmail =
    env?.FROM_EMAIL || globalThis.process?.env?.FROM_EMAIL || DEFAULT_FROM_EMAIL;
  const shopEmailSetting = env?.TO_EMAIL || globalThis.process?.env?.TO_EMAIL || "";
  const extraShopEmails = shopEmailSetting
    .split(",")
    .map((address) => address.trim())
    .filter(Boolean);
  const shopEmails = [...new Set([...DEFAULT_SHOP_EMAILS, ...extraShopEmails])];

  if (!apiKey) {
    console.error("Missing RESEND_API_KEY environment variable.");
    throw new Error("Email service is not configured.");
  }

  const customerName = escapeHtml(data.customer_name);
  const customerPhone = escapeHtml(data.phone);
  const customerEmail = escapeHtml(data.email);
  const modelText = escapeHtml(data.model);
  const formattedDate = escapeHtml(formatDay(data.preferred_date));
  const yearText = escapeHtml(data.model_year || "Not provided");
  const mileageText = escapeHtml(data.mileage || "Not provided");
  const vinText = escapeHtml(data.vin || "Not provided");
  const serviceText = escapeHtml(data.service);
  const timeText = escapeHtml(data.preferred_time || "Not selected");
  const loanerText = data.loaner_requested ? "Yes" : "No";
  const notesText = escapeHtml(data.notes || "None");

  const shopHtml = `
    <h2>New Service Request — Elite Motors Inc.</h2>
    <p><strong>Customer:</strong> ${customerName}</p>
    <p><strong>Phone:</strong> ${customerPhone}</p>
    <p><strong>Email:</strong> ${customerEmail}</p>
    <hr />
    <p><strong>Vehicle:</strong> ${yearText} ${modelText}</p>
    <p><strong>Mileage:</strong> ${mileageText}</p>
    <p><strong>VIN:</strong> ${vinText}</p>
    <p><strong>Service Requested:</strong> ${serviceText}</p>
    <p><strong>Preferred Date:</strong> ${formattedDate}</p>
    <p><strong>Preferred Window:</strong> ${timeText}</p>
    <p><strong>Loaner Requested:</strong> ${loanerText}</p>
    <p><strong>Notes:</strong> ${notesText}</p>
  `;

  const result = await sendResendEmail({
    apiKey,
    from: fromEmail,
    to: shopEmails,
    subject: `New Service Request: ${singleLine(data.model).slice(0, 60)} — ${singleLine(
      data.service
    ).slice(0, 80)}`,
    html: shopHtml,
    replyTo: singleLine(data.email),
  });

  return {
    id: crypto.randomUUID(),
    shopNotified: result.success === true,
  };
}