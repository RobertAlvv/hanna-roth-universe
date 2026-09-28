import { cn } from "@/lib/utils";
import { useT, e } from "@/i18n";

export function Wordmark({
  className,
  tagline = false,
  size = "md",
}: {
  className?: string;
  tagline?: boolean;
  size?: "sm" | "md" | "lg";
}) {
  const t = useT();
  const sizes = {
    sm: "text-lg",
    md: "text-2xl",
    lg: "text-4xl sm:text-5xl",
  } as const;

  return (
    <span className={cn("inline-flex flex-col leading-none text-primary", className)}>
      <span className={cn("font-display tracking-[0.02em]", sizes[size])}>
        <span className="uppercase tracking-[0.18em]">Hanna</span>{" "}
        <span className="italic">Roth</span>
      </span>
      {tagline ? (
        <span className="label-caps mt-2 text-[0.6rem] text-primary/70">
          {t(e("Worte aus dem Herzen", "Words from the heart"))}
        </span>
      ) : null}
    </span>
  );
}
