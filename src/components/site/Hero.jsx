import { ArrowRight, Star } from "lucide-react";
import { Image } from "@/components/ui/image";

const HERO_IMAGE =
  "https://media.base44.com/images/public/6afb995f762d71e4f1d5cfa4/1cf051182_generated_b5c3c1d3.png";

export default function Hero() {
  return (
    <section aria-label="Elite Motors Mercedes-Benz service" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(75% 95% at 22% 30%, rgba(96,146,186,0.20) 0%, rgba(96,146,186,0.07) 38%, rgba(18,18,18,0) 70%)",
        }}
      />
      <div className="elite-container relative py-12 lg:py-20">
        <div className="grid items-stretch gap-10 lg:grid-cols-[1fr_0.82fr] lg:gap-14">
          {/* copy */}
          <div className="flex min-w-0 flex-col justify-between gap-10">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="eyebrow">Mercedes-Benz Specialist</span>
                <span aria-hidden="true" className="h-3 w-px bg-white/20" />
                <span className="eyebrow">Mission Viejo · California</span>
              </div>
              <h1 className="mt-6 max-w-[19ch] font-heading text-[clamp(2.3rem,4.9vw,4.15rem)] font-semibold leading-[0.99] tracking-[-0.035em] text-white">
                The Dealer Alternative for Mercedes-Benz in South Orange County
                <span className="text-primary"> — Without the Dealer Pricing.</span>
              </h1>
            </div>

            <div className="flex flex-col items-start gap-7">
              <p className="max-w-[48ch] text-[15.5px] leading-relaxed text-muted-foreground">
                Factory-level diagnostics, genuine-spec parts and master technicians who
                work on nothing but Mercedes-Benz. Nearly three decades in Mission Viejo,
                with your service book stamped so your factory warranty stays intact.
              </p>

              <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#booking"
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[hsl(var(--accent))] px-7 py-4 text-[13px] font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#e2262e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-white"
                >
                  Book Service Appointment
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#estimate"
                  className="group inline-flex items-center justify-center gap-2.5 rounded-full border border-white/45 px-7 py-4 text-[13px] font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:border-white hover:bg-white/[0.08] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-white"
                >
                  Get a Free Estimate
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  >
                    <path d="M4 12h15" strokeLinecap="round" />
                    <path d="M13 6l7 6-7 6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-white/55">
                <span className="inline-flex items-center gap-1.5">
                  <Star className="h-3.5 w-3.5 fill-primary text-primary" aria-hidden="true" />
                  <span className="text-white/80">5.0</span> from 46 Google reviews
                </span>
                <span aria-hidden="true" className="hidden h-3 w-px bg-white/20 sm:block" />
                <span>Factory warranty approved</span>
                <span aria-hidden="true" className="hidden h-3 w-px bg-white/20 sm:block" />
                <span>Free loaner cars</span>
              </div>
            </div>
          </div>

          {/* photo */}
          <figure className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-[#04101f] lg:aspect-[602/628]">
            <Image
              src={HERO_IMAGE}
              alt="Mercedes-Benz AMG being serviced in the Elite Motors shop under cool studio lighting"
              fittingType="fill"
              className="h-full w-full"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}