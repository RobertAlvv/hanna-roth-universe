import { createFileRoute } from "@tanstack/react-router";
import { useT, e } from "@/i18n";
import { wallOfLove } from "@/content/site";
import { Section, PageHeader, ButtonLink } from "@/components/site/Primitives";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/wall-of-love")({
  head: () => ({
    meta: [
      { title: "Leserstimmen — Hanna Roth" },
      {
        name: "description",
        content:
          "Stimmen von Leserinnen und Lesern über die Bücher von Hanna Roth — eine Wand aus Zitaten und Zuschriften.",
      },
      { property: "og:title", content: "Leserstimmen — Hanna Roth" },
      {
        property: "og:description",
        content: "Was Leserinnen und Leser über Hanna Roths Bücher sagen.",
      },
      { property: "og:url", content: "/wall-of-love" },
    ],
    links: [{ rel: "canonical", href: "/wall-of-love" }],
  }),
  component: WallPage,
});

const sizeClass = {
  sm: "text-lg sm:text-xl",
  md: "text-2xl sm:text-3xl",
  lg: "font-display text-3xl leading-snug sm:text-4xl",
} as const;

function WallPage() {
  const t = useT();

  return (
    <>
      <PageHeader
        label={t(e("Leserstimmen", "Wall of Love"))}
        title={t(e("Was Leserinnen und Leser sagen", "What readers say"))}
        intro={t(
          e(
            "Zuschriften, Randnotizen und Sätze, die mich erreicht haben. Sie sind der Grund, warum ich weiterschreibe.",
            "Letters, margin notes and sentences that reached me. They are the reason I keep writing.",
          ),
        )}
      />

      <Section className="pb-24">
        <div className="columns-1 gap-6 md:columns-2 lg:columns-3 [&>*]:mb-6 [&>*]:break-inside-avoid">
          {wallOfLove.map((q, i) => (
            <figure
              key={q.text.en}
              className={cn(
                "px-7 py-9",
                i % 3 === 0 && "bg-secondary/50",
                i % 3 === 1 && "border border-primary/15",
                i % 3 === 2 && "bg-primary text-primary-foreground",
              )}
            >
              <blockquote
                className={cn(
                  "leading-snug",
                  sizeClass[q.size],
                  i % 3 === 2 ? "text-primary-foreground" : "text-primary",
                )}
              >
                „{t(q.text)}“
              </blockquote>
              <figcaption
                className={cn(
                  "label-caps mt-6 text-[0.58rem]",
                  i % 3 === 2 ? "text-primary-foreground/70" : "text-muted-foreground",
                )}
              >
                {q.author} — {t(q.role)}
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      <Section className="pb-28">
        <div className="border-t border-primary/20 pt-14 text-center">
          <h2 className="mx-auto max-w-2xl font-display text-[clamp(1.8rem,4vw,3rem)] leading-tight text-primary">
            {t(
              e(
                "Du hast eines meiner Bücher gelesen? Erzähl mir davon.",
                "Have you read one of my books? Tell me about it.",
              ),
            )}
          </h2>
          <ButtonLink to="/contact" className="mt-9">
            {t(e("Nachricht schreiben", "Write a message"))}
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
