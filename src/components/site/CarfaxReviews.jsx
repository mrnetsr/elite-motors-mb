import { ArrowUpRight } from "lucide-react";

const CARFAX_URL =
  "https://www.carfax.com/Reviews-Elite-Motors-Inc-Mission-Viejo-CA_YL3XPUO2QF";

export default function CarfaxReviews() {
  return (
    <div className="mt-3 flex flex-col gap-4 rounded-xl border border-border bg-card px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-5">
      <div className="flex items-center gap-3.5">
        <span className="font-mono text-[1.6rem] font-medium leading-none tracking-tight text-primary">
          5/5
        </span>
        <p className="text-[13px] leading-snug text-muted-foreground">
          across <span className="font-medium text-foreground">129</span> Carfax reviews
        </p>
      </div>

      <a
        href={CARFAX_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="group inline-flex items-center gap-1.5 self-start text-[11px] font-semibold uppercase tracking-[0.18em] text-foreground transition-colors hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:self-auto"
      >
        CARFAX
        <ArrowUpRight
          className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </a>
    </div>
  );
}