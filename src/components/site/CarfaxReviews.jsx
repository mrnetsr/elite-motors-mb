import { ArrowUpRight } from "lucide-react";

const CARFAX_URL =
  "https://www.carfax.com/Reviews-Elite-Motors-Inc-Mission-Viejo-CA_YL3XPUO2QF";

export default function CarfaxReviews() {
  return (
    <div className="mt-3 flex flex-col gap-6 rounded-xl border border-border bg-card p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
      <div className="flex items-center gap-5">
        <span className="font-mono text-[clamp(2rem,3.4vw,2.6rem)] font-medium leading-none tracking-tight text-primary">
          129
        </span>
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-foreground">
            Carfax Reviews
          </p>
          <p className="mt-1.5 max-w-[46ch] text-[13.5px] leading-relaxed text-muted-foreground">
            Owner reviews collected through Carfax for our Mission Viejo shop.
          </p>
        </div>
      </div>

      <a
        href={CARFAX_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="group inline-flex items-center justify-center gap-2 self-start rounded-full border border-border px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.12em] text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:self-auto"
      >
        Read all 129 on Carfax
        <ArrowUpRight
          className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </a>
    </div>
  );
}