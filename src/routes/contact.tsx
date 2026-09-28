import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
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
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);

  async function handleSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    setSent(false);
    setFailed(false);
    setSending(true);

    const form = ev.currentTarget;
    const data = new FormData(form);
    data.append(
      "_subject",
      `${t(e("Kontaktformular", "Contact form"))}: ${data.get("subject") ?? ""}`,
    );
    data.append("_captcha", "false");

    try {
      const response = await fetch("https://formsubmit.co/ajax/hannaroth8@gmail.com", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });

      const result = (await response.json()) as { success?: boolean };
      if (!response.ok || result.success === false)
        throw new Error("Contact form submission failed");

      form.reset();
      setSent(true);
    } catch {
      setFailed(true);
    } finally {
      setSending(false);
    }
  }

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
            onSubmit={handleSubmit}
          >
            <div className="grid gap-8 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="c-name"
                  className="label-caps block text-[0.58rem] text-muted-foreground"
                >
                  {t(e("Name", "Name"))}
                </label>
                <input
                  id="c-name"
                  name="name"
                  required
                  className="mt-2 h-11 w-full border-b border-input bg-transparent text-base focus:border-primary focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="c-mail"
                  className="label-caps block text-[0.58rem] text-muted-foreground"
                >
                  {t(e("E-Mail", "Email"))}
                </label>
                <input
                  id="c-mail"
                  name="email"
                  type="email"
                  required
                  className="mt-2 h-11 w-full border-b border-input bg-transparent text-base focus:border-primary focus:outline-none"
                />
              </div>
            </div>
            <div>
              <label
                htmlFor="c-subject"
                className="label-caps block text-[0.58rem] text-muted-foreground"
              >
                {t(e("Betreff", "Subject"))}
              </label>
              <select
                id="c-subject"
                name="subject"
                className="mt-2 h-11 w-full border-b border-input bg-transparent text-base focus:border-primary focus:outline-none"
              >
                <option>{t(e("Leserpost", "Reader's letter"))}</option>
                <option>{t(e("Buchung / Lesung", "Booking / reading"))}</option>
                <option>{t(e("Presse", "Press"))}</option>
                <option>{t(e("Sonstiges", "Something else"))}</option>
              </select>
            </div>
            <div>
              <label
                htmlFor="c-msg"
                className="label-caps block text-[0.58rem] text-muted-foreground"
              >
                {t(e("Nachricht", "Message"))}
              </label>
              <textarea
                id="c-msg"
                name="message"
                rows={7}
                required
                className="mt-2 w-full resize-none border-b border-input bg-transparent py-2 text-base focus:border-primary focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={sending}
              className="label-caps min-h-11 bg-primary px-10 text-[0.65rem] text-primary-foreground transition-opacity hover:opacity-90"
            >
              {sending
                ? t(e("Wird gesendet ...", "Sending ..."))
                : t(e("Nachricht senden", "Send message"))}
            </button>
            <p aria-live="polite" className="text-sm text-foreground/70">
              {failed
                ? t(
                    e(
                      "Die Nachricht konnte nicht gesendet werden. Bitte versuche es später erneut.",
                      "The message could not be sent. Please try again later.",
                    ),
                  )
                : sent
                  ? t(
                      e(
                        "Danke — deine Nachricht wurde gesendet.",
                        "Thank you — your message has been sent.",
                      ),
                    )
                  : null}
            </p>
          </form>

          <aside>
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src={stillDesk}
                alt={t(e("Schreibtisch mit Notizbuch", "Desk with notebook"))}
                loading="lazy"
                className="h-full w-full origin-top scale-[1.1] object-cover object-top"
              />
            </div>
            <div className="mt-10 space-y-8">
              <div>
                <Label>{t(e("Direkt", "Direct"))}</Label>
                <ul className="mt-5 space-y-2 text-sm text-foreground/80">
                  <li>
                    {t(e("Allgemein", "General"))}: {contactPlaceholders.general}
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
