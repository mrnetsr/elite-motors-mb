import { Link } from "@tanstack/react-router";
import { ArrowRight, Disc3, Snowflake, Wrench, Zap } from "lucide-react";

const HIGHLIGHTS = [
  {
    icon: Wrench,
    tag: "Every 10k / 20k miles",
    title: "Routine Maintenance",
    body: "Service A and Service B to Mercedes intervals, genuine-spec fluids, and your service book stamped.",
  },
  {
    icon: Zap,
    tag: "Star Diagnosis",
    title: "Engine & Transmission",
    body: "Factory-level diagnostics, 7G and 9G-Tronic service, and leak repair quoted before anything is ordered.",
  },
  {
    icon: Disc3,
    tag: "Front & rear axle",
    title: "Brake Repair",
    body: "Pads, rotors and wear sensors matched to your chassis, at roughly half the dealer invoice.",
  },
  {
    icon: Snowflake,
    tag: "Climate system",
    title: "Air Conditioning",
    body: "Pressure-tested A/C service, R134a and R1234yf recharges, and leak repair that lasts the summer.",
  },
];

export default function QuickServices() {
  return (
    <section id="services" className="scroll-mt-24 border-b border-border py-16 lg:py-24">
      <div className="elite-container">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[46ch]">
            <span className="eyebrow">What we do</span>
            <h2 className="mt-4 font-heading text-[clamp(1.85rem,3.2vw,2.9rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-foreground">
              Four things we do better than the dealership.
            </h2>
            <span className="title-rule" aria-hidden="true" />
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-primary transition-colors hover:text-primary/80"
          >
            See the full service menu
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map(({ icon: Icon, tag, title, body }) => (
            <Link
              key={title}
              to="/services"
              className="group flex flex-col justify-between rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/50 hover:shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <div>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-secondary text-primary">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  {tag}
                </p>
                <h3 className="mt-2 font-heading text-[15px] font-semibold tracking-tight text-foreground">
                  {title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">{body}</p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-primary">
                Details
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}