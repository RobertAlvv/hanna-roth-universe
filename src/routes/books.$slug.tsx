import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useT, e } from "@/i18n";
import { books, getBook } from "@/content/books";
import { gallery, retailers } from "@/content/site";
import { Section, Label, TextLink } from "@/components/site/Primitives";

export const Route = createFileRoute("/books/$slug")({
  loader: ({ params }) => {
    const book = getBook(params.slug);
    if (!book) throw notFound();
    return { title: book.title, short: book.short.en };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) {
      return { meta: [{ title: "Buch nicht gefunden — Hanna Roth" }, { name: "robots", content: "noindex" }] };
    }
    const title = `${loaderData.title} — Hanna Roth`;
    return {
      meta: [
        { title },
        { name: "description", content: loaderData.short },
        { property: "og:title", content: title },
        { property: "og:description", content: loaderData.short },
        { property: "og:type", content: "book" },
        { property: "og:url", content: `/books/${params.slug}` },
      ],
      links: [{ rel: "canonical", href: `/books/${params.slug}` }],
    };
  },
  component: BookDetail,
});

function BookDetail() {
  const t = useT();
  const { slug } = Route.useParams();
  const book = getBook(slug)!;
  const others = books.filter((b) => b.slug !== slug);

  return (
    <>
      <Section className="pt-16 pb-20 md:pt-24 md:pb-28">
        <Link
          to="/books"
          className="link-underline label-caps text-[0.62rem] text-muted-foreground hover:text-primary"
        >
          ← {t(e("Alle Bücher", "All books"))}
        </Link>

        <div className="mt-12 grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <img
            src={book.cover}
            alt={`[BOOK COVER] ${book.title}`}
            width={912}
            height={1200}
            className="w-full object-cover"
          />
          <div>
            <p className="label-caps text-[0.6rem] text-muted-foreground">
              {t(book.category)} · {book.year} · {t(book.language)}
            </p>
            <h1 className="mt-5 font-display text-[clamp(2.6rem,7vw,5.5rem)] leading-[0.95] text-primary">
              {book.title}
            </h1>
            <p className="mt-4 font-display text-2xl italic text-foreground/70">{t(book.subtitle)}</p>
            <p className="mt-8 max-w-xl whitespace-pre-line text-lg leading-relaxed text-foreground/80">{t(book.short)}</p>
            <a
              href={
                book.slug === "herz-gegen-kopf"
                  ? "https://www.amazon.de/Herz-gegen-Kopf-Life-Story/dp/3711560113"
                  : book.slug === "mirror-of-the-world"
                    ? "https://www.amazon.de/Spiegel-Mirror-World-Espejo-mundo/dp/3711525342"
                    : book.slug === "spiegel-der-welt"
                      ? "https://www.amazon.de/Spiegel-Welt-Life-Story-story-one/dp/3711527191"
                      : book.slug === "in-between-humans"
                        ? "https://www.amazon.de/Zwischenmenschlich-Schnipsel-Zwanziger-Hanna-Roth/dp/3819455094"
                      : "[AMAZON BOOK LINK]"
              }
              target="_blank"
              rel="noopener noreferrer"
              className="label-caps mt-10 inline-flex min-h-11 items-center bg-primary px-8 text-[0.65rem] text-primary-foreground transition-opacity hover:opacity-90"
            >
              {t(e("Buch kaufen", "Buy book"))}
            </a>
          </div>
        </div>
      </Section>

      <Section className="pb-20">
        <div className="grid gap-12 border-t border-primary/20 pt-14 lg:grid-cols-[0.35fr_1fr]">
          <Label>{t(e("Über das Buch", "About the book"))}</Label>
          <div className="max-w-3xl space-y-6 text-lg leading-relaxed text-foreground/80">
            <p>{t(book.description)}</p>
            <p>{t(book.about)}</p>
          </div>
        </div>
      </Section>

      <section className="bg-secondary/40 py-24 md:py-32">
        <div className="mx-auto max-w-3xl px-6 text-center md:px-10">
          <p className="label-caps text-[0.62rem] text-primary/70">{t(e("Leseprobe", "Excerpt"))}</p>
          <blockquote className="mt-8 whitespace-pre-line font-display text-[clamp(1.6rem,3.5vw,2.6rem)] leading-[1.35] text-primary">
            {t(book.excerpt)}
          </blockquote>
        </div>
      </section>

      <Section className="py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.35fr_1fr]">
          <Label>{t(e("Anmerkung der Autorin", "Author's note"))}</Label>
          <p className="max-w-2xl font-display text-2xl leading-relaxed text-foreground/85 sm:text-3xl">
            {t(book.note)}
          </p>
        </div>
      </Section>

      <Section className="pb-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.slice(0, 3).map((img) => (
            <img
              key={img.alt.en}
              src={img.src}
              alt={t(img.alt)}
              loading="lazy"
              className="aspect-[4/5] w-full object-cover"
            />
          ))}
        </div>
      </Section>

      <Section className="pb-20">
        <div className="grid gap-12 border-t border-primary/20 pt-14 lg:grid-cols-[0.35fr_1fr]">
          <Label>{t(e("Stimmen", "Reviews"))}</Label>
          <ul className="max-w-3xl space-y-10">
            {book.reviews.map((r) => (
              <li key={r.source + r.quote.en}>
                <blockquote className="font-display text-2xl leading-snug text-primary sm:text-3xl">
                  „{t(r.quote)}“
                </blockquote>
                <p className="label-caps mt-4 text-[0.6rem] text-muted-foreground">{r.source}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section className="pb-24">
        <div className="bg-muted px-8 py-14 md:px-14">
          <h2 className="font-display text-3xl text-primary sm:text-4xl">
            {t(e("Wo du das Buch bekommst", "Where to buy the book"))}
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-foreground/80">
            {t(
              e(
                "Das Buch ist über den Handel und direkt bei der Autorin erhältlich.",
                "The book is available through retailers and directly from the author.",
              ),
            )}
          </p>
          <ul className="mt-8 flex flex-wrap gap-4">
            {book.slug === "herz-gegen-kopf" ||
            book.slug === "mirror-of-the-world" ||
            book.slug === "spiegel-der-welt" ||
            book.slug === "in-between-humans" ? (
              <li>
                <a
                  href={
                    book.slug === "herz-gegen-kopf"
                      ? "https://www.amazon.de/Herz-gegen-Kopf-Life-Story/dp/3711560113"
                      : book.slug === "mirror-of-the-world"
                        ? "https://www.amazon.de/Spiegel-Mirror-World-Espejo-mundo/dp/3711525342"
                        : book.slug === "spiegel-der-welt"
                          ? "https://www.amazon.de/Spiegel-Welt-Life-Story-story-one/dp/3711527191"
                          : "https://www.amazon.de/Zwischenmenschlich-Schnipsel-Zwanziger-Hanna-Roth/dp/3819455094"
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="label-caps inline-flex min-h-11 items-center border border-primary/40 px-6 text-[0.62rem] text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                >
                  {t(e("Amazon", "Amazon"))}
                </a>
              </li>
            ) : (
              retailers.map((r) => (
                <li key={r.en}>
                  <a
                    href="[AMAZON BOOK LINK]"
                    className="label-caps inline-flex min-h-11 items-center border border-primary/40 px-6 text-[0.62rem] text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                  >
                    {t(r)}
                  </a>
                </li>
              ))
            )}
          </ul>
        </div>
      </Section>

      <Section className="pb-24">
        <div className="grid gap-10 border-t border-primary/20 pt-14 lg:grid-cols-[0.35fr_1fr]">
          <Label>{t(e("Weiterlesen", "Read on"))}</Label>
          <div className="grid gap-10 sm:grid-cols-3">
            {others.map((b) => (
              <Link key={b.slug} to="/books/$slug" params={{ slug: b.slug }} className="group">
                <div className="overflow-hidden bg-muted">
                  <img
                    src={b.cover}
                    alt={`[BOOK COVER] ${b.title}`}
                    loading="lazy"
                    className="w-full object-cover transition-transform duration-[1200ms] group-hover:scale-[1.03]"
                  />
                </div>
                <h3 className="mt-4 font-display text-xl text-primary">{b.title}</h3>
              </Link>
            ))}
          </div>
        </div>
        <TextLink to="/books" className="mt-12">
          {t(e("Alle Bücher ansehen", "See all books"))}
        </TextLink>
      </Section>
    </>
  );
}
