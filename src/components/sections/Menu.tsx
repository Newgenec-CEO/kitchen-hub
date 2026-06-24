import { DISHES } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function Menu() {
  return (
    <section id="menu" className="px-8 py-24 md:px-16 md:py-36">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <SectionLabel>Текущий сезон</SectionLabel>
            <SectionHeading>Стол этого лета</SectionHeading>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            Меню меняется с сезонами. Это блюда, которыми мы особенно гордимся
            в этом сезоне.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {DISHES.map((dish) => (
            <article
              key={dish.id}
              className="group relative cursor-default overflow-hidden bg-card"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-background">
                <img
                  src={dish.img}
                  alt={dish.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, color-mix(in srgb, var(--background) 60%, transparent) 0%, transparent 60%)",
                  }}
                />
                <span className="absolute top-4 left-4 bg-primary/85 px-3 py-1 text-[0.65rem] uppercase tracking-[0.16em] text-primary-foreground">
                  {dish.tag}
                </span>
              </div>
              <div className="p-5">
                <div className="mb-2 flex items-start justify-between gap-2">
                  <h3 className="font-serif text-base leading-snug font-medium text-foreground">
                    {dish.name}
                  </h3>
                  <span className="shrink-0 text-base font-light text-accent">
                    {dish.price}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {dish.subtitle}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <a
            href="#reserve"
            className="inline-flex items-center gap-3 border-b border-muted-foreground/30 py-3 text-sm uppercase tracking-[0.16em] text-muted-foreground transition-colors duration-200 hover:text-accent"
          >
            Запросить полное сезонное меню
            <span>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}