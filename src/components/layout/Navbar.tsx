import { useState } from "react";
import { BRAND, NAV_ITEMS } from "@/data/content";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [navOpen, setNavOpen] = useState(false);

  return (
    <>
      <header
        className="fixed top-0 right-0 left-0 z-50 flex items-center justify-between px-8 py-5 md:px-16"
        style={{
          background:
            "linear-gradient(to bottom, color-mix(in srgb, var(--background) 92%, transparent) 0%, transparent 100%)",
        }}
      >
        <a href="#" className="flex items-center gap-3">
          <span className="font-serif text-xl uppercase tracking-[0.18em] text-accent">
            {BRAND.name}
          </span>
          <span className="hidden text-xs uppercase tracking-[0.22em] text-foreground/50 sm:block">
            {BRAND.tagline}
          </span>
        </a>

        <nav className="hidden items-center gap-10 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[0.7rem] uppercase tracking-[0.16em] text-muted-foreground transition-colors duration-200 hover:text-accent"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#reserve"
          className="hidden items-center gap-2 border border-primary/60 px-6 py-2.5 text-xs uppercase tracking-[0.16em] text-accent transition-all duration-300 hover:border-accent hover:bg-primary hover:text-primary-foreground md:inline-flex"
        >
          Забронировать вечер
        </a>

        <button
          type="button"
          className="p-2 md:hidden"
          onClick={() => setNavOpen((open) => !open)}
          aria-label="Открыть меню"
          aria-expanded={navOpen}
        >
          <div className="flex w-6 flex-col gap-1.5">
            <span
              className={cn(
                "block h-px w-full bg-foreground/60 transition-all",
                navOpen && "translate-y-[5px] rotate-45",
              )}
            />
            <span
              className={cn(
                "block h-px w-full bg-foreground/60 transition-all",
                navOpen && "opacity-0",
              )}
            />
            <span
              className={cn(
                "block h-px w-full bg-foreground/60 transition-all",
                navOpen && "-translate-y-[5px] -rotate-45",
              )}
            />
          </div>
        </button>
      </header>

      {navOpen && (
        <div
          className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-8"
          style={{
            background: "color-mix(in srgb, var(--background) 97%, transparent)",
          }}
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setNavOpen(false)}
              className="font-serif text-2xl uppercase tracking-widest text-foreground"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </>
  );
}