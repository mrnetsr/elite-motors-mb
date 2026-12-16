import { Star } from "lucide-react";
import CarfaxReviews from "@/components/site/CarfaxReviews";
import ReviewCard from "./reviews/ReviewCard";
import { REVIEWS } from "./reviews/reviews";

const GOOGLE_REVIEWS_URL =
  "https://www.google.com/search?q=Elite+Motors+Inc+Mission+Viejo+CA+reviews";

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
            className="group inline-flex items-center gap-3.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            <span className="font-heading text-[2.6rem] font-semibold leading-none tracking-tight text-foreground">
              5.0
            </span>
            <span>
              <span className="flex gap-0.5" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-primary text-primary" />
                ))}
              </span>
              <span className="mt-1.5 block text-[12.5px] text-muted-foreground group-hover:underline">
                46 Google reviews
              </span>
            </span>
          </a>
        </div>

        <div className="mt-10 rounded-2xl border border-border bg-card px-6 sm:px-8">
          {REVIEWS.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>

        <CarfaxReviews />
      </div>
    </section>
  );
}