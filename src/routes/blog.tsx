import { createFileRoute } from "@tanstack/react-router";
import { useT, e } from "@/i18n";
import { blogPosts, BLOG_URL } from "@/content/site";
import { Section, PageHeader } from "@/components/site/Primitives";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog — Hanna Roth" },
      {
        name: "description",
        content:
          "Gedanken, Notizen und Beobachtungen von Hanna Roth. Die vollständigen Beiträge erscheinen auf ihrem Blog.",
      },
      { property: "og:title", content: "Blog — Hanna Roth" },
      { property: "og:description", content: "Texte zwischen den Büchern von Hanna Roth." },
      { property: "og:url", content: "/blog" },
    ],
    links: [{ rel: "canonical", href: "/blog" }],
  }),
  component: BlogPage,
});

function BlogPage() {
  const t = useT();

  return (
    <>
      <PageHeader
        label={t(e("Aus dem Blog", "From the blog"))}
        title={t(e("Gedanken zwischen den Büchern", "Thoughts between the books"))}
        intro={t(
          e(
            "Der vollständige Blog von Hanna Roth lebt außerhalb dieser Seite. Hier findest du eine Auswahl — weiterlesen kannst du direkt im Blog.",
            "Hanna Roth's full blog lives outside this website. Here you'll find a selection — you can read on directly on the blog.",
          ),
        )}
      />

      <Section className="pb-8">
        <a
          href={BLOG_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="label-caps inline-flex min-h-11 items-center border border-primary/40 px-6 text-[0.65rem] text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
        >
          {t(e("Blog öffnen", "Open the blog"))} ↗
        </a>
      </Section>

      <Section className="py-16 md:py-24">
        <ul className="space-y-16">
          {blogPosts.map((post, i) => (
            <li
              key={post.title.en}
              className="grid gap-8 border-t border-border pt-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16"
            >
              <img
                src={post.image}
                alt=""
                aria-hidden
                loading="lazy"
                className={`aspect-[4/3] w-full object-cover ${i % 2 ? "lg:order-2" : ""}`}
              />
              <div>
                <p className="label-caps text-[0.6rem] text-muted-foreground">{t(post.date)}</p>
                <h2 className="mt-4 font-display text-[clamp(1.8rem,4vw,3rem)] leading-tight text-primary">
                  {t(post.title)}
                </h2>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-foreground/80">
                  {t(post.excerpt)}
                </p>
                <a
                  href={post.href ?? BLOG_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline label-caps mt-7 inline-block text-[0.65rem] text-primary"
                >
                  {t(e("Weiterlesen im Blog", "Read more on the blog"))} ↗
                </a>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section className="pb-24">
        <p className="max-w-2xl border-t border-primary/20 pt-8 text-sm leading-relaxed text-muted-foreground">
          {t(
            e(
              "Hinweis: Die vollständigen Beiträge werden auf einer externen Blog-Plattform veröffentlicht. Mit dem Klick auf „Weiterlesen“ verlässt du diese Website.",
              "Note: full posts are published on an external blog platform. Clicking “read more” takes you away from this website.",
            ),
          )}
        </p>
      </Section>
    </>
  );
}
