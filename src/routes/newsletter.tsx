import { createFileRoute } from "@tanstack/react-router";
import { useT, e } from "@/i18n";
import { Section, PageHeader } from "@/components/site/Primitives";
import { NewsletterForm } from "@/components/site/NewsletterForm";
import texture from "@/assets/newsletter-hanna.jpg";

export const Route = createFileRoute("/newsletter")({
  head: () => ({
    meta: [
      { title: "Newsletter — Hanna Roth" },
      {
        name: "description",
        content:
          "Der Newsletter von Hanna Roth: neue Bücher, Termine und ein Gedicht, das nirgendwo sonst erscheint.",
      },
      { property: "og:title", content: "Newsletter — Hanna Roth" },
      { property: "og:description", content: "Briefe von Hanna Roth, ein paar Mal im Jahr." },
      { property: "og:url", content: "/newsletter" },
    ],
    links: [{ rel: "canonical", href: "/newsletter" }],
  }),
  component: NewsletterPage,
});

function NewsletterPage() {
  const t = useT();

  return (
    <>
      <PageHeader
        label={t(e("Newsletter", "Newsletter"))}
        title={t(e("Ein Brief, ein paar Mal im Jahr", "A letter, a few times a year"))}
        intro={t(
          e(
            "Kein Marketing, keine Wochenroutine. Nur neue Bücher, kommende Lesungen und ein Text, den es sonst nirgends gibt.",
            "No marketing, no weekly routine. Just new books, upcoming readings and a text you won't find anywhere else.",
          ),
        )}
      />

      <Section className="pb-28">
        <div className="grid items-center gap-12 border-t border-primary/20 pt-14 lg:grid-cols-[1fr_0.8fr] lg:gap-20">
          <div>
            <NewsletterForm />
            <p className="mt-8 max-w-lg text-sm leading-relaxed text-muted-foreground">
              {t(
                e(
                  "Die Abmeldung ist jederzeit über den Link am Ende jedes Briefes möglich. Deine Adresse wird nicht weitergegeben.",
                  "You can unsubscribe at any time via the link at the end of every letter. Your address is never shared.",
                ),
              )}
            </p>
          </div>
          <img
            src={texture}
            alt=""
            aria-hidden
            loading="lazy"
            className="aspect-square w-full object-cover"
          />
        </div>
      </Section>
    </>
  );
}
