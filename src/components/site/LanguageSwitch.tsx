import { useLang } from "@/i18n";
import { cn } from "@/lib/utils";

export function LanguageSwitch({ className }: { className?: string }) {
  const { lang, setLang } = useLang();

  return (
    <div
      className={cn("label-caps flex items-center gap-2 text-[0.65rem]", className)}
      role="group"
      aria-label={lang === "de" ? "Sprache wählen" : "Choose language"}
    >
      {(["de", "en"] as const).map((code, i) => (
        <span key={code} className="flex items-center gap-2">
          {i === 1 ? <span aria-hidden className="opacity-40">|</span> : null}
          <button
            type="button"
            onClick={() => setLang(code)}
            aria-current={lang === code ? "true" : undefined}
            className={cn(
              "px-0.5 transition-opacity hover:opacity-100",
              lang === code ? "opacity-100 underline underline-offset-4" : "opacity-55",
            )}
          >
            {code.toUpperCase()}
          </button>
        </span>
      ))}
    </div>
  );
}
