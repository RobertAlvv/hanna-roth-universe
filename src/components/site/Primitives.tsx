import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Section({
  children,
  className,
  as: Tag = "section",
}: {
  children: ReactNode;
  className?: string;
  as?: "section" | "div";
}) {
  return (
    <Tag className={cn("mx-auto w-full max-w-[92rem] px-6 md:px-10", className)}>{children}</Tag>
  );
}

export function Label({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn("label-caps inline-flex items-center gap-3 text-primary/80", className)}>
      <span aria-hidden className="h-px w-8 bg-primary/40" />
      {children}
    </span>
  );
}

export function PageHeader({
  label,
  title,
  intro,
}: {
  label: string;
  title: string;
  intro?: string;
}) {
  return (
    <Section className="pt-20 pb-14 md:pt-28 md:pb-20">
      <Label>{label}</Label>
      <h1 className="mt-8 max-w-4xl font-display text-[clamp(2.6rem,7vw,5.5rem)] leading-[0.95] text-primary">
        {title}
      </h1>
      {intro ? (
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-foreground/80">{intro}</p>
      ) : null}
    </Section>
  );
}

export function TextLink({
  to,
  children,
  className,
}: {
  to: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      to={to}
      className={cn(
        "link-underline label-caps inline-flex items-center gap-2 text-[0.68rem] text-primary",
        className,
      )}
    >
      {children}
      <span aria-hidden>→</span>
    </Link>
  );
}

export function ButtonLink({
  to,
  children,
  variant = "solid",
  className,
}: {
  to: string;
  children: ReactNode;
  variant?: "solid" | "outline";
  className?: string;
}) {
  return (
    <Link
      to={to}
      className={cn(
        "label-caps inline-flex min-h-11 items-center justify-center px-7 py-3 text-[0.65rem] transition-colors",
        variant === "solid"
          ? "bg-primary text-primary-foreground hover:bg-primary/90"
          : "border border-primary/40 text-primary hover:bg-primary hover:text-primary-foreground",
        className,
      )}
    >
      {children}
    </Link>
  );
}

export function ExternalButton({
  href,
  children,
  variant = "solid",
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline";
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "label-caps inline-flex min-h-11 items-center justify-center px-7 py-3 text-[0.65rem] transition-colors",
        variant === "solid"
          ? "bg-primary text-primary-foreground hover:bg-primary/90"
          : "border border-primary/40 text-primary hover:bg-primary hover:text-primary-foreground",
        className,
      )}
    >
      {children}
    </a>
  );
}
