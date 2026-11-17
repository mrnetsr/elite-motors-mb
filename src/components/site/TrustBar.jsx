import { CarFront, Gauge, ShieldCheck, Wrench } from "lucide-react";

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
  {
    icon: CarFront,
    title: "Free Loaner Cars",
    sub: "Available with major services",
  },
];

export default function TrustBar() {
  return (
    <section id="why-elite" aria-label="Why Elite Motors" className="bg-primary">
      <div className="elite-container">
        <ul className="grid divide-y divide-white/20 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {ITEMS.map(({ icon: Icon, title, sub }) => (
            <li
              key={title}
              className="flex items-start gap-3.5 py-6 sm:px-0 lg:px-7 lg:first:pl-0 lg:last:pr-0"
            >
              <Icon className="mt-0.5 h-[18px] w-[18px] flex-none text-primary-foreground" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-[13.5px] font-semibold tracking-tight text-primary-foreground">
                  {title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-primary-foreground/75">{sub}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}