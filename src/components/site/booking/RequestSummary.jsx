import { CalendarDays, Car, Phone, Wrench } from "lucide-react";

const ROWS = [
  { key: "model", label: "Vehicle", icon: Car },
  { key: "service", label: "Service", icon: Wrench },
  { key: "dropoff", label: "Drop-off", icon: CalendarDays },
];

export default function RequestSummary({ form }) {
  const values = {
    model: form.model,
    service: form.service,
    dropoff: [form.date, form.time].filter(Boolean).join(" · "),
  };

  return (
    <div className="flex h-full flex-col justify-between gap-8 bg-white/[0.02] p-6 lg:p-8">
      <div>
        <span className="eyebrow">Your request</span>
        <dl className="mt-5 space-y-4">
          {ROWS.map(({ key, label, icon: Icon }) => (
            <div key={key} className="flex gap-3">
              <Icon className="mt-0.5 h-4 w-4 flex-none text-primary" aria-hidden="true" />
              <div className="min-w-0">
                <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/40">
                  {label}
                </dt>
                <dd className="mt-1 break-words text-[13px] text-white/85">
                  {values[key] || <span className="text-white/35">Not selected yet</span>}
                </dd>
              </div>
            </div>
          ))}
          {form.loaner && (
            <div className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-[11.5px] text-white/70">
              Loaner car requested
            </div>
          )}
        </dl>
      </div>

      <div className="border-t border-white/10 pt-5">
        <p className="text-[12px] leading-relaxed text-muted-foreground">
          Prefer to talk it through? Call the shop directly and you will reach the people doing
          the work.
        </p>
        <a
          href="tel:+19497687058"
          className="mt-3 inline-flex items-center gap-2 font-mono text-[13px] tracking-wide text-white transition-colors hover:text-primary"
        >
          <Phone className="h-3.5 w-3.5" aria-hidden="true" />
          (949) 768-7058
        </a>
      </div>
    </div>
  );
}