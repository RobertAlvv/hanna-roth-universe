import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useT, e } from "@/i18n";
import { books } from "@/content/books";
import { Section, PageHeader, TextLink } from "@/components/site/Primitives";
import { NewsletterForm } from "@/components/site/NewsletterForm";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/books/")({
  head: () => ({
    meta: [
      { title: "Bücher — Hanna Roth" },
      {
        name: "description",
        content:
          "Alle Bücher von Hanna Roth: Mirror of the World, Spiegel der Welt, Herz gegen Kopf und In Between Humans.",
      },
      { property: "og:title", content: "Bücher — Hanna Roth" },
      {
        property: "og:description",
        content: "Lyrik, Prosa und illustrierte Bände der Autorin Hanna Roth.",
      },
      { property: "og:url", content: "/books" },
    ],
    links: [{ rel: "canonical", href: "/books" }],
  }),
  component: BooksPage,
});

function BooksPage() {
  const t = useT();
  const [filter, setFilter] = useState<string>("all");

  const filtered = filter === "all" ? books : books.filter((b) => b.slug === filter);

  return (
    <>
      <PageHeader
        label={t(e("Die Bücher", "The books"))}
        title={t(e("Bücher", "Books"))}
        intro={t(
          e(
            "Vier Bände zwischen Lyrik, Prosa und Illustration — auf Deutsch und auf Englisch geschrieben.",
            "Four volumes between poetry, prose and illustration — written in German and in English.",
          ),
        )}
      />

      <Section>
        <div
          className="flex flex-wrap items-center gap-x-7 gap-y-3 border-y border-border py-5"
          role="group"
          aria-label={t(e("Bücher filtern", "Filter books"))}
        >
          <button
            type="button"
            onClick={() => setFilter("all")}
            aria-pressed={filter === "all"}
            className={cn(
              "label-caps text-[0.62rem] transition-opacity",
              filter === "all" ? "text-primary underline underline-offset-4" : "text-muted-foreground",
            )}
          >
            {t(e("Alle", "All"))}
          </button>
          {books.map((b) => (
            <button
              key={b.slug}
              type="button"
              onClick={() => setFilter(b.slug)}
              aria-pressed={filter === b.slug}
              className={cn(
                "label-caps text-[0.62rem] transition-opacity",
                filter === b.slug
                  ? "text-primary underline underline-offset-4"
                  : "text-muted-foreground",
              )}
            >
              {b.title}
            </button>
          ))}
        </div>
      </Section>

      <Section className="py-16 md:py-24">
        <div className="grid gap-x-10 gap-y-16 md:grid-cols-2 md:gap-x-14 md:gap-y-20 lg:gap-x-20">
          {filtered.map((book, i) => (
            <article
              key={book.slug}
              className={cn(
                "mx-auto flex w-full max-w-[18rem] flex-col gap-6",
                i === 1 && "md:translate-y-8",
                i === 2 && "md:translate-y-16",
                i === 3 && "md:translate-y-24",
              )}
            >
              <Link
                to="/books/$slug"
                params={{ slug: book.slug }}
                className="group block aspect-[3/4] w-full overflow-hidden"
              >
                <img
                  src={book.cover}
                  alt={`[BOOK COVER] ${book.title}`}
                  loading="lazy"
                  width={912}
                  height={1200}
                  className={cn(
                    "h-full w-full object-cover mix-blend-multiply transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]",
                    i === 1 && "[clip-path:polygon(7%_5%,84%_2%,98%_6%,98%_93%,91%_98%,11%_100%,5%_92%)]",
                  )}
                />
              </Link>

              <div>
                <p className="label-caps text-[0.6rem] text-muted-foreground">
                  {t(book.category)} · {book.year} · {t(book.language)}
                </p>
                <h2 className="mt-4 font-display text-[clamp(1.8rem,4vw,3rem)] leading-none text-primary">
                  {book.title}
                </h2>
                <p className="mt-2 font-display text-lg italic text-foreground/70">
                  {t(book.subtitle)}
                </p>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-foreground/80">
                  {t(book.short)}
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-4">
                  <Link
                    to="/books/$slug"
                    params={{ slug: book.slug }}
                    className={cn(
                      "label-caps inline-flex min-h-11 items-center border border-primary/40 px-6 text-[0.65rem] text-primary transition-colors hover:bg-primary hover:text-primary-foreground",
                      book.slug === "in-between-humans" && "-translate-y-3",
                    )}
                  >
                    {t(e("Buch entdecken", "Discover the book"))}
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section className="pb-24">
        <div className="grid gap-10 border-t border-primary/20 pt-14 lg:grid-cols-[0.4fr_1fr]">
          <div>
            <h2 className="font-display text-3xl text-primary">
              {t(e("Kein Buch verpassen", "Never miss a book"))}
            </h2>
            <TextLink to="/newsletter" className="mt-6">
              {t(e("Zum Newsletter", "To the newsletter"))}
            </TextLink>
          </div>
          <NewsletterForm />
        </div>
      </Section>
    </>
  );
}
