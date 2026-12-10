import { Star } from "lucide-react";
import CarfaxReviews from "@/components/site/CarfaxReviews";

const GOOGLE_REVIEWS_URL =
  "https://www.google.com/search?q=Elite+Motors+Inc+Mission+Viejo+CA+reviews";

const REVIEWS = [
  {
    id: "01",
    quote:
      "The dealer quoted me $1,850 for brakes and rotors. Elite did the same job with OEM parts for about half, and walked me through the worn pads before anything was ordered.",
    name: "Dana R.",
    vehicle: "2019 GLC 300",
  },
  {
    id: "02",
    quote:
      "Third Mercedes I have brought here. They tell me what can wait and what cannot, which no dealership has ever done for me. Straight answers, no upsell.",
    name: "Peter L.",
    vehicle: "2022 E 450",
  },
  {
    id: "03",
    quote:
      "Called about an intermittent check engine light and got a straight answer from the owner that afternoon. Booked the next morning, loaner was waiting when I arrived.",
    name: "Alexis M.",
    vehicle: "2018 C 300",
  },
  {
    id: "04",
    quote:
      "Service B done properly and stamped in the book, so my factory warranty stayed intact. Half of what the dealer wanted, and the car drives better than when I bought it.",
    name: "Ron K.",
    vehicle: "2021 GLE 350",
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
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-5 top-4 font-mono text-[11px] tracking-[0.2em] text-primary/50"
              >
                {review.id}
              </span>
              <blockquote className="text-[14.5px] leading-relaxed text-foreground/85">
                “{review.quote}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-4">
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-card font-mono text-[11px] text-primary"
                >
                  {review.name.charAt(0)}
                </span>
                <span className="text-xs">
                  <span className="block font-medium text-foreground">{review.name}</span>
                  <span className="block text-muted-foreground">{review.vehicle}</span>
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