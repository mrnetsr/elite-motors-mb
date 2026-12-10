import { useState } from "react";
import { ArrowUpRight, Disc3, Snowflake, Wrench, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

const TABS = [
  {
    id: "maintenance",
    label: "Routine Maintenance",
    icon: Wrench,
    intro:
      "Service A and Service B performed to Mercedes-Benz intervals, with genuine-spec fluids and your service book stamped.",
    items: [
      {
        name: "Service A",
        meta: "Every ~10,000 miles",
        desc: "Synthetic oil and filter, multi-point inspection, brake and tire check, fluid top-off and service indicator reset.",
      },
      {
        name: "Service B",
        meta: "Every ~20,000 miles",
        desc: "Everything in Service A plus cabin and engine air filters, brake fluid test and a full Star Diagnosis scan.",
      },
      {
        name: "Annual Inspection",
        meta: "Once a year",
        desc: "A complete chassis, suspension and drivetrain inspection for cars that see fewer miles than the interval assumes.",
      },
      {
        name: "Fluids & Filters",
        meta: "Model specific",
        desc: "Coolant, brake fluid, differential and transmission fluid changes using only Mercedes-approved specifications.",
      },
    ],
  },
  {
    id: "engine",
    label: "Engine & Transmission",
    icon: Zap,
    intro:
      "Factory Star Diagnosis equipment reads the same codes the dealer does, so we find the fault instead of replacing parts.",
    items: [
      {
        name: "Check Engine Diagnostics",
        meta: "Same-day scan",
        desc: "Factory-level scan and a live data review, with a written explanation of what failed and what it costs to fix.",
      },
      {
        name: "Transmission Service",
        meta: "By mileage or symptom",
        desc: "7G-Tronic and 9G-Tronic service with the correct fluid, pan gasket and filter, plus adaptation reset.",
      },
      {
        name: "Oil & Vacuum Leaks",
        meta: "Pressure tested",
        desc: "Valve cover gaskets, oil filter housings and breather lines traced with dye and smoke testing, not guesswork.",
      },
      {
        name: "Engine Repair",
        meta: "Quoted up front",
        desc: "From ignition components to timing chain work, with a firm estimate approved before any part is ordered.",
      },
    ],
  },
  {
    id: "brakes",
    label: "Brake Repair",
    icon: Disc3,
    intro:
      "Pads, rotors and sensors matched to your chassis, with the brake feel a Mercedes is supposed to have.",
    items: [
      {
        name: "Pads & Rotors",
        meta: "Front or rear axle",
        desc: "Genuine or OEM-quality pads and rotors, wear sensors replaced, and a caliper inspection on every corner.",
      },
      {
        name: "Brake Fluid Flush",
        meta: "Every 2 years",
        desc: "Moisture-tested fluid exchanged to spec, which protects the ABS and stability systems as much as the pedal.",
      },
      {
        name: "Caliper & Line Repair",
        meta: "Diagnosed first",
        desc: "Sticking calipers, soft pedals and line corrosion repaired with the cause confirmed before replacement.",
      },
      {
        name: "Brake Squeal & Vibration",
        meta: "Road tested",
        desc: "We road test and measure runout to fix the actual cause of noise or shudder instead of selling a full brake job.",
      },
    ],
  },
  {
    id: "ac",
    label: "Air Conditioning",
    icon: Snowflake,
    intro:
      "Southern California summers are hard on a climate system. We test pressures and electronics before recommending parts.",
    items: [
      {
        name: "A/C Performance Test",
        meta: "Vent temperature check",
        desc: "System pressures and vent output measured against Mercedes spec, with refrigerant leak detection when it is low.",
      },
      {
        name: "Recharge & Leak Repair",
        meta: "R134a / R1234yf",
        desc: "Correct refrigerant, oil and dye charge, plus repair of the leaking line, O-ring or condenser that caused it.",
      },
      {
        name: "Compressor Replacement",
        meta: "Quoted up front",
        desc: "Compressor, receiver drier and expansion valve replaced together so a new unit is never contaminated.",
      },
      {
        name: "Cabin Air & Climate",
        meta: "Interior comfort",
        desc: "Charcoal cabin filters and climate control module diagnostics for vents stuck hot, cold or blowing weak.",
      },
    ],
  },
];

export default function ServiceMenu({ onRequestQuote }) {
  const [active, setActive] = useState(TABS[0].id);
  const activeTab = TABS.find((tab) => tab.id === active) ?? TABS[0];

  return (
    <section id="services" className="scroll-mt-24 border-b border-border py-16 lg:py-24">
      <div className="elite-container">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[52ch]">
            <span className="eyebrow text-[13px]">Service Menu</span>
            <h2 className="mt-4 font-heading text-[clamp(1.85rem,3.2vw,2.9rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-foreground">
              Factory-level Mercedes care, priced upfront before a wrench turns.
            </h2>
          </div>
          <p className="max-w-[38ch] text-base leading-relaxed text-muted-foreground">
            Select a category to see what is included. Every job is quoted for your model
            and year, and nothing is ordered without your approval.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Service categories"
          className="mt-10 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {TABS.map(({ id, label, icon: Icon }) => {
            const selected = id === active;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                id={`tab-${id}`}
                aria-selected={selected}
                aria-controls={`panel-${id}`}
                onClick={() => setActive(id)}
                className={cn(
                  "inline-flex flex-none items-center gap-2 rounded-full border px-4 py-2.5 text-[12.5px] font-medium tracking-wide transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                  selected
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border text-muted-foreground hover:border-primary/50 hover:text-primary"
                )}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                {label}
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          id={`panel-${activeTab.id}`}
          aria-labelledby={`tab-${activeTab.id}`}
          className="mt-7"
        >
          <p className="max-w-[70ch] text-sm leading-relaxed text-muted-foreground">
            {activeTab.intro}
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {activeTab.items.map((item) => (
              <article
                key={item.name}
                className="group flex flex-col justify-between rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/50 hover:shadow-sm"
              >
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                    {item.meta}
                  </p>
                  <h3 className="mt-2.5 font-heading text-[15px] font-semibold tracking-tight text-foreground">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
                    {item.desc}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onRequestQuote?.(item.name)}
                  className="mt-5 inline-flex items-center gap-1.5 self-start text-[11.5px] font-semibold uppercase tracking-[0.14em] text-primary transition-colors hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  Request Quote
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}