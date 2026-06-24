import { ADVANTAGES, IMAGES } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function Philosophy() {
  return (
    <section id="philosophy" className="py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-8 md:px-16">
        <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-2 lg:gap-24">
          <div className="relative lg:sticky lg:top-24">
            <div className="relative aspect-[3/4] overflow-hidden bg-background">
              <img
                src={IMAGES.philosophy}
                alt="Шеф-повар тщательно готовит ингредиенты на домашней кухне"
                className="h-full w-full object-cover"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to bottom right, transparent 60%, color-mix(in srgb, var(--background) 40%, transparent) 100%)",
                }}
              />
            </div>
            <div className="absolute -right-6 -bottom-6 hidden max-w-[220px] bg-card px-8 py-6 md:block">
              <p className="font-serif text-[2.4rem] leading-none font-normal text-accent">
                7+
              </p>
              <p className="mt-1 text-xs leading-snug text-muted-foreground">
                лет создаём частные ужины
              </p>
            </div>
          </div>

          <div>
            <SectionLabel className="mb-6">Наша философия</SectionLabel>
            <SectionHeading className="mb-12 text-[clamp(1.8rem,3.5vw,2.8rem)] leading-[1.2]">
              Всё, что даёт ресторан,{" "}
              <em className="font-normal italic">
                без того, что он отнимает.
              </em>
            </SectionHeading>

            <div className="flex flex-col gap-10">
              {ADVANTAGES.map((adv) => (
                <div key={adv.number} className="flex gap-6">
                  <span className="mt-1 shrink-0 font-serif text-[0.7rem] tracking-[0.12em] text-primary">
                    {adv.number}
                  </span>
                  <div>
                    <h3 className="mb-2 font-serif text-[1.05rem] font-medium text-secondary-foreground">
                      {adv.title}
                    </h3>
                    <p className="text-sm leading-relaxed font-light text-muted-foreground">
                      {adv.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}