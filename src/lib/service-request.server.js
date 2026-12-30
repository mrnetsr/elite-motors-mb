import { z } from "zod";

const DEFAULT_FROM_EMAIL = "service@mail.elitemotorsmb.com";
const DEFAULT_SHOP_EMAILS = [
  "admin@orchidsconsulting.com",
  "elitemotorsmb@dslextreme.com",
  "shaneobst@yahoo.com",
];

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

  const formattedDate = formatDay(data.preferred_date);
  const yearText = data.model_year || "Not provided";
  const mileageText = data.mileage || "Not provided";
  const vinText = data.vin || "Not provided";
  const timeText = data.preferred_time || "Not selected";
  const loanerText = data.loaner_requested ? "Yes" : "No";
  const notesText = data.notes || "None";

  const shopHtml = `
    <h2>New Service Request — Elite Motors Inc.</h2>
    <p><strong>Customer:</strong> ${data.customer_name}</p>
    <p><strong>Phone:</strong> ${data.phone}</p>
    <p><strong>Email:</strong> ${data.email}</p>
    <hr />
    <p><strong>Vehicle:</strong> ${yearText} ${data.model}</p>
    <p><strong>Mileage:</strong> ${mileageText}</p>
    <p><strong>VIN:</strong> ${vinText}</p>
    <p><strong>Service Requested:</strong> ${data.service}</p>
    <p><strong>Preferred Date:</strong> ${formattedDate}</p>
    <p><strong>Preferred Window:</strong> ${timeText}</p>
    <p><strong>Loaner Requested:</strong> ${loanerText}</p>
    <p><strong>Notes:</strong> ${notesText}</p>
  `;

  const customerHtml = `
    <h2>We received your service request</h2>
    <p>Hi ${data.customer_name},</p>
    <p>Thank you for reaching out to Elite Motors Inc. Our team has received your request and will follow up to confirm your appointment.</p>
    <hr />
    <p><strong>Vehicle:</strong> ${yearText} ${data.model}</p>
    <p><strong>Service:</strong> ${data.service}</p>
    <p><strong>Preferred Date:</strong> ${formattedDate}</p>
    <p><strong>Preferred Window:</strong> ${timeText}</p>
    <p><strong>Loaner Requested:</strong> ${loanerText}</p>
    <p><strong>Notes:</strong> ${notesText}</p>
    <p>If you need to talk it through right away, call us at (949) 768-7058.</p>
  `;

  const results = await Promise.allSettled([
    sendResendEmail({
      apiKey,
      from: fromEmail,
      to: shopEmails,
      subject: `New Service Request: ${data.model} — ${data.service}`,
      html: shopHtml,
      replyTo: data.email,
    }),
    sendResendEmail({
      apiKey,
      from: fromEmail,
      to: data.email,
      subject: "Elite Motors Inc. — Service Request Received",
      html: customerHtml,
    }),
  ]);

  return {
    id: crypto.randomUUID(),
    shopNotified: results[0].status === "fulfilled" && results[0].value?.success === true,
    customerNotified: results[1].status === "fulfilled" && results[1].value?.success === true,
  };
}