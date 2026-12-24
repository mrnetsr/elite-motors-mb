import { createFileRoute } from "@tanstack/react-router";
import { TIPS } from "@/components/site/car-tips/tips";
import TipCard from "@/components/site/car-tips/TipCard";
import CtaBand from "@/components/site/CtaBand";

export const Route = createFileRoute("/_site/car-tips/")({
  head: () => ({
    meta: [
      { title: "Car Tips — Mercedes-Benz Ownership Guides | Elite Motors Inc." },
      {
        name: "description",
        content:
          "Practical Mercedes-Benz ownership guides from the Elite Motors shop floor: maintenance intervals, warning light guides, brake and A/C advice, and seasonal checks for South Orange County.",
      },
    ],
  }),
  component: CarTipsPage,
});

function CarTipsPage() {
  return (
    <>
      <section className="border-b border-border py-16 lg:py-24">
        <div className="elite-container">
          <div className="max-w-[52ch]">
            <span className="eyebrow">Car Tips</span>
            <h1 className="mt-4 font-heading text-[clamp(1.95rem,3.4vw,3rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-foreground">
              Mercedes ownership notes from the shop floor.
            </h1>
            <span className="title-rule" aria-hidden="true" />
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              The questions our service writers answer every week, written down. No upsells, no
              scare tactics, just what the interval actually means and when to book.
            </p>
          </div>

          <div className="mt-10 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {TIPS.map((tip) => (
              <TipCard key={tip.id} tip={tip} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Questions about your own car"
        title="Read enough, or would you rather just ask us?"
        body="Send your model, year and mileage and we will tell you what is due next, whether it can wait, and what it should cost here."
      />
    </>
  );
}