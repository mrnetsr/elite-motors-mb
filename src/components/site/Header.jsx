import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { cn } from "@/lib/utils";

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
        "sticky top-0 z-50 w-full bg-background transition-shadow duration-300",
        scrolled ? "border-b border-border shadow-sm" : "border-b border-border/70"
      )}
    >
      <div className="elite-container flex h-16 items-center justify-between gap-6 lg:h-20">
        <a href="#top" className="group flex items-baseline gap-2.5">
          <span className="font-heading text-[15px] font-semibold uppercase tracking-[0.2em] text-foreground">
            Elite Motors
          </span>
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground sm:inline">
            Inc.
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[13px] font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-4">
          <a
            href="tel:+19497687058"
            className="hidden items-center gap-2 font-mono text-xs tracking-wide text-foreground/70 transition-colors hover:text-primary sm:flex"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            (949) 768-7058
          </a>
          <a
            href="#booking"
            className="hidden rounded-full bg-primary px-5 py-2.5 text-[13px] font-semibold tracking-wide text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:inline-flex"
          >
            Book Service
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-primary hover:text-primary lg:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-nav" className="border-t border-border bg-background lg:hidden">
          <nav className="elite-container flex flex-col py-4" aria-label="Mobile">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-border/70 py-3 text-sm font-medium text-foreground/80 hover:text-primary"
              >
                {item.label}
              </a>
            ))}
            <a
              href="tel:+19497687058"
              className="py-4 font-mono text-sm tracking-wide text-foreground"
            >
              (949) 768-7058
            </a>
            <a
              href="#booking"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
            >
              Book Service Appointment
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}