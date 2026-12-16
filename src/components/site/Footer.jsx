import { Link } from "@tanstack/react-router";
import { MapPin, Phone } from "lucide-react";
import { ADDRESS_LINES, HOURS, PHONE_DISPLAY, PHONE_HREF } from "./shopInfo";

const LINKS = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Reviews", to: "/reviews" },
  { label: "Visit", to: "/visit" },
  { label: "Car Tips", to: "/car-tips" },
];

export default function Footer() {
  return (
    <footer className="mt-auto bg-foreground text-background">
      <div className="elite-container grid gap-8 py-12 md:grid-cols-3 md:gap-10">
        <div>
          <p className="font-heading text-lg font-semibold tracking-tight text-background">
            Elite Motors Inc.
          </p>
          <p className="mt-2 max-w-[34ch] text-[13px] leading-relaxed text-background/60">
            Independent Mercedes-Benz service in Mission Viejo. Factory-level diagnostics,
            genuine-spec parts, and your service book stamped.
          </p>
        </div>

        <div>
          <div className="flex items-center gap-2.5">
            <MapPin className="h-4 w-4 flex-none text-background/70" aria-hidden="true" />
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-background/45">
              Address
            </span>
          </div>
          <p className="mt-2 text-[13px] leading-relaxed text-background/80">
            {ADDRESS_LINES.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </p>
          <div className="mt-4 flex items-center gap-2.5">
            <Phone className="h-4 w-4 flex-none text-background/70" aria-hidden="true" />
            <a
              href={PHONE_HREF}
              className="font-mono text-[13px] tracking-wide text-background/80 underline-offset-4 transition-colors hover:text-background hover:underline"
            >
              {PHONE_DISPLAY}
            </a>
          </div>
        </div>

        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-background/45">
            Hours
          </span>
          <dl className="mt-2 space-y-1">
            {HOURS.map((row) => (
              <div key={row.day} className="flex gap-4 text-[13px]">
                <dt className="w-[120px] text-background/55">{row.day}</dt>
                <dd className={row.time === "Closed" ? "text-background/40" : "text-background/80"}>
                  {row.time}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="border-t border-background/15">
        <div className="elite-container flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-background/45">
            © 2026 Elite Motors Inc. Independent Mercedes-Benz service · Mission Viejo, CA
          </p>
          <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="text-xs font-medium text-background/60 transition-colors hover:text-background"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}