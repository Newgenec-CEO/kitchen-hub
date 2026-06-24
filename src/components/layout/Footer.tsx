import { BRAND } from "@/data/content";

const FOOTER_LINKS = ["Конфиденциальность", "Условия", "Instagram"] as const;

export function Footer() {
  return (
    <footer className="flex flex-col items-center justify-between gap-6 border-t border-foreground/8 px-8 py-12 md:flex-row md:px-16">
      <span className="font-serif text-[1.1rem] tracking-[0.12em] text-accent">
        {BRAND.name} · {BRAND.tagline}
      </span>
      <p className="text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} {BRAND.name}. Все права защищены. · Создано
        для вечеров, которые хочется помнить.
      </p>
      <div className="flex gap-6">
        {FOOTER_LINKS.map((link) => (
          <a
            key={link}
            href="#"
            className="text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground transition-colors duration-200 hover:text-accent"
          >
            {link}
          </a>
        ))}
      </div>
    </footer>
  );
}