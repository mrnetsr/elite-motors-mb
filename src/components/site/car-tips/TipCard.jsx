import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

export default function TipCard({ tip }) {
  return (
    <Link
      to="/car-tips/$tipId"
      params={{ tipId: tip.id }}
      className="group flex flex-col justify-between rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/50 hover:shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      <div>
        <div className="flex items-center gap-3">
          <span className="rounded-full border border-primary/25 bg-primary/[0.06] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-primary">
            {tip.category}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            {tip.readTime}
          </span>
        </div>
        <h3 className="mt-4 font-heading text-[17px] font-semibold leading-snug tracking-tight text-foreground">
          {tip.title}
        </h3>
        <p className="mt-2.5 text-[13.5px] leading-relaxed text-muted-foreground">{tip.excerpt}</p>
      </div>
      <span className="mt-6 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-primary">
        Read the guide
        <ArrowRight
          className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </span>
    </Link>
  );
}