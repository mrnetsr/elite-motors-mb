import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Stars({ rating = 5, className = "h-3.5 w-3.5" }) {
  return (
    <span className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <Star
          key={i}
          aria-hidden="true"
          strokeWidth={1.6}
          className={cn(className, i < rating ? "fill-gold stroke-foreground" : "text-border")}
        />
      ))}
    </span>
  );
}