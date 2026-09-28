import { Link } from "@tanstack/react-router";
import { Wordmark } from "./Wordmark";
import { LanguageSwitch } from "./LanguageSwitch";
import { NewsletterForm } from "./NewsletterForm";
import { useT, e } from "@/i18n";
import { socials, contactPlaceholders } from "@/content/site";

const columns = [
  {
    heading: e("Entdecken", "Discover"),
    links: [
      { to: "/books", label: e("Bücher", "Books") },
      { to: "/about", label: e("Über mich", "About") },
      { to: "/blog", label: e("Blog", "Blog") },
      { to: "/events", label: e("Veranstaltungen", "Events") },
    ],
  },
  {
    heading: e("Professionell", "Professional"),
    links: [
      { to: "/press", label: e("Presse", "Press") },
      { to: "/wall-of-love", label: e("Leserstimmen", "Wall of Love") },
      { to: "/newsletter", label: e("Rundbrief", "Newsletter") },
      { to: "/contact", label: e("Kontakt", "Contact") },
    ],
  },
] as const;

export function Footer() {
  const t = useT();

  return (
    <footer className="mt-32 border-t border-border bg-muted/40">
      <div className="mx-auto max-w-[92rem] px-6 py-20 md:px-10">
        <div className="grid gap-16 lg:grid-cols-[1.2fr_1fr_1fr_1.4fr]">
          <div>
            <Wordmark size="md" tagline />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {t(
                e(
                  "Autorin, Dichterin und Illustratorin aus Österreich.",
                  "Author, poet and illustrator based in Austria.",
                ),
              )}
            </p>
            <p className="mt-4 text-sm text-muted-foreground">{contactPlaceholders.city}</p>
          </div>

          {columns.map((col) => (
            <nav key={col.heading.en} aria-label={t(col.heading)}>
              <h2 className="label-caps text-[0.65rem] text-primary">{t(col.heading)}</h2>
              <ul className="mt-6 space-y-3">
                {col.links.map((l) => (
                  <li key={l.to}>
                    <Link
                      to={l.to}
                      className="link-underline text-sm text-foreground/80 hover:text-primary"
                    >
                      {t(l.label)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <h2 className="label-caps text-[0.65rem] text-primary">
              {t(e("Rundbrief", "Newsletter"))}
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
              {t(
                e(
                  "Neue Bücher, Lesungen und gelegentliche Worte von Hanna.",
                  "New books, readings and occasional words from Hanna.",
                ),
              )}
            </p>
            <NewsletterForm className="mt-6" compact />
            <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    className="link-underline label-caps text-[0.65rem] text-foreground/70 hover:text-primary"
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-6 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link
              to="/privacy"
              className="label-caps text-[0.62rem] text-muted-foreground hover:text-primary"
            >
              {t(e("Datenschutz", "Privacy Policy"))}
            </Link>
            <Link
              to="/terms"
              className="label-caps text-[0.62rem] text-muted-foreground hover:text-primary"
            >
              {t(e("Nutzungsbedingungen", "Terms of Use"))}
            </Link>
            <span className="label-caps text-[0.62rem] text-muted-foreground">
              © {new Date().getFullYear()} Hanna Roth
            </span>
          </div>
          <LanguageSwitch className="text-muted-foreground" />
        </div>
      </div>
    </footer>
  );
}
