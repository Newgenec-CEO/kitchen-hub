import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "outline" | "ghost";

type ButtonProps = React.ComponentPropsWithoutRef<"a"> & {
  variant?: ButtonVariant;
};

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-primary-foreground hover:bg-accent hover:text-accent-foreground",
  outline:
    "border border-foreground/25 text-secondary-foreground hover:border-primary/50 hover:text-accent",
  ghost:
    "text-muted-foreground border-b border-muted-foreground/30 hover:border-accent/50 hover:text-accent",
};

export function Button({
  variant = "primary",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <a
      className={cn(
        "inline-flex items-center justify-center px-8 py-4 text-sm uppercase tracking-[0.14em] transition-all duration-300",
        variants[variant],
        className,
      )}
      {...props}
    >
      {children}
    </a>
  );
}