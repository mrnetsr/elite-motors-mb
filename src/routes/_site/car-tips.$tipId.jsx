import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Check } from "lucide-react";
import { TIPS } from "@/components/site/car-tips/tips";
import CtaBand from "@/components/site/CtaBand";

export const Route = createFileRoute("/_site/car-tips/$tipId")({
  loader: ({ params }) => {
    const tip = TIPS.find((entry) => entry.id === params.tipId);
    if (!tip) throw notFound();
    return tip;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.title ?? "Car Tips"} — Elite Motors Inc.` },
      { name: "description", content: loaderData?.excerpt ?? "" },
    ],
  }),
  component: TipPage,
});

function TipPage() {
  const tip = Route.useLoaderData();

  return (
    <>
      <article className="border-b border-border py-16 lg:py-24">
        <div className="elite-container">
          <Link
            to="/car-tips"
            className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All car tips
          </Link>

          <div className="mt-7 max-w-[68ch]">
            <div className="flex items-center gap-3">
              <span className="rounded-full border border-primary/25 bg-primary/[0.06] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-primary">
                {tip.category}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                {tip.readTime}
              </span>
            </div>

            <h1 className="mt-5 font-heading text-[clamp(1.8rem,3.2vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-foreground">
              {tip.title}
            </h1>
            <span className="title-rule" aria-hidden="true" />
            <p className="mt-5 text-[15.5px] leading-relaxed text-muted-foreground">{tip.intro}</p>

            <div className="mt-8 hairline" />

            <div className="mt-8 space-y-7">
              {tip.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="font-heading text-lg font-semibold tracking-tight text-foreground">
                    {section.heading}
                  </h2>
                  <span className="title-rule-sm" aria-hidden="true" />
                  <p className="mt-2.5 text-[14.5px] leading-relaxed text-muted-foreground">
                    {section.body}
                  </p>
                </section>
              ))}
            </div>

            <div className="mt-10 rounded-xl border border-border bg-secondary/50 p-6">
              <span className="eyebrow">The short version</span>
              <ul className="mt-4 space-y-2.5">
                {tip.takeaways.map((item) => (
                  <li key={item} className="flex gap-2.5 text-[13.5px] leading-relaxed text-foreground">
                    <Check className="mt-0.5 h-4 w-4 flex-none text-primary" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </article>

      <CtaBand
        eyebrow="Want it checked properly?"
        title="Book the service and we will confirm what your car actually needs."
        body="Tell us the model, year and mileage. We reply with a written estimate and a drop-off window, usually within one business day."
      />
    </>
  );
}