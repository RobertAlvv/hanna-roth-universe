import { createFileRoute } from "@tanstack/react-router";
import { useT, e } from "@/i18n";
import { contactPlaceholders } from "@/content/site";
import { Section, PageHeader } from "@/components/site/Primitives";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Impressum — Hanna Roth" },
      {
        name: "description",
        content: "Impressum und rechtliche Angaben zur Website der Autorin Hanna Roth.",
      },
      { property: "og:title", content: "Impressum — Hanna Roth" },
      { property: "og:description", content: "Rechtliche Angaben zur Website von Hanna Roth." },
      { property: "og:url", content: "/terms" },
    ],
    links: [{ rel: "canonical", href: "/terms" }],
  }),
  component: TermsPage,
});

function TermsPage() {
  const t = useT();
  const blocks = [
    {
      h: e("Medieninhaberin", "Site owner"),
      p: e(
        `Hanna Roth — ${t0("Autorin, Dichterin, Illustratorin")}. ${contactPlaceholders.city}. [FULL LEGAL ADDRESS] · ${contactPlaceholders.general}`,
        `Hanna Roth — author, poet, illustrator. ${contactPlaceholders.city}. [FULL LEGAL ADDRESS] · ${contactPlaceholders.general}`,
      ),
    },
    {
      h: e("Urheberrecht", "Copyright"),
      p: e(
        "Alle Texte, Gedichte und Illustrationen auf dieser Website sind urheberrechtlich geschützt. Eine Verwendung ist nur mit schriftlicher Zustimmung zulässig.",
        "All texts, poems and illustrations on this website are protected by copyright. Any use requires written permission.",
      ),
    },
    {
      h: e("Bildnachweis", "Image credits"),
      p: e(
        "Autorinnenfotos: © [PHOTOGRAPHER]. Illustrationen: © Hanna Roth. Weitere Motive: [IMAGE CREDITS].",
        "Author photographs: © [PHOTOGRAPHER]. Illustrations: © Hanna Roth. Further imagery: [IMAGE CREDITS].",
      ),
    },
    {
      h: e("Haftung für Links", "Liability for links"),
      p: e(
        "Für Inhalte externer Websites, auf die verlinkt wird, wird keine Haftung übernommen.",
        "No liability is accepted for the content of external websites that are linked to.",
      ),
    },
  ];

  return (
    <>
      <PageHeader
        label={t(e("Rechtliches", "Legal"))}
        title={t(e("Impressum", "Legal notice"))}
        intro={t(
          e(
            "Platzhalterangaben für das Mockup — die endgültigen Daten werden vor dem Livegang ergänzt.",
            "Placeholder details for the mockup — final information will be added before launch.",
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

function t0(s: string) {
  return s;
}
