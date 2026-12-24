import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="relative z-50 w-full">
      <div
        className={cn(
          "site-header w-full transition-shadow duration-300",
          scrolled && "shadow-sm"
        )}
      >
        <div className="flex w-full flex-col items-center justify-center gap-3 px-5 py-4 lg:h-[13rem] lg:flex-row lg:justify-evenly lg:gap-6 lg:px-6 lg:py-0 xl:h-[17.5rem]">
          <Link
            to="/"
            aria-label="Elite Motors Inc. home"
            className="flex flex-none items-center"
          >
            {/* the source file carries ~12% transparent padding, so the art is scaled past the frame and clipped */}
            <span className="flex h-24 w-24 items-center justify-center overflow-hidden lg:h-[13rem] lg:w-[13rem] xl:h-[17.5rem] xl:w-[17.5rem]">
              <Image
                src={LOGO}
                alt="Elite Motors Inc."
                fittingType="fit"
                className="h-[7.5rem] w-[7.5rem] max-w-none lg:h-[16.5rem] lg:w-[16.5rem] xl:h-[22rem] xl:w-[22rem]"
              />
            </span>
          </Link>

          <div className="hidden flex-col items-center gap-4 text-center lg:flex">
            <p className="font-body text-[13.5px] font-medium leading-[1.45] tracking-[0.01em] text-foreground">
              TO SCHEDULE SERVICE OR GET AN
              <br />
              ESTIMATE, CALL US DIRECTLY.
            </p>
            <a
              href="tel:+19497687058"
              className="inline-flex items-center gap-2.5 font-mono text-[26px] font-bold leading-none text-foreground transition-opacity hover:opacity-80"
            >
              <Phone className="h-[22px] w-[22px] text-primary" aria-hidden="true" />
              (949) 768-7058
            </a>
            <Link
              to="/service-request"
              className="inline-flex items-center whitespace-nowrap rounded-full bg-primary px-7 py-3.5 text-[13px] font-bold uppercase tracking-[0.12em] text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Request Service Online
            </Link>
          </div>

          <div className="flex items-center gap-3 lg:hidden">
            <a
              href="tel:+19497687058"
              className="inline-flex flex-col items-center rounded-full border border-border bg-card px-3.5 py-1.5 text-center text-primary"
            >
              <span className="text-[10px] font-bold uppercase leading-tight tracking-[0.06em]">
                Call for Estimate
              </span>
              <span className="font-mono text-[12px] font-bold leading-tight">(949) 768-7058</span>
            </a>
            <Link
              to="/service-request"
              className="text-[11px] font-semibold uppercase tracking-[0.08em] text-primary underline decoration-1 underline-offset-4"
            >
              Schedule Service
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>

      <div className="hidden border-b border-border bg-card lg:block">
        <nav
          className="flex w-full items-center justify-evenly px-4 py-3.5 lg:px-6"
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
        <div id="mobile-nav" className="border-t border-border bg-card lg:hidden">
          <nav className="elite-container flex flex-col py-4" aria-label="Mobile">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                onClick={() => setOpen(false)}
                className="border-b border-border py-3 text-sm font-bold text-foreground"
                activeProps={{ className: "text-primary underline decoration-2 underline-offset-4" }}
              >
                {item.label}
              </Link>
            ))}
            <a
              href="tel:+19497687058"
              className="py-4 font-mono text-base tracking-wide text-foreground"
            >
              (949) 768-7058
            </a>
            <Link
              to="/service-request"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
            >
              Schedule Service
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}