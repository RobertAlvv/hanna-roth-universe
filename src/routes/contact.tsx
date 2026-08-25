import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useT, e } from "@/i18n";
import { contactPlaceholders, socials } from "@/content/site";
import { Section, PageHeader, Label } from "@/components/site/Primitives";
import stillDesk from "@/assets/contact-hanna.jpg";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Kontakt — Hanna Roth" },
      {
        name: "description",
        content:
          "Nachricht an Hanna Roth: für Leserpost, Buchungen, Presseanfragen und Kooperationen.",
      },
      { property: "og:title", content: "Kontakt — Hanna Roth" },
      { property: "og:description", content: "Schreib Hanna Roth eine Nachricht." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const t = useT();
  const [sent, setSent] = useState(false);

  return (
    <>
      <PageHeader
        label={t(e("Kontakt", "Contact"))}
        title={t(e("Schreib mir", "Write to me"))}
        intro={t(
          e(
            "Ob Leserpost, eine Einladung oder eine Frage zu einem Text — ich lese alles selbst.",
            "Whether it's a reader's letter, an invitation or a question about a text — I read everything myself.",
          ),
        )}
      />

      <Section className="pb-24">
        <div className="grid gap-14 border-t border-primary/20 pt-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <form
            className="space-y-8"
            aria-label={t(e("Kontaktformular", "Contact form"))}
            onSubmit={(ev) => {
              ev.preventDefault();
              setSent(true);
            }}
          >
            <div className="grid gap-8 sm:grid-cols-2">
              <div>
                <label htmlFor="c-name" className="label-caps block text-[0.58rem] text-muted-foreground">
                  {t(e("Name", "Name"))}
                </label>
                <input
                  id="c-name"
                  className="mt-2 h-11 w-full border-b border-input bg-transparent text-base focus:border-primary focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="c-mail" className="label-caps block text-[0.58rem] text-muted-foreground">
                  {t(e("E-Mail", "Email"))}
                </label>
                <input
                  id="c-mail"
                  type="email"
                  className="mt-2 h-11 w-full border-b border-input bg-transparent text-base focus:border-primary focus:outline-none"
                />
              </div>
            </div>
            <div>
              <label htmlFor="c-subject" className="label-caps block text-[0.58rem] text-muted-foreground">
                {t(e("Betreff", "Subject"))}
              </label>
              <select
                id="c-subject"
                className="mt-2 h-11 w-full border-b border-input bg-transparent text-base focus:border-primary focus:outline-none"
              >
                <option>{t(e("Leserpost", "Reader's letter"))}</option>
                <option>{t(e("Buchung / Lesung", "Booking / reading"))}</option>
                <option>{t(e("Presse", "Press"))}</option>
                <option>{t(e("Sonstiges", "Something else"))}</option>
              </select>
            </div>
            <div>
              <label htmlFor="c-msg" className="label-caps block text-[0.58rem] text-muted-foreground">
                {t(e("Nachricht", "Message"))}
              </label>
              <textarea
                id="c-msg"
                rows={7}
                className="mt-2 w-full resize-none border-b border-input bg-transparent py-2 text-base focus:border-primary focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="label-caps min-h-11 bg-primary px-10 text-[0.65rem] text-primary-foreground transition-opacity hover:opacity-90"
            >
              {t(e("Nachricht senden", "Send message"))}
            </button>
            <p aria-live="polite" className="text-sm text-foreground/70">
              {sent
                ? t(
                    e(
                      "Danke — in der finalen Website ginge deine Nachricht jetzt direkt an Hanna.",
                      "Thank you — on the final website your message would now go straight to Hanna.",
                    ),
                  )
                : t(
                    e(
                      "Visuelles Mockup: das Formular versendet keine Daten.",
                      "Visual mockup: the form does not send any data.",
                    ),
                  )}
            </p>
          </form>

          <aside>
            <img
              src={stillDesk}
              alt={t(e("Schreibtisch mit Notizbuch", "Desk with notebook"))}
              loading="lazy"
              className="aspect-[4/5] w-full object-cover"
            />
            <div className="mt-10 space-y-8">
              <div>
                <Label>{t(e("Direkt", "Direct"))}</Label>
                <ul className="mt-5 space-y-2 text-sm text-foreground/80">
                  <li>
                    {t(e("Allgemein", "General"))}: {contactPlaceholders.general}
                  </li>
                  <li>
                    {t(e("Buchung", "Booking"))}: {contactPlaceholders.booking}
                  </li>
                  <li>
                    {t(e("Presse", "Press"))}: {contactPlaceholders.press}
                  </li>
                  <li>{contactPlaceholders.city}</li>
                </ul>
              </div>
              <div>
                <Label>{t(e("Folgen", "Follow"))}</Label>
                <ul className="mt-5 space-y-2">
                  {socials.map((s) => (
                    <li key={s.label}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-underline text-sm text-foreground/80 hover:text-primary"
                      >
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
