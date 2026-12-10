import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const SHOP_EMAIL = "admin@orchidsconsulting.com";

const RequestInput = z.object({
  customer_name: z.string().trim().min(1).max(120),
  email: z.string().trim().min(3).max(160).regex(/^\S+@\S+\.\S+$/),
  phone: z.string().trim().min(7).max(40),
  model: z.string().trim().min(1).max(60),
  model_year: z.string().trim().max(10).default(""),
  mileage: z.string().trim().max(20).default(""),
  vin: z.string().trim().max(20).default(""),
  service: z.string().trim().min(1).max(80),
  preferred_date: z.string().trim().max(20).default(""),
  preferred_time: z.string().trim().max(40).default(""),
  loaner_requested: z.boolean().default(false),
  notes: z.string().trim().max(2000).default(""),
});

function formatDay(iso) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso || "")) return iso || "Not selected";
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export const submitServiceRequest = createServerFn({ method: "POST" })
  .validator(RequestInput)
  .handler(async ({ data, context }) => {
    const base44 = context.getBase44();

    const record = await base44.entities.ServiceRequest.create({ ...data, status: "new" });

    const variables = {
      name: data.customer_name,
      phone: data.phone,
      email: data.email,
      model: data.model,
      year: data.model_year || "Not provided",
      mileage: data.mileage || "Not provided",
      vin: data.vin || "Not provided",
      service: data.service,
      date: formatDay(data.preferred_date),
      time: data.preferred_time || "Not selected",
      loaner: data.loaner_requested ? "Yes" : "No",
      notes: data.notes || "None",
    };

    const send = (to, template_name) =>
      base44.asServiceRole.integrations.Core.SendEmail({
        to,
        template_name,
        variables,
        category: "transactional",
      });

    const results = await Promise.allSettled([
      send(SHOP_EMAIL, "ServiceRequestAlert"),
      send(data.email, "ServiceRequestConfirmation"),
    ]);

    return {
      id: record.id,
      shopNotified: results[0].status === "fulfilled" && results[0].value?.success !== false,
      customerNotified: results[1].status === "fulfilled" && results[1].value?.success !== false,
    };
  });