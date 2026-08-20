import { createFileRoute } from "@tanstack/react-router";
import { useT, e } from "@/i18n";
import { pressKit, contactPlaceholders } from "@/content/site";
import { Section, PageHeader, Label } from "@/components/site/Primitives";
import portrait from "@/assets/portrait-hanna.jpg";

export const Route = createFileRoute("/press")({
  head: () => ({
    meta: [
      { title: "Presse — Hanna Roth" },
      {
        name: "description",
        content:
          "Pressebereich von Hanna Roth: Biografie, Autorinnenfotos, Buchcover und Pressemitteilungen zum Download.",
      },
      { property: "og:title", content: "Presse — Hanna Roth" },
      { property: "og:description", content: "Pressematerial und Kontakt für Medienanfragen." },
      { property: "og:url", content: "/press" },
    ],
    links: [{ rel: "canonical", href: "/press" }],
  }),
  component: PressPage,
});

function PressPage() {
  const t = useT();

  return (
    <>
      <PageHeader
        label={t(e("Presse", "Press"))}
        title={t(e("Pressebereich", "Press area"))}
        intro={t(
          e(
            "Material für Redaktionen, Veranstalterinnen und Buchhandlungen. Alle Dateien dürfen im Zusammenhang mit einer Berichterstattung verwendet werden.",
            "Material for editors, hosts and bookshops. All files may be used in connection with editorial coverage.",
          ),
        )}
      />

      <Section className="pb-20">
        <div className="grid gap-12 border-t border-primary/20 pt-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <Label>{t(e("Downloads", "Downloads"))}</Label>
            <ul className="mt-10">
              {pressKit.map((item) => (
                <li key={item.title.en} className="border-t border-border">
                  <a
                    href="[PRESS DOWNLOAD]"
                    className="group flex min-h-16 items-center justify-between gap-6 py-5"
                  >
                    <span className="font-display text-xl text-primary sm:text-2xl">
                      {t(item.title)}
                    </span>
                    <span className="label-caps shrink-0 text-[0.58rem] text-muted-foreground group-hover:text-primary">
                      {item.format} ↓
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <img
              src={portrait}
              alt={t(e("Pressefoto von Hanna Roth", "Press photo of Hanna Roth"))}
              className="w-full object-cover"
              loading="lazy"
            />
            <p className="label-caps mt-4 text-[0.58rem] text-muted-foreground">
              [PRESS PHOTO] · © [PHOTOGRAPHER]
            </p>
          </div>
        </div>
      </Section>

      <Section className="pb-20">
        <div className="grid gap-12 border-t border-primary/20 pt-14 lg:grid-cols-[0.35fr_1fr]">
          <Label>{t(e("Kurzbiografie", "Short bio"))}</Label>
          <div className="max-w-3xl space-y-6 text-lg leading-relaxed text-foreground/80">
            <p>
              {t(
                e(
                  "Hanna Roth (geb. [YEAR]) ist Autorin, Dichterin und Illustratorin. Sie veröffentlicht auf Deutsch und Englisch und verbindet in ihren Büchern Lyrik, Prosa und eigene Zeichnungen.",
                  "Hanna Roth (b. [YEAR]) is an author, poet and illustrator. She publishes in German and English and combines poetry, prose and her own drawings in her books.",
                ),
              )}
            </p>
            <p>
              {t(
                e(
                  "Bisher erschienen: Mirror of the World, Spiegel der Welt, Herz gegen Kopf und In Between Humans. Sie lebt und arbeitet in [CITY], Österreich.",
                  "Published to date: Mirror of the World, Spiegel der Welt, Herz gegen Kopf and In Between Humans. She lives and works in [CITY], Austria.",
                ),
              )}
            </p>
          </div>
        </div>
      </Section>

      <Section className="pb-28">
        <div className="bg-muted px-8 py-14 md:px-14">
          <h2 className="font-display text-3xl text-primary sm:text-4xl">
            {t(e("Presseanfragen", "Press enquiries"))}
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-foreground/80">
            {t(
              e(
                "Für Interviews, Rezensionsexemplare und weitere Materialien.",
                "For interviews, review copies and further material.",
              ),
            )}
          </p>
          <p className="label-caps mt-8 text-[0.62rem] text-primary">{contactPlaceholders.press}</p>
        </div>
      </Section>
    </>
  );
}
