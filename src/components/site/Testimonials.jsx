import { Star } from "lucide-react";
import CarfaxReviews from "@/components/site/CarfaxReviews";

const GOOGLE_REVIEWS_URL =
  "https://www.google.com/search?q=Elite+Motors+Inc+Mission+Viejo+CA+reviews";

const REVIEWS = [
  {
    id: "01",
    source: "Carfax",
    date: "Dec 13, 2026",
    vehicle: "2016 Mercedes-Benz E 350",
    quote: "Great service, cheaper than the dealer.",
  },
  {
    id: "02",
    source: "Carfax",
    date: "Dec 13, 2026",
    vehicle: "2005 Mercedes-Benz SL 500",
    quote: "Professional and friendly service at very fair price.",
  },
  {
    id: "03",
    source: "Carfax",
    date: "Dec 11, 2026",
    vehicle: "2015 Mercedes-Benz C 300",
    quote:
      "Total pros with no luxury hype. Great service and my car was ready quickly. This is my go-to MZB service center.",
  },
  {
    id: "04",
    source: "Carfax",
    date: "Nov 14, 2026",
    vehicle: "1986 Mercedes-Benz 560 SL",
    quote:
      "Elite provides excellent service with a strong attention to detail. All my concerns were addressed promptly and future ones were noted for my information.",
  },
];

export default function Testimonials() {
  return (
    <section id="reviews" className="scroll-mt-24 border-b border-border py-16 lg:py-24">
      <div className="elite-container">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[46ch]">
            <span className="eyebrow">Owner Reviews</span>
            <h2 className="mt-4 font-heading text-[clamp(1.85rem,3.2vw,2.9rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-foreground">
              Dealership work. Half the invoice.
            </h2>
          </div>
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 transition-opacity hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            <span className="flex gap-0.5" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-primary text-primary" />
              ))}
            </span>
            <span className="text-xs text-muted-foreground group-hover:underline">
              <span className="font-medium text-foreground">5.0</span> average across 46 Google
              reviews
            </span>
          </a>
        </div>

        <div className="mt-10 grid gap-3 md:grid-cols-2">
          {REVIEWS.map((review) => (
            <figure
              key={review.id}
              className="relative flex flex-col justify-between overflow-hidden rounded-xl border border-border bg-secondary/50 p-6"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="rounded-full border border-primary/25 bg-primary/[0.06] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-primary">
                  {review.source}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                  {review.date}
                </span>
              </div>

              <blockquote className="mt-4 text-[14.5px] leading-relaxed text-foreground/85">
                “{review.quote}”
              </blockquote>

              <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-4">
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-card font-mono text-[11px] text-primary"
                >
                  {review.id}
                </span>
                <span className="text-xs">
                  <span className="block font-medium text-foreground">{review.vehicle}</span>
                  <span className="block text-muted-foreground">Verified service</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        <CarfaxReviews />
      </div>
    </section>
  );
}