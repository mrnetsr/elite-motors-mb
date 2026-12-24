import { Gauge, ShieldCheck, Wrench } from "lucide-react";

const ITEMS = [
  {
    icon: Gauge,
    title: "50+ Years Combined Experience",
    sub: "Master technicians on every Mercedes",
  },
  {
    icon: Wrench,
    title: "Exclusively Mercedes",
    sub: "One marque, every working day",
  },
  {
    icon: ShieldCheck,
    title: "Factory Warranty Approved",
    sub: "We stamp your service book",
  },
];

export default function TrustBar() {
  return (
    <section id="why-elite" aria-label="Why Elite Motors" className="bg-primary">
      <ul className="flex w-full flex-col items-center justify-evenly gap-6 px-5 py-8 text-center lg:flex-row lg:gap-8 lg:px-6 lg:py-7 lg:text-left">
        {ITEMS.map(({ icon: Icon, title, sub }) => (
          <li
            key={title}
            className="flex flex-col items-center gap-2 lg:flex-row lg:items-center lg:gap-3.5"
          >
            <Icon
              className="h-[18px] w-[18px] flex-none text-primary-foreground"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <p className="text-[13.5px] font-semibold tracking-tight text-primary-foreground">
                {title}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-primary-foreground/75">{sub}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}