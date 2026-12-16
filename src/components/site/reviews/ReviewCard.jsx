import Stars from "./Stars";

export default function ReviewCard({ review }) {
  return (
    <article className="rounded-xl border border-border bg-card p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <p className="text-[15px] font-medium text-foreground">{review.name}</p>
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
          {review.date}
        </span>
      </div>

      <Stars rating={review.rating} className="mt-2 h-3.5 w-3.5" />

      {review.quote && (
        <p className="mt-3 text-[14px] leading-relaxed text-foreground/85">{review.quote}</p>
      )}

      {review.vehicle && (
        <p className="mt-3 text-[12px] text-muted-foreground">{review.vehicle}</p>
      )}
    </article>
  );
}