import { STEPS } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function HowItWorks() {
  return (
    <section id="process" className="px-8 py-24 md:px-16 md:py-36">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16">
          <SectionLabel>Опыт</SectionLabel>
          <SectionHeading>Как проходит вечер</SectionHeading>
        </div>

        <div className="grid grid-cols-1 gap-0 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, index) => (
            <div
              key={step.step}
              className="relative py-10 pr-8 pl-8"
              style={{
                borderLeft:
                  index === 0 ? "1px solid var(--border)" : undefined,
                borderRight: "1px solid var(--border)",
              }}
            >
              <div className="mb-6 font-serif text-5xl leading-none text-primary/20">
                {step.step}
              </div>
              <h3 className="mb-3 font-serif text-[1.1rem] font-medium text-secondary-foreground">
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed font-light text-muted-foreground">
                {step.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}