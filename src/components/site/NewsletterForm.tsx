import { useState, type FormEvent } from "react";
import { useT, e } from "@/i18n";
import { cn } from "@/lib/utils";

export function NewsletterForm({
  className,
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  const t = useT();
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "error" | "done">("idle");

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    setState(valid ? "done" : "error");
  };

  if (state === "done") {
    return (
      <p className={cn("text-sm leading-relaxed text-primary", className)} role="status">
        {t(
          e(
            "Danke. Sobald der Rundbrief eingerichtet ist, erhältst du eine Bestätigung.",
            "Thank you. Once the newsletter is connected you will receive a confirmation.",
          ),
        )}
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className={cn("w-full", className)} noValidate>
      <div className={cn("flex flex-col gap-3", compact ? "" : "sm:flex-row sm:items-end")}>
        <div className="min-w-0 flex-1">
          <label
            htmlFor={compact ? "nl-email-compact" : "nl-email"}
            className="label-caps text-[0.62rem] text-muted-foreground"
          >
            {t(e("Deine E-Mail-Adresse", "Your email address"))}
          </label>
          <input
            id={compact ? "nl-email-compact" : "nl-email"}
            type="email"
            inputMode="email"
            autoComplete="email"
            value={email}
            onChange={(ev) => {
              setEmail(ev.target.value);
              if (state === "error") setState("idle");
            }}
            aria-invalid={state === "error"}
            aria-describedby={state === "error" ? "nl-error" : undefined}
            placeholder="name@beispiel.de"
            className="mt-2 w-full border-b border-primary/30 bg-transparent py-2 text-base text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none"
          />
        </div>
        <button
          type="submit"
          className={cn(
            "label-caps min-h-11 border border-primary px-6 py-3 text-[0.65rem] text-primary transition-colors hover:bg-primary hover:text-primary-foreground",
            compact ? "self-start" : "",
          )}
        >
          {t(e("Abonnieren", "Subscribe"))}
        </button>
      </div>
      {state === "error" ? (
        <p id="nl-error" className="mt-3 text-sm text-destructive">
          {t(
            e("Bitte gib eine gültige E-Mail-Adresse ein.", "Please enter a valid email address."),
          )}
        </p>
      ) : null}
    </form>
  );
}
