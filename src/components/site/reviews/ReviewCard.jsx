import { Star } from "lucide-react";

export default function ReviewCard({ review }) {
  const initial = review.name.trim().charAt(0).toUpperCase();

  return (
    <article className="flex gap-4 border-b border-border py-6 last:border-0">
      <span
        aria-hidden="true"
        className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-primary/10 font-medium text-primary"
      >
        {initial}
      </span>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-baseline gap-x-2">
          <p className="text-[15px] font-medium text-foreground">{review.name}</p>
          <span className="text-[12px] text-muted-foreground">{review.date}</span>
        </div>

        <div className="mt-1.5 flex items-center gap-2">
          <span className="flex gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
            {[0, 1, 2, 3, 4].map((i) => (
              <Star
                key={i}
                aria-hidden="true"
                className={
                  i < review.rating
                    ? "h-3.5 w-3.5 fill-primary text-primary"
                    : "h-3.5 w-3.5 text-border"
                }
              />
            ))}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            {review.source}
          </span>
        </div>

        <p className="mt-3 text-[14px] leading-relaxed text-foreground/85">{review.quote}</p>

        {review.vehicle && (
          <p className="mt-3 text-[12px] text-muted-foreground">{review.vehicle}</p>
        )}
      </div>
    </article>
  );
}