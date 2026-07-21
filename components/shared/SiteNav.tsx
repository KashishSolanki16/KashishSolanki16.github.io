"use client";

import { useEffect, useState } from "react";
import { navItems, profile } from "@/lib/content";

type Variant = "bold" | "warm";

const theme: Record<
  Variant,
  {
    bar: string;
    brand: string;
    link: string;
    cta: string;
    sheet: string;
    sheetLink: string;
    burger: string;
  }
> = {
  bold: {
    bar: "bg-white/70 ring-1 ring-black/5 backdrop-blur-md",
    brand: "font-display font-bold text-neutral-900",
    link: "text-neutral-600 hover:text-neutral-900",
    cta: "bg-neutral-900 text-white hover:bg-neutral-700",
    sheet: "bg-white ring-1 ring-black/5",
    sheetLink: "text-neutral-800 hover:text-fuchsia-600",
    burger: "text-neutral-900",
  },
  warm: {
    bar: "bg-warm-bg/80 ring-1 ring-warm-ink/10 backdrop-blur-md",
    brand: "font-serif font-semibold text-warm-ink",
    link: "text-warm-ink/70 hover:text-warm-clay",
    cta: "bg-warm-clay text-warm-bg hover:bg-warm-ink",
    sheet: "bg-warm-bg ring-1 ring-warm-ink/10",
    sheetLink: "text-warm-ink hover:text-warm-clay",
    burger: "text-warm-ink",
  },
};

export function SiteNav({ variant }: { variant: Variant }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const t = theme[variant];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile sheet is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-3 sm:px-6">
      <nav
        className={`mx-auto flex max-w-5xl items-center justify-between rounded-full px-4 py-2.5 transition-all sm:px-5 ${
          scrolled ? t.bar + " shadow-sm" : ""
        }`}
      >
        <a href="#top" className={`text-lg ${t.brand}`}>
          {profile.name}
          <span className={variant === "bold" ? "text-fuchsia-500" : "text-warm-clay"}>.</span>
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`text-sm font-medium transition-colors ${t.link}`}
            >
              {item.label}
            </a>
          ))}
          <a
            href={`mailto:${profile.email}`}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${t.cta}`}
          >
            Get in touch
          </a>
        </div>

        {/* Mobile burger */}
        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className={`md:hidden ${t.burger}`}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? (
              <>
                <line x1="6" y1="6" x2="18" y2="18" />
                <line x1="18" y1="6" x2="6" y2="18" />
              </>
            ) : (
              <>
                <line x1="3" y1="7" x2="21" y2="7" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="17" x2="21" y2="17" />
              </>
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile sheet */}
      {open && (
        <div className="mt-2 md:hidden">
          <div className={`mx-auto max-w-5xl rounded-3xl p-4 shadow-lg ${t.sheet}`}>
            <div className="flex flex-col">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  className={`border-b border-black/5 py-3 text-lg font-medium last:border-0 ${t.sheetLink}`}
                >
                  {item.label}
                </a>
              ))}
              <a
                href={`mailto:${profile.email}`}
                onClick={() => setOpen(false)}
                className={`mt-3 rounded-full px-4 py-3 text-center text-sm font-semibold ${t.cta}`}
              >
                Get in touch
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
