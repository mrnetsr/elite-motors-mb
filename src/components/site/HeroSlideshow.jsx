import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import { cn } from "@/lib/utils";

const PHOTOS = [
  {
    src: "https://base44.app/api/apps/6afb995f762d71e4f1d5cfa4/files/mp/public/6afb995f762d71e4f1d5cfa4/d19229e42_408d1896c_image.png",
    alt: "The Elite Motors Inc. shop on Via Fabricante in Mission Viejo, with Mercedes-Benz cars parked out front",
  },
  {
    src: "https://base44.app/api/apps/6afb995f762d71e4f1d5cfa4/files/mp/public/6afb995f762d71e4f1d5cfa4/0e26b013c_e23b09a8c_image.png",
    alt: "A Mercedes-Benz SUV raised on a lift inside the Elite Motors service bay",
  },
  {
    src: "https://base44.app/api/apps/6afb995f762d71e4f1d5cfa4/files/mp/public/6afb995f762d71e4f1d5cfa4/c27700948_4afba174c_image.png",
    alt: "An Elite Motors technician inspecting the engine of a Mercedes-Benz convertible",
  },
  {
    src: "https://base44.app/api/apps/6afb995f762d71e4f1d5cfa4/files/mp/public/6afb995f762d71e4f1d5cfa4/b80da42de_0c66fffdf_image.png",
    alt: "The Elite Motors front desk and reception area",
  },
];

const INTERVAL = 5000;

export default function HeroSlideshow() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const step = useCallback((direction) => {
    setIndex((current) => (current + direction + PHOTOS.length) % PHOTOS.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => step(1), INTERVAL);
    return () => clearInterval(timer);
  }, [paused, step]);

  return (
    <figure
      className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-secondary shadow-sm lg:aspect-[602/628]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {PHOTOS.map((photo, i) => (
        <Image
          key={photo.src}
          src={photo.src}
          alt={i === index ? photo.alt : ""}
          fittingType="fill"
          className={cn(
            "absolute inset-0 h-full w-full transition-opacity duration-700 ease-out",
            i === index ? "opacity-100" : "opacity-0"
          )}
        />
      ))}

      <button
        type="button"
        onClick={() => step(-1)}
        aria-label="Previous photo"
        className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-full border border-foreground/10 bg-background/85 text-foreground backdrop-blur transition-colors hover:bg-background focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={() => step(1)}
        aria-label="Next photo"
        className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-full border border-foreground/10 bg-background/85 text-foreground backdrop-blur transition-colors hover:bg-background focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <ChevronRight className="h-4 w-4" aria-hidden="true" />
      </button>

      <div className="absolute inset-x-0 bottom-3 flex items-center justify-center gap-2">
        {PHOTOS.map((photo, i) => (
          <button
            key={photo.src}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Show photo ${i + 1} of ${PHOTOS.length}`}
            aria-current={i === index}
            className={cn(
              "h-1.5 rounded-full transition-all",
              i === index
                ? "w-6 bg-primary-foreground"
                : "w-1.5 bg-primary-foreground/50 hover:bg-primary-foreground/80"
            )}
          />
        ))}
      </div>
    </figure>
  );
}