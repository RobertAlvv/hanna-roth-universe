import { createFileRoute } from "@tanstack/react-router";
import { useT, e } from "@/i18n";
import { socials, contactPlaceholders } from "@/content/site";
import { Section, Label, TextLink } from "@/components/site/Primitives";
import portrait from "@/assets/about-me-hanna.jpg";
import stillDesk from "@/assets/PosterHR.jpg";
import { Instagram, Facebook, Linkedin, BookOpen } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Über mich — Hanna Roth" },
      {
        name: "description",
        content:
          "Biografie, künstlerische Perspektive und persönliche Geschichte der österreichischen Autorin Hanna Roth.",
      },
      { property: "og:title", content: "Über mich — Hanna Roth" },
      {
        property: "og:description",
        content: "Die Geschichte hinter den Büchern von Hanna Roth.",
      },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  const t = useT();

  const getSocialIcon = (label: string) => {
    switch (label) {
      case "Instagram":
        return <Instagram className="w-6 h-6" />;
      case "Facebook":
        return <Facebook className="w-6 h-6" />;
      case "LinkedIn":
        return <Linkedin className="w-6 h-6" />;
      case "Blog":
        return <BookOpen className="w-6 h-6" />;
      default:
        return null;
    }
  };

  return (
    <>
      <Section className="pt-20 pb-16 md:pt-28">
        <div className="grid items-end gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <Label>{t(e("Über mich", "About me"))}</Label>
            <h1 className="mt-8 font-display text-[clamp(2.6rem,7vw,5.5rem)] leading-[0.95] text-primary">
              {t(e("Eine Stimme, kein Lebenslauf", "A voice, not a résumé"))}
            </h1>
            <p className="mt-8 max-w-xl font-display text-2xl leading-snug text-foreground/85">
              {t(
                e(
                  "Schreiben ist für mich im Grunde wie Atmen. Ich lege meine Seele aufs Papier, und danach fühlt sich mein Herz leichter an.",
                  "I write because it is like breathing, really. I put my soul on paper and I've got a lighter heart afterwards.",
                ),
              )}
            </p>
          </div>
          <div>
            <img
              src={portrait}
              alt={t(e("Porträt von Hanna Roth", "Portrait of Hanna Roth"))}
              width={912}
              height={1200}
              className="w-full object-cover"
            />
            <p className="label-caps mt-4 text-[0.6rem] text-muted-foreground">Hanna Roth</p>
          </div>
        </div>
      </Section>

      <Section className="py-16">
        <div className="grid gap-12 border-t border-primary/20 pt-14 lg:grid-cols-[0.35fr_1fr]">
          <Label>{t(e("Kurzbiografie", "Short biography"))}</Label>
          <p className="max-w-3xl font-display text-2xl leading-relaxed text-primary sm:text-3xl">
            {t(
              e(
                "Hanna Roth (geb. 1998 in Linz) studierte Vergleichende Literaturwissenschaft und Kulturwissenschaften in Salzburg. Seit ihrem achten Lebensjahr schreibt sie und erkundet in mehrsprachigen Gedichten, Reflexionen und Erzählungen Themen wie psychische Gesundheit, Natur, Feminismus und Reisen. Zu ihren veröffentlichten Werken zählen „Mirror of the World“ (2024), „Herz gegen Kopf“ (2024) und „In Between Humans“ (2026).",
                "Hanna Roth (b. 1998, Linz) studied Comparative Literature and Cultural Studies in Salzburg. Writing since age eight, she explores mental health, nature, feminism, and travel through multilingual poetry, reflections, and stories. Her published works include Mirror of the world (2024), Herz gegen Kopf (2024), and In between humans (2026).",
              ),
            )}
          </p>
        </div>
      </Section>

      <Section className="py-16">
        <div className="grid gap-12 border-t border-primary/20 pt-14 lg:grid-cols-[0.35fr_1fr]">
          <Label>{t(e("Die längere Geschichte", "The longer story"))}</Label>
          <div className="max-w-3xl space-y-6 text-lg leading-relaxed text-foreground/80">
            <p>
              {t(
                e(
                  "Hanna Roth wurde 1998 in Linz (Österreich) geboren. Sie studierte Vergleichende Literaturwissenschaft und Kulturwissenschaften in Salzburg und liebt mediterrane Länder. Ihr erstes Gedicht schrieb sie im Alter von acht Jahren in ihr Tagebuch. Seitdem verarbeitet sie ihre Gefühle und inneren Konflikte schreibend und teilt ihre Werke mit ihren Leserinnen und Lesern.",
                  "Hanna Roth was born in Linz (Austria) in 1998. She studied Comparative Literature and Cultural Studies in Salzburg and loves Mediterranean countries. Hanna wrote her first poem in her diary at the age of 8. Since then, she has been processing her emotions and inner conflicts through writing and has been sharing her work with her readers for several years.",
                ),
              )}
            </p>
            <p>
              {t(
                e(
                  "Ihre Werke greifen vielfältige Themen auf: psychische Gesundheit, Migration, Kunst, Erwachsenwerden, Feminismus, Studium, Familie und Selbstfürsorge. Zugleich bieten sie Raum, Hannas persönliche Verbundenheit mit der Natur, dem Kochen und dem Reisen auszudrücken. „Mirror of the World“ (2024) und „Herz gegen Kopf“ (2024) erschienen bei Story One Publishing. 2026 veröffentlichte sie ihr jüngstes Werk, „In Between Humans“, bei Tolino Media. Hanna schreibt in mehreren Sprachen Gedichte, Reflexionen, Reportagen und Geschichten. Ihre Bücher sind im Buchhandel erhältlich.",
                  "Her works cover a wide range of topics, including mental health, immigration, art, coming of age topics, feminism, university studies, family, and self-care. Her works also provide the ideal canvas for expressing Hanna's personal connection to nature, cooking, and her travels. To date, 'Mirror of the world' (2024) and 'Herz gegen Kopf' (2024) have been published by Story One Publishing. In 2026, her latest work, 'In between humans,' was published by Tolino Media. Hanna writes poetry, reflections, reportages, and stories in various languages. Her books are widely available in stores.",
                ),
              )}
            </p>
          </div>
        </div>
      </Section>

      <section className="my-16">
        <img
          src={stillDesk}
          alt={t(e("Notizbuch, Tee und getrocknete Blumen", "Notebook, tea and dried flowers"))}
          loading="lazy"
          className="aspect-video w-full object-contain"
        />
      </section>

      <Section className="py-16">
        <div className="grid gap-12 border-t border-primary/20 pt-14 lg:grid-cols-[0.35fr_1fr]">
          <Label>{t(e("Künstlerische Perspektive", "Artistic perspective"))}</Label>
          <div className="max-w-3xl">
            <blockquote className="font-display text-[clamp(1.5rem,3vw,2.35rem)] leading-[1.3] text-primary">
              {t(
                e(
                  "Ich schreibe, seit ich in der Grundschule lesen und schreiben gelernt habe. Davor habe ich meiner Mutter selbst erfundene Geschichten erzählt. Ich lese auch gern laut vor und durfte manchmal eine ganze Deutschstunde lang vorlesen – das konnte ganz schön anstrengend werden. Schreiben war für mich wie eine zweite Natur. Inspiration finde ich überall: in Menschen, Gefühlen, schönen Landschaften, Musik, Essen und geschäftigen Städten.",
                  "I’ve actually been writing ever since I was in elementary school—as soon as I could read and write. Before that, I used to tell my mom stories I’d made up myself. I also enjoy reading aloud and was sometimes allowed to do so for an entire German literature class—which could get pretty tiring at times. Writing was like second nature to me. Inspiration comes from all sorts of places—it could be people, emotions, beautiful landscapes, music, food, bustling cities, and so on.",
                ),
              )}
            </blockquote>
            <p className="mt-8 text-lg leading-relaxed text-foreground/80">
              {t(
                e(
                  "Mein Schreiben sucht keine großen Gesten. Es sucht Genauigkeit, Zärtlichkeit und den Mut, etwas offen zu lassen.",
                  "My writing isn't after grand gestures. It seeks precision, tenderness, and the courage to leave something open.",
                ),
              )}
            </p>
          </div>
        </div>
      </Section>

      <Section className="pb-24">
        <div className="grid gap-12 border-t border-primary/20 pt-14 md:grid-cols-3">
          <div>
            <h2 className="label-caps text-[0.62rem] text-primary">
              {t(e("Soziale Medien", "Social media"))}
            </h2>
            <ul className="mt-6 flex flex-col gap-4">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground/80 hover:text-primary transition-colors"
                    title={s.label}
                  >
                    {getSocialIcon(s.label)}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="label-caps text-[0.62rem] text-primary">{t(e("Kontakt", "Contact"))}</h2>
            <p className="mt-6 text-sm text-foreground/80">{contactPlaceholders.general}</p>
            <TextLink to="/contact" className="mt-6">
              {t(e("Kontaktseite", "Contact page"))}
            </TextLink>
          </div>
          <div>
            <h2 className="label-caps text-[0.62rem] text-primary">{t(e("Blog", "Blog"))}</h2>
            <p className="mt-6 text-sm leading-relaxed text-foreground/80">
              {t(
                e(
                  "Gedanken zwischen den Büchern erscheinen laufend im Blog.",
                  "Thoughts between the books appear regularly on the blog.",
                ),
              )}
            </p>
            <TextLink to="/blog" className="mt-6">
              {t(e("Zum Blog", "To the blog"))}
            </TextLink>
          </div>
        </div>
      </Section>
    </>
  );
}
