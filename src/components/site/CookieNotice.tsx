import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useT, e } from "@/i18n";

const KEY = "hanna-roth-cookie-choice";

export function CookieNotice() {
  const t = useT();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!window.localStorage.getItem(KEY)) setVisible(true);
  }, []);

  const decide = (choice: "essential" | "all") => {
    window.localStorage.setItem(KEY, choice);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label={t(e("Cookie-Hinweis", "Cookie notice"))}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/98 backdrop-blur-sm"
    >
      <div className="mx-auto flex max-w-[92rem] flex-col gap-4 px-6 py-5 md:flex-row md:items-center md:justify-between md:px-10">
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
          {t(
            e(
              "Diese Seite verwendet ausschließlich notwendige Cookies. Es werden keine Tracking- oder Werbedienste eingesetzt.",
              "This site uses strictly necessary cookies only. No tracking or advertising services are used.",
            ),
          )}{" "}
          <Link to="/privacy" className="link-underline text-primary">
            {t(e("Datenschutz", "Privacy Policy"))}
          </Link>
        </p>
        <div className="flex shrink-0 gap-3">
          <button
            type="button"
            onClick={() => decide("essential")}
            className="label-caps min-h-11 border border-primary/40 px-5 text-[0.62rem] text-primary transition-colors hover:bg-muted"
          >
            {t(e("Nur notwendige", "Essential only"))}
          </button>
          <button
            type="button"
            onClick={() => decide("all")}
            className="label-caps min-h-11 bg-primary px-5 text-[0.62rem] text-primary-foreground transition-opacity hover:opacity-90"
          >
            {t(e("Verstanden", "Understood"))}
          </button>
        </div>
      </div>
    </div>
  );
}
