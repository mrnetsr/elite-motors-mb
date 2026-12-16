import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, Phone, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Image } from "@/components/ui/image";

const LOGO =
  "https://base44.app/api/apps/6afb995f762d71e4f1d5cfa4/files/mp/public/6afb995f762d71e4f1d5cfa4/eda91a2e4_elite-motors-logo.png";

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

  const desktopLink = (isActive) =>
    cn(
      "text-[15px] font-bold text-primary-foreground transition-opacity lg:text-[16px]",
      isActive ? "underline decoration-2 underline-offset-8" : "opacity-85 hover:opacity-100"
    );

  return (
    <header
      className={cn(
        "site-header sticky top-0 z-50 w-full transition-shadow duration-300",
        scrolled && "shadow-sm"
      )}
    >
      <div className="elite-container flex h-24 items-center justify-between gap-5 lg:h-28 lg:gap-6">
        <Link to="/" aria-label="Elite Motors Inc. home" className="flex flex-none items-center">
          <Image
            src={LOGO}
            alt="Elite Motors Inc."
            fittingType="fit"
            className="h-14 w-auto mix-blend-screen lg:h-[4.5rem]"
          />
        </Link>

        <div className="flex items-center gap-5 lg:gap-7 xl:gap-9">
          <nav className="hidden items-center gap-7 lg:flex xl:gap-9" aria-label="Primary">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                className={({ isActive }) => desktopLink(isActive)}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link
            to="/"
            hash="start-request"
            className="hidden rounded-full bg-background px-6 py-3.5 text-[15px] font-semibold tracking-wide text-primary transition-colors hover:bg-background/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background sm:inline-flex lg:px-7 lg:text-[16px]"
          >
            Schedule Service
          </Link>

          <a
            href="tel:+19497687058"
            className="hidden items-center gap-2.5 font-mono text-[17px] tracking-wide text-primary-foreground/85 transition-colors hover:text-primary-foreground xl:flex"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
            (949) 768-7058
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-primary-foreground/40 text-primary-foreground transition-colors hover:border-primary-foreground lg:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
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
                className={({ isActive }) =>
                  cn(
                    "border-b border-primary-foreground/15 py-3 text-sm font-bold text-primary-foreground",
                    isActive ? "underline decoration-2 underline-offset-4" : "opacity-85"
                  )
                }
              >
                {item.label}
              </Link>
            ))}
            <a
              href="tel:+19497687058"
              className="py-4 font-mono text-base tracking-wide text-primary-foreground"
            >
              (949) 768-7058
            </a>
            <Link
              to="/"
              hash="start-request"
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