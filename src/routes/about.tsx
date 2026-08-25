import { createFileRoute } from "@tanstack/react-router";
import { useT, e } from "@/i18n";
import { socials, contactPlaceholders } from "@/content/site";
import { Section, Label, TextLink } from "@/components/site/Primitives";
import portrait from "@/assets/about-me-hanna.jpg";
import stillDesk from "@/assets/still-desk.jpg";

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
                  "Ich bin Hanna. Ich schreibe, weil mir das Zuhören leichter fällt als das Erklären.",
                  "I am Hanna. I write because listening comes to me more easily than explaining.",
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
            <p className="label-caps mt-4 text-[0.6rem] text-muted-foreground">[AUTHOR PHOTO]</p>
          </div>
        </div>
      </Section>

      <Section className="py-16">
        <div className="grid gap-12 border-t border-primary/20 pt-14 lg:grid-cols-[0.35fr_1fr]">
          <Label>{t(e("Kurzbiografie", "Short biography"))}</Label>
          <p className="max-w-3xl font-display text-2xl leading-relaxed text-primary sm:text-3xl">
            {t(
              e(
                "Hanna Roth ist Autorin, Dichterin und Illustratorin aus Österreich. Sie schreibt auf Deutsch und Englisch, zeichnet in Tusche und Aquarell und liest ihre Texte regelmäßig vor Publikum.",
                "Hanna Roth is an author, poet and illustrator based in Austria. She writes in German and English, draws in ink and watercolour, and regularly reads her texts to an audience.",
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
                  "Aufgewachsen zwischen Stadt und Land, begann ich früh, Sätze zu sammeln — auf Zetteln, Rändern, Rückseiten von Fahrkarten. Ich habe lange nicht gewusst, dass daraus Bücher werden könnten.",
                  "Growing up between the city and the countryside, I began collecting sentences early on — on scraps, margins, the backs of tickets. For a long time I did not know that books could grow out of them.",
                ),
              )}
            </p>
            <p>
              {t(
                e(
                  "Die ersten Gedichte entstanden nachts, die ersten Zeichnungen als Ausweg, wenn Worte zu laut wurden. Heute gehören beide zusammen: Ich schreibe eine Zeile und zeichne, was sie verschweigt.",
                  "The first poems came at night, the first drawings as a way out when words grew too loud. Today the two belong together: I write a line and draw what it leaves unsaid.",
                ),
              )}
            </p>
            <p>
              {t(
                e(
                  "Seit einigen Jahren lese ich in Buchhandlungen, Bibliotheken und kleinen Sälen. Das Schönste daran ist nicht das Lesen, sondern das, was danach passiert: die Gespräche mit Menschen, die etwas wiedererkannt haben.",
                  "For some years now I have been reading in bookshops, libraries and small halls. The best part is not the reading but what happens afterwards: the conversations with people who recognised something.",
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
          className="h-[45vh] w-full object-cover md:h-[65vh]"
        />
      </section>

      <Section className="py-16">
        <div className="grid gap-12 border-t border-primary/20 pt-14 lg:grid-cols-[0.35fr_1fr]">
          <Label>{t(e("Künstlerische Perspektive", "Artistic perspective"))}</Label>
          <div className="max-w-3xl">
            <blockquote className="font-display text-[clamp(1.8rem,4vw,3rem)] leading-[1.25] text-primary">
              {t(
                e(
                  "„Ich glaube an das Kleine: an einen Satz, der jemanden am Abend begleitet.“",
                  "\u201cI believe in the small things: in one sentence that keeps someone company in the evening.\u201d",
                ),
              )}
            </blockquote>
            <p className="mt-8 text-lg leading-relaxed text-foreground/80">
              {t(
                e(
                  "Mein Schreiben sucht keine großen Gesten. Es sucht Genauigkeit, Zärtlichkeit und den Mut, etwas offen zu lassen.",
                  "My writing is not looking for grand gestures. It is looking for precision, tenderness, and the courage to leave something open.",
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
              {t(e("Social Media", "Social media"))}
            </h2>
            <ul className="mt-6 space-y-3">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline text-sm text-foreground/80 hover:text-primary"
                  >
                    {s.label} — {s.href}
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
