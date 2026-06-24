import { IMAGES } from "@/data/content";

export function AtmosphereBreak() {
  return (
    <div
      className="relative overflow-hidden"
      style={{ height: "50vh", minHeight: "320px" }}
    >
      <img
        src={IMAGES.atmosphere}
        alt="Элегантно накрытый обеденный стол с бокалами и свечами"
        className="h-full w-full object-cover opacity-60"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to right, color-mix(in srgb, var(--background) 80%, transparent) 0%, color-mix(in srgb, var(--background) 20%, transparent) 50%, color-mix(in srgb, var(--background) 80%, transparent) 100%)",
        }}
      />
      <div className="absolute inset-0 flex items-center justify-center px-8">
        <blockquote className="max-w-2xl text-center font-serif text-[clamp(1.2rem,3vw,2rem)] leading-normal font-normal text-foreground italic">
          «За столом время замедляется, и всё важное оказывается в пределах
          досягаемости.»
        </blockquote>
      </div>
    </div>
  );
}