import { ArrowUpRight, Star } from "lucide-react";
import ReviewCard from "./reviews/ReviewCard";
import Stars from "./reviews/Stars";
import { GOOGLE_REVIEWS, CARFAX_REVIEWS } from "./reviews/reviews";

const GOOGLE_REVIEWS_URL =
  "https://www.google.com/search?q=Elite+Motors+Inc+Mission+Viejo+CA+reviews";

export default function Testimonials() {
  return (
    <section id="reviews" className="scroll-mt-24 border-b border-border py-16 lg:py-24">
      <div className="elite-container">
        <span className="eyebrow">Customer Reviews</span>
        <h2 className="mt-4 font-heading text-[clamp(1.85rem,3.2vw,2.9rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-foreground">
          Dealership work. Half the invoice.
        </h2>
        <span className="title-rule" aria-hidden="true" />

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            <span className="font-heading text-[1.55rem] font-semibold leading-none tracking-tight text-foreground">
              5.0
            </span>
            <Stars />
            <span className="text-[15px] text-muted-foreground group-hover:underline">
              46 Google reviews
            </span>
          </a>

          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 text-[14.5px] font-medium text-foreground transition-colors hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            <Star
              className="h-3.5 w-3.5 fill-gold stroke-foreground"
              strokeWidth={1.6}
              aria-hidden="true"
            />
            Leave a Google review
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {GOOGLE_REVIEWS.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>

        <div className="mt-12 flex items-center gap-3.5 border-t border-border pt-8">
          <span className="font-mono text-[1.55rem] font-medium leading-none tracking-tight text-primary">
            5/5
          </span>
          <p className="text-[15px] leading-snug text-muted-foreground">
            across <span className="font-medium text-foreground">132</span> Carfax reviews
          </p>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {CARFAX_REVIEWS.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      </div>
    </section>
  );
}