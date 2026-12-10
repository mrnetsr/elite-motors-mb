import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Image } from "@/components/ui/image";

const LOGO =
  "https://base44.app/api/apps/6afb995f762d71e4f1d5cfa4/files/mp/public/6afb995f762d71e4f1d5cfa4/eda91a2e4_elite-motors-logo.png";

const NAV = [
  { label: "Services", href: "#services" },
  { label: "Why Elite", href: "#why-elite" },
  { label: "Reviews", href: "#reviews" },
  { label: "Visit", href: "#visit" },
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
    <header
      className={cn(
        "site-header sticky top-0 z-50 w-full transition-shadow duration-300",
        scrolled && "shadow-sm"
      )}
    >
      <div className="elite-container flex h-24 items-center justify-between gap-6 lg:h-28">
        <a href="#top" className="flex flex-none items-center">
          <Image
            src={LOGO}
            alt="Elite Motors Inc."
            fittingType="fit"
            className="h-14 w-auto mix-blend-screen lg:h-[4.5rem]"
          />
        </a>

        <nav className="hidden items-center gap-9 lg:flex" aria-label="Primary">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[15px] font-medium text-primary-foreground/85 transition-colors hover:text-primary-foreground lg:text-[17px]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4 sm:gap-6 lg:gap-9">
          <a
            href="#booking"
            className="hidden rounded-full bg-background px-7 py-3.5 text-[15px] font-semibold tracking-wide text-primary transition-colors hover:bg-background/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background sm:inline-flex lg:px-8 lg:text-[17px]"
          >
            Book Service
          </a>
          <a
            href="tel:+19497687058"
            className="hidden items-center gap-2.5 font-mono text-[17px] tracking-wide text-primary-foreground/85 transition-colors hover:text-primary-foreground sm:flex lg:text-[23px]"
          >
            <Phone className="h-6 w-6" aria-hidden="true" />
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
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-primary-foreground/15 py-3 text-sm font-medium text-primary-foreground/85 hover:text-primary-foreground"
              >
                {item.label}
              </a>
            ))}
            <a
              href="tel:+19497687058"
              className="py-4 font-mono text-base tracking-wide text-primary-foreground"
            >
              (949) 768-7058
            </a>
            <a
              href="#booking"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-full bg-background px-5 py-3 text-sm font-semibold text-primary"
            >
              Book Service Appointment
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}