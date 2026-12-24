import { Link } from "@tanstack/react-router";
import { ArrowRight, MapPin } from "lucide-react";

export default function CtaBand({
  eyebrow = "Book with the specialists",
  title = "Two ways in: book the appointment, or come see the shop.",
  body = "Tell us the car and the service and a service writer comes back with a written estimate, usually the same business day. Prefer to talk it through? Stop by the bays in Mission Viejo.",
  showVisit = true,
}) {
  return (
    <section className="border-b border-border bg-foreground py-14 lg:py-20">
      <div className="elite-container flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-[52ch]">
          <span className="eyebrow text-background/60">{eyebrow}</span>
          <h2 className="mt-4 font-heading text-[clamp(1.7rem,2.9vw,2.5rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-background">
            {title}
          </h2>
          <span className="title-rule" aria-hidden="true" />
          <p className="mt-4 text-sm leading-relaxed text-background/70">{body}</p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <Link
            to="/"
            hash="start-request"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-primary-foreground/30 bg-primary px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Book Appointment
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          {showVisit ? (
            <Link
              to="/visit"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-background/45 px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-background transition-colors hover:border-background hover:bg-background/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background"
            >
              <MapPin className="h-4 w-4" aria-hidden="true" />
              Visit Us
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  );
}