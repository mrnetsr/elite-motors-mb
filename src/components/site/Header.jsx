import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, Phone, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Image } from "@/components/ui/image";

const LOGO =
  "https://base44.app/api/apps/6afb995f762d71e4f1d5cfa4/files/mp/public/6afb995f762d71e4f1d5cfa4/a4ea22b8c41f432a9131ff03c0697e74_elite-motors-logo.png";

const NAV = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Reviews", to: "/reviews" },
  { label: "Visit", to: "/visit" },
  { label: "Car Tips", to: "/car-tips" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const sticky = pathname !== "/service-request";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={cn("z-50 w-full", sticky ? "sticky top-0" : "relative")}>
      <div
        className={cn(
          "site-header w-full transition-shadow duration-300",
          scrolled && "shadow-sm"
        )}
      >
        <div className="elite-container flex h-36 items-center justify-between gap-4 lg:h-[18.5rem]">
          <Link to="/" aria-label="Elite Motors Inc. home" className="flex flex-none items-center">
            <Image
              src={LOGO}
              alt="Elite Motors Inc."
              fittingType="fit"
              className="h-32 w-32 lg:h-[17rem] lg:w-[17rem]"
            />
          </Link>

          <div className="flex items-center gap-3 lg:gap-6">
            <div className="hidden flex-col items-center gap-3 text-center lg:flex">
              <p className="max-w-[30ch] text-[11px] font-semibold uppercase leading-[1.25] tracking-[0.06em] text-white/85">
                To Schedule Service or get an Estimate, Call Us Directly
              </p>
              <a
                href="tel:+19497687058"
                className="inline-flex items-center gap-2 font-mono text-[19px] font-bold leading-none text-white transition-opacity hover:opacity-80"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                (949) 768-7058
              </a>
              <Link
                to="/service-request"
                className="inline-flex items-center rounded-full bg-background px-5 py-2 text-[12px] font-semibold uppercase tracking-[0.1em] text-primary transition-colors hover:bg-background/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background"
              >
                Request Service Online
              </Link>
            </div>

            <div className="flex flex-col items-center gap-1.5 lg:hidden">
              <a
                href="tel:+19497687058"
                className="inline-flex flex-col items-center rounded-full bg-background px-3.5 py-1.5 text-center text-primary"
              >
                <span className="text-[10px] font-bold uppercase leading-tight tracking-[0.06em]">
                  Call for Estimate
                  </span>
                <span className="font-mono text-[12px] font-bold leading-tight">(949) 768-7058</span>
              </a>
              <Link
                to="/service-request"
                className="text-[11px] font-semibold uppercase tracking-[0.08em] text-white underline decoration-1 underline-offset-4"
              >
                Schedule Service
              </Link>
            </div>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-primary-foreground/40 text-white transition-colors hover:border-white lg:hidden"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>

      <div className="hidden border-b border-border bg-background lg:block">
        <nav
          className="elite-container flex items-center justify-center gap-14 py-3.5"
          aria-label="Primary"
        >
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              className="text-[15px] font-bold text-foreground transition-colors hover:text-primary"
              activeProps={{ className: "text-primary underline decoration-2 underline-offset-8" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>

      {open && (
        <div id="mobile-nav" className="site-header border-t border-primary-foreground/20 lg:hidden">
          <nav className="elite-container flex flex-col py-4" aria-label="Mobile">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                onClick={() => setOpen(false)}
                className="border-b border-primary-foreground/15 py-3 text-sm font-bold text-white"
                activeProps={{ className: "underline decoration-2 underline-offset-4" }}
              >
                {item.label}
              </Link>
            ))}
            <a
              href="tel:+19497687058"
              className="py-4 font-mono text-base tracking-wide text-white"
            >
              (949) 768-7058
            </a>
            <Link
              to="/service-request"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-full bg-background px-5 py-3 text-sm font-semibold text-primary"
            >
              Schedule Service
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}