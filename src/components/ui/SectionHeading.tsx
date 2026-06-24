import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  children: React.ReactNode;
  className?: string;
  as?: "h1" | "h2" | "h3";
};

export function SectionHeading({
  children,
  className,
  as: Tag = "h2",
}: SectionHeadingProps) {
  return (
    <Tag
      className={cn(
        "font-serif text-[clamp(2rem,4vw,3.2rem)] font-normal leading-[1.15] text-foreground",
        className,
      )}
    >
      {children}
    </Tag>
  );
}