import { createFileRoute } from "@tanstack/react-router";
import { useT, e } from "@/i18n";
import { contactPlaceholders } from "@/content/site";
import { Section, PageHeader } from "@/components/site/Primitives";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Datenschutz — Hanna Roth" },
      {
        name: "description",
        content: "Datenschutzhinweise zur Website der Autorin Hanna Roth.",
      },
      { property: "og:title", content: "Datenschutz — Hanna Roth" },
      { property: "og:description", content: "Wie auf dieser Website mit Daten umgegangen wird." },
      { property: "og:url", content: "/privacy" },
    ],
    links: [{ rel: "canonical", href: "/privacy" }],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  const t = useT();
  const blocks = [
    {
      h: e("Verantwortlich", "Controller"),
      p: e(
        `Hanna Roth, ${contactPlaceholders.city}. Kontakt: ${contactPlaceholders.general}. [VOLLSTÄNDIGE RECHTSANSCHRIFT]`,
        `Hanna Roth, ${contactPlaceholders.city}. Contact: ${contactPlaceholders.general}. [FULL LEGAL ADDRESS]`,
      ),
    },
    {
      h: e("Formulare", "Forms"),
      p: e(
        "Angaben aus dem Kontakt- und Buchungsformular werden ausschließlich zur Beantwortung der Anfrage verwendet. [AUFBEWAHRUNGSDAUER]",
        "Details submitted through the contact and booking forms are used solely to answer the enquiry. [RETENTION PERIOD]",
      ),
    },
    {
      h: e("Rundbrief", "Newsletter"),
      p: e(
        "Die E-Mail-Adresse wird nur für den Versand des Rundbriefs gespeichert. Eine Abmeldung ist jederzeit möglich. [ANBIETER DES RUNDBRIEFS]",
        "Your email address is stored only for sending the newsletter. You can unsubscribe at any time. [NEWSLETTER PROVIDER]",
      ),
    },
    {
      h: e("Cookies", "Cookies"),
      p: e(
        "Diese Website verwendet nur technisch notwendige Cookies. [ANGABEN ZUR REICHWEITENMESSUNG]",
        "This website uses only technically necessary cookies. [ANALYTICS DETAILS]",
      ),
    },
    {
      h: e("Deine Rechte", "Your rights"),
      p: e(
        "Auskunft, Berichtigung, Löschung, Einschränkung und Widerspruch — melde dich einfach per E-Mail.",
        "Access, rectification, erasure, restriction and objection — simply get in touch by email.",
      ),
    },
  ];

  return (
    <>
      <PageHeader
        label={t(e("Rechtliches", "Legal"))}
        title={t(e("Datenschutz", "Privacy"))}
        intro={t(
          e(
            "Vorläufiger Platzhaltertext — die endgültigen Formulierungen folgen nach rechtlicher Prüfung.",
            "Placeholder text for the mockup — the final wording comes from legal review.",
          ),
        )}
      />
      <Section className="pb-28">
        <div className="max-w-3xl space-y-12 border-t border-primary/20 pt-14">
          {blocks.map((b) => (
            <div key={b.h.en}>
              <h2 className="font-display text-2xl text-primary sm:text-3xl">{t(b.h)}</h2>
              <p className="mt-4 text-lg leading-relaxed text-foreground/80">{t(b.p)}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
