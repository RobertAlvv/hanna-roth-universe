import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Wordmark } from "./Wordmark";
import { LanguageSwitch } from "./LanguageSwitch";
import { useT, e } from "@/i18n";
import { socials } from "@/content/site";
import { cn } from "@/lib/utils";

const nav = [
  { to: "/books", label: e("Bücher", "Books") },
  { to: "/about", label: e("Über mich", "About Me") },
  { to: "/events", label: e("Veranstaltungen", "Events") },
  { to: "/wall-of-love", label: e("Leserstimmen", "Wall of Love") },
  { to: "/press", label: e("Presse", "Press") },
] as const;

export function Header() {
  const t = useT();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-colors duration-500",
        scrolled ? "border-b border-border bg-background/95 backdrop-blur-sm" : "bg-transparent",
      )}
    >
      <div className="mx-auto grid max-w-[92rem] grid-cols-[minmax(0,1fr)_auto] items-center gap-6 px-6 py-5 md:px-10 lg:grid-cols-[auto_1fr_auto]">
        <Link
          to="/"
          className="min-w-0"
          aria-label={t(e("Hanna Roth — Startseite", "Hanna Roth — Home"))}
        >
          <Wordmark size="md" />
        </Link>

        <nav
          className="hidden justify-center lg:flex"
          aria-label={t(e("Hauptnavigation", "Main navigation"))}
        >
          <ul className="flex items-center gap-9">
            {nav.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="link-underline label-caps text-[0.68rem] text-foreground/80 transition-colors hover:text-primary"
                  activeProps={{ className: "text-primary" }}
                >
                  {t(item.label)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-6 lg:flex">
          <LanguageSwitch />
          <span aria-hidden className="h-4 w-px bg-border" />
          <Link
            to="/contact"
            className="label-caps border border-primary/40 px-4 py-2 text-[0.65rem] text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            {t(e("Kontakt", "Contact"))}
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={t(e("Menü öffnen", "Open menu"))}
          className="flex h-11 w-11 items-center justify-center justify-self-end text-primary lg:hidden"
        >
          <Menu className="h-5 w-5" aria-hidden />
        </button>
      </div>

      {open ? (
        <div className="fixed inset-0 z-50 flex flex-col bg-background lg:hidden">
          <div className="flex items-center justify-between px-6 py-5">
            <Wordmark size="md" />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={t(e("Menü schließen", "Close menu"))}
              className="flex h-11 w-11 items-center justify-center text-primary"
            >
              <X className="h-5 w-5" aria-hidden />
            </button>
          </div>

          <nav
            className="flex-1 overflow-y-auto px-6 pt-6"
            aria-label={t(e("Mobile Hauptnavigation", "Mobile navigation"))}
          >
            <ul className="space-y-1">
              {[
                { to: "/", label: e("Startseite", "Home") },
                ...nav,
                { to: "/contact", label: e("Kontakt", "Contact") },
              ].map((item) => (
                <li key={item.to} className="rule-hairline">
                  <Link
                    to={item.to}
                    onClick={() => setOpen(false)}
                    className="block py-5 font-display text-3xl text-primary"
                  >
                    {t(item.label)}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
              {socials.map((s) => (
                <span key={s.label} className="label-caps text-[0.65rem] text-muted-foreground">
                  {s.label} · {s.href}
                </span>
              ))}
            </div>
          </nav>

          <div className="border-t border-border px-6 py-6">
            <LanguageSwitch />
          </div>
        </div>
      ) : null}
    </header>
  );
}
