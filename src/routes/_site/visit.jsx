import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Clock, MapPin, Phone } from "lucide-react";
import {
  ADDRESS_LINES,
  DIRECTIONS,
  HOURS,
  MAP_EMBED,
  PHONE_DISPLAY,
  PHONE_HREF,
} from "@/components/site/shopInfo";
import CtaBand from "@/components/site/CtaBand";

export const Route = createFileRoute("/_site/visit")({
  head: () => ({
    meta: [
      { title: "Visit the Shop — Elite Motors Inc., Mission Viejo" },
      {
        name: "description",
        content:
          "Elite Motors Inc. is at 23725 Via Fabricante #F, Mission Viejo, CA 92691. Open Monday to Friday from 7:30 AM. Directions, hours and direct phone line.",
      },
    ],
  }),
  component: VisitPage,
});

function VisitPage() {
  return (
    <>
      <section className="border-b border-border py-16 lg:py-24">
        <div className="elite-container">
          <span className="eyebrow">Visit the shop</span>
          <h1 className="mt-4 max-w-[24ch] font-heading text-[clamp(1.95rem,3.4vw,3rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-foreground">
            Mission Viejo, serving all of South Orange County.
          </h1>
          <span className="title-rule" aria-hidden="true" />
          <p className="mt-4 max-w-[58ch] text-sm leading-relaxed text-muted-foreground">
            Tucked off Via Fabricante, a few minutes from the 5 freeway. Drop-offs start at 7:30
            AM, and loaner availability is confirmed when we call to schedule your service.
          </p>

          <div className="mt-10 grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
            <div className="space-y-3">
              <div className="rounded-xl border border-border bg-card p-5">
                <div className="flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                    Address
                  </span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-foreground">
                  {ADDRESS_LINES.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </p>
              </div>

              <div className="rounded-xl border border-border bg-card p-5">
                <div className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                    Direct line
                  </span>
                </div>
                <a
                  href={PHONE_HREF}
                  className="mt-2.5 block font-mono text-lg tracking-wide text-foreground transition-colors hover:text-primary"
                >
                  {PHONE_DISPLAY}
                </a>
              </div>

              <div className="rounded-xl border border-border bg-card p-5">
                <div className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 text-primary" aria-hidden="true" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                    Hours
                  </span>
                </div>
                <dl className="mt-2.5 space-y-1">
                  {HOURS.map((row) => (
                    <div key={row.day} className="flex gap-4 text-[13px]">
                      <dt className="w-[132px] text-muted-foreground">{row.day}</dt>
                      <dd
                        className={
                          row.time === "Closed" ? "text-muted-foreground/60" : "text-foreground"
                        }
                      >
                        {row.time}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <a
                href={DIRECTIONS}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/30 bg-primary px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                Get Directions
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="relative min-h-[320px] overflow-hidden rounded-2xl border border-border bg-secondary lg:min-h-[440px]">
              <iframe
                title="Map to Elite Motors Inc., 23725 Via Fabricante #F, Mission Viejo, CA"
                src={MAP_EMBED}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full"
                style={{ border: 0 }}
              />
            </div>
          </div>

          <p className="mt-8 text-[13px] text-muted-foreground">
            Prefer to plan ahead?{" "}
            <Link
              to="/"
              hash="start-request"
              className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
            >
              Book your appointment online
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </p>
        </div>
      </section>

      <CtaBand
        showVisit={false}
        eyebrow="Drop-off made simple"
        title="Send the details tonight, drive in this week."
        body="Most appointments are confirmed within one business day. Tell us the model, the service and your preferred drop-off window, and we will take it from there."
      />
    </>
  );
}