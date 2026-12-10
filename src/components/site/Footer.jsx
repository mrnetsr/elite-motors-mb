import { ArrowUpRight, Clock, MapPin, Phone } from "lucide-react";

const MAP_EMBED =
  "https://maps.google.com/maps?q=23725%20Via%20Fabricante%20%23F%2C%20Mission%20Viejo%2C%20CA%2092691&t=&z=15&ie=UTF8&iwloc=&output=embed";

const DIRECTIONS =
  "https://www.google.com/maps/dir/?api=1&destination=23725+Via+Fabricante+%23F+Mission+Viejo+CA+92691";

const HOURS = [
  { day: "Monday – Thursday", time: "7:30 AM – 5:00 PM" },
  { day: "Friday", time: "7:30 AM – 4:00 PM" },
  { day: "Saturday", time: "Closed" },
  { day: "Sunday", time: "Closed" },
];

const LINKS = [
  { label: "Services", href: "#services" },
  { label: "Why Elite", href: "#why-elite" },
  { label: "Reviews", href: "#reviews" },
  { label: "Book Service", href: "#booking" },
];

export default function Footer() {
  return (
    <footer id="visit" className="scroll-mt-24 bg-foreground text-background">
      <div className="elite-container grid gap-10 py-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:py-24">
        <div>
          <span className="eyebrow text-background/60">Visit the shop</span>
          <h2 className="mt-4 max-w-[20ch] font-heading text-[clamp(1.85rem,3vw,2.6rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-background">
            Mission Viejo, serving all of South Orange County.
          </h2>

          <dl className="mt-9 space-y-6">
            <div className="flex gap-3.5">
              <MapPin className="mt-0.5 h-[18px] w-[18px] flex-none text-background" aria-hidden="true" />
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-background/45">
                  Address
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-background/85">
                  23725 Via Fabricante #F
                  <br />
                  Mission Viejo, CA 92691
                </dd>
              </div>
            </div>

            <div className="flex gap-3.5">
              <Phone className="mt-0.5 h-[18px] w-[18px] flex-none text-background" aria-hidden="true" />
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-background/45">
                  Direct line
                </dt>
                <dd className="mt-1.5">
                  <a
                    href="tel:+19497687058"
                    className="text-sm text-background/85 underline-offset-4 transition-colors hover:text-background hover:underline"
                  >
                    (949) 768-7058
                  </a>
                </dd>
              </div>
            </div>

            <div className="flex gap-3.5">
              <Clock className="mt-0.5 h-[18px] w-[18px] flex-none text-background" aria-hidden="true" />
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-background/45">
                  Hours
                </dt>
                <dd className="mt-1.5 space-y-1">
                  {HOURS.map((row) => (
                    <div key={row.day} className="flex gap-4 text-sm">
                      <span className="w-[128px] text-background/55">{row.day}</span>
                      <span
                        className={
                          row.time === "Closed" ? "text-background/40" : "text-background/85"
                        }
                      >
                        {row.time}
                      </span>
                    </div>
                  ))}
                </dd>
              </div>
            </div>
          </dl>

          <a
            href={DIRECTIONS}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-background/45 px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-background transition-colors hover:border-background hover:bg-background/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background"
          >
            Get Directions
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="relative min-h-[320px] overflow-hidden rounded-2xl border border-background/15 bg-background/5 lg:min-h-[420px]">
          <iframe
            title="Map to Elite Motors Inc., 23725 Via Fabricante #F, Mission Viejo, CA"
            src={MAP_EMBED}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 h-full w-full contrast-[1.05]"
            style={{ border: 0 }}
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[hsl(var(--foreground))] via-[hsl(var(--foreground))]/70 to-transparent p-5 pt-16">
            <p className="text-[13px] font-medium text-background">Elite Motors Inc.</p>
            <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.16em] text-background/60">
              Via Fabricante · Mission Viejo
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-background/15">
        <div className="elite-container flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-background/45">
            © 2026 Elite Motors Inc. Independent Mercedes-Benz service · Mission Viejo, CA
          </p>
          <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-medium text-background/60 transition-colors hover:text-background"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}