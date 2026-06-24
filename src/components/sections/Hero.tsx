import { IMAGES } from "@/data/content";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="relative w-full min-h-svh">
      <div className="absolute inset-0 bg-background">
        <img
          src={IMAGES.hero}
          alt="Шеф-повар поливает соусом изысканно поданный стейк"
          className="h-full w-full object-cover opacity-55"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, color-mix(in srgb, var(--background) 72%, transparent) 0%, color-mix(in srgb, var(--background) 30%, transparent) 50%, color-mix(in srgb, var(--background) 70%, transparent) 100%)",
          }}
        />
      </div>

      <div className="relative z-10 flex h-full min-h-svh flex-col justify-end px-6 pb-20 sm:px-8 md:px-20 md:pb-28">
        <div className="max-w-3xl">
          <p className="mb-6 text-xs uppercase tracking-[0.22em] text-accent">
            Частный шеф · Домашняя кухня · С 2018
          </p>
          <h1 className="mb-8 font-serif text-[clamp(2rem,3.5vw+1.125rem,6rem)] font-normal leading-[1.18] text-balance text-foreground sm:leading-[1.12] md:leading-[1.08] lg:leading-[1.05]">
            <span className="block">
              <span className="block md:inline">Изысканная</span>{" "}
              <span className="block md:inline">кухня,</span>
            </span>
            <em className="block text-accent">в вашем доме.</em>
          </h1>
          <p className="mb-12 max-w-lg text-[1.05rem] font-light leading-relaxed text-muted-foreground">
            Мы приносим полный опыт частного ресторана к вашему столу —
            исключительную русско-европейскую кухню, отборные продукты и шефа,
            для которого ваша кухня становится сценой.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Button href="#reserve">Забронировать вечер</Button>
            <Button href="#menu" variant="outline">
              Смотреть меню
            </Button>
          </div>
        </div>

        <div className="absolute right-12 bottom-10 hidden flex-col items-center gap-3 opacity-40 md:flex">
          <span
            className="text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground"
            style={{ writingMode: "vertical-rl" }}
          >
            Листайте
          </span>
          <div
            className="h-16 w-px"
            style={{
              background:
                "linear-gradient(to bottom, var(--muted-foreground), transparent)",
            }}
          />
        </div>
      </div>
    </section>
  );
}