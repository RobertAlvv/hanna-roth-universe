import { createFileRoute, Link } from "@tanstack/react-router";
import { useT, e } from "@/i18n";
import { books } from "@/content/books";
import { blogPosts, upcomingEvents, wallOfLove, BLOG_URL } from "@/content/site";
import { Section, Label, TextLink, ButtonLink } from "@/components/site/Primitives";
import { NewsletterForm } from "@/components/site/NewsletterForm";
import { Wordmark } from "@/components/site/Wordmark";
import heroHanna from "@/assets/foto-principal-hanna.jpg";
import stillDesk from "@/assets/still-desk.jpg";
import texture from "@/assets/texture-paper.jpg";
import feedMirror from "@/assets/feed-mirror-transparent.png";
import feedSpiegel from "@/assets/feed-spiegel-transparent.png";
import feedHerz from "@/assets/feed-herz-transparent.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Hanna Roth — Worte aus dem Herzen" },
      {
        name: "description",
        content:
          "Hanna Roth ist Autorin, Dichterin und Illustratorin aus Österreich. Bücher, Lesungen, Texte und ihr kreatives Universum.",
      },
      { property: "og:title", content: "Hanna Roth — Worte aus dem Herzen" },
      {
        property: "og:description",
        content: "Bücher, Lesungen und Worte der österreichischen Autorin Hanna Roth.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

function Home() {
  const t = useT();
  const featured = books.slice(0, 3).map((book, index) => ({
    ...book,
    cover: [feedMirror, feedSpiegel, feedHerz][index],
  }));

  return (
    <>
      {/* Hero */}
      <section className="relative -mt-[5.5rem] pt-[5.5rem]">
        <div className="mx-auto grid max-w-[92rem] items-end gap-10 px-6 pt-14 pb-16 md:px-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16 lg:pt-24 lg:pb-28">
          <div className="rise-in">
            <Label>{t(e("Autorin · Dichterin · Künstlerin", "author, poet, artist"))}</Label>
            <h1 className="mt-8 font-display text-[clamp(3rem,9vw,7rem)] leading-[0.9] text-primary">
              <span className="uppercase tracking-[0.06em]">Hanna</span>
              <br />
              <span className="italic">Roth</span>
            </h1>
            <p className="mt-8 max-w-md font-display text-2xl leading-snug text-foreground/85 sm:text-3xl">
              {t(
                e(
                  "Worte für das, was zwischen uns liegt — leise, genau und aus dem Herzen.",
                  "Words for what lies between us — quiet, precise, and from the heart.",
                ),
              )}
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <ButtonLink to="/books">
                {t(e("Die Bücher entdecken", "Discover the books"))}
              </ButtonLink>
              <TextLink to="/about">{t(e("Ihre Geschichte lesen", "Read her story"))}</TextLink>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[3/2] overflow-hidden">
              <img
                src={heroHanna}
                alt={t(
                  e(
                    "Hanna Roth am Fenster mit Notizbuch",
                    "Hanna Roth by the window with a notebook",
                  ),
                )}
                width={1600}
                height={1104}
                className="h-full w-full object-cover object-top"
              />
            </div>
            <p className="label-caps mt-4 text-[0.6rem] text-muted-foreground">
              [Hanna Roth] — {t(e("Salzburg, Österreich", "Salzburg, Austria"))}
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <Section className="py-20 md:py-28">
        <div className="grid gap-12 border-t border-primary/20 pt-14 lg:grid-cols-[0.4fr_1fr]">
          <Label>{t(e("Kurz gesagt", "In short"))}</Label>
          <div className="max-w-3xl">
            <p className="font-display text-3xl leading-[1.25] text-primary sm:text-4xl">
              {t(
                e(
                  "„Hanna Roth ist nicht nur ein Name, sondern eine Stimme.“",
                  "\u201cHanna Roth is not just a name, but a voice.\u201d",
                ),
              )}
            </p>
            <p className="mt-8 text-lg leading-relaxed text-foreground/80">
              {t(
                e(
                  "In meinen Büchern geht es um Gefühle, das Menschsein, das Aufwachsen als Mädchen, Familie und Liebe – kurz: um das, woraus das Leben und die Liebe gemacht sind.",
                  "My books are about feelings, about humanity, about girlhood, family, and love - in short, about what life and love are made of",
                ),
              )}
            </p>
            <TextLink to="/about" className="mt-8">
              {t(e("Über mich", "About me"))}
            </TextLink>
          </div>
        </div>
      </Section>

      {/* Books */}
      <Section className="py-8 md:py-16">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Label>{t(e("Die Bücher", "The books"))}</Label>
            <h2 className="mt-6 font-display text-[clamp(2.2rem,5vw,4rem)] leading-tight text-primary">
              {t(e("Vier Bücher, eine Stimme", "Four books, one mind"))}
            </h2>
          </div>
          <TextLink to="/books">{t(e("Alle Bücher", "All books"))}</TextLink>
        </div>

        <div className="mt-16 grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((book, i) => (
            <article
              key={book.slug}
              className={i === 1 ? "sm:mt-16" : i === 2 ? "lg:mt-32" : undefined}
            >
              <Link to="/books/$slug" params={{ slug: book.slug }} className="group block">
                <div className="overflow-hidden bg-muted">
                  <img
                    src={book.cover}
                    alt={t(e(`Buchcover: ${book.title}`, `Book cover: ${book.title}`))}
                    loading="lazy"
                    width={912}
                    height={1200}
                    className="block h-auto w-full object-contain"
                  />
                </div>
                <p className="label-caps mt-6 text-[0.6rem] text-muted-foreground">
                  {t(book.category)}
                </p>
                <h3 className="mt-3 font-display text-3xl text-primary">{book.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-foreground/75">{t(book.short)}</p>
              </Link>
            </article>
          ))}
        </div>
      </Section>

      {/* Excerpt moment */}
      <section className="relative mt-28 overflow-hidden">
        <img
          src={texture}
          alt=""
          aria-hidden
          loading="lazy"
          width={1600}
          height={704}
          className="absolute inset-0 h-full w-full object-cover opacity-70"
        />
        <div className="relative mx-auto max-w-4xl px-6 py-28 text-center md:px-10 md:py-36">
          <blockquote className="font-display text-[clamp(1.8rem,4vw,3rem)] leading-[1.25] text-primary">
            {t(
              e(
                "Es kommt immer darauf an, dass wir achtsam und freundlich mit uns selbst, mit anderen und mit der Natur umgehen.",
                "It always matters if we treat ourselves, others, or nature carefully and kindly.",
              ),
            )}
          </blockquote>
          <p className="label-caps mt-8 text-[0.62rem] text-primary/70">
            {t(e("aus Herz gegen Kopf", "From Herz gegen Kopf"))}
          </p>
        </div>
      </section>

      {/* Blog */}
      <Section className="py-24 md:py-32">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Label>{t(e("Aus dem Blog", "From the blog"))}</Label>
            <h2 className="mt-6 font-display text-[clamp(2rem,4.5vw,3.4rem)] text-primary">
              {t(e("Gedanken zwischen den Büchern", "Thoughts between the books"))}
            </h2>
          </div>
          <TextLink to="/blog">{t(e("Zum Blog", "To the blog"))}</TextLink>
        </div>

        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {blogPosts.map((post) => (
            <article key={post.title.en} className="group">
              <div className="overflow-hidden bg-muted">
                <img
                  src={post.image}
                  alt=""
                  aria-hidden
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-[1200ms] group-hover:scale-[1.03]"
                />
              </div>
              <p className="label-caps mt-5 text-[0.6rem] text-muted-foreground">{t(post.date)}</p>
              <h3 className="mt-3 font-display text-2xl text-primary">{t(post.title)}</h3>
              <p className="mt-3 text-sm leading-relaxed text-foreground/75">{t(post.excerpt)}</p>
              <a
                href={post.href ?? BLOG_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline label-caps mt-5 inline-block text-[0.62rem] text-primary"
              >
                {t(e("Weiterlesen", "Read more"))} →
              </a>
            </article>
          ))}
        </div>
      </Section>

      {/* Events */}
      <Section className="py-8">
        <div className="grid gap-12 border-t border-primary/20 pt-14 lg:grid-cols-[0.4fr_1fr]">
          <div>
            <Label>{t(e("Veranstaltungen", "Events"))}</Label>
            <h2 className="mt-6 font-display text-3xl text-primary sm:text-4xl">
              {t(e("Kommende Lesungen", "Upcoming readings"))}
            </h2>
            <TextLink to="/events" className="mt-8">
              {t(e("Alle Termine", "All dates"))}
            </TextLink>
          </div>
          <ul className="divide-y divide-border border-t border-border">
            {upcomingEvents.slice(0, 3).map((ev) => (
              <li key={ev.iso} className="grid gap-3 py-7 sm:grid-cols-[8rem_1fr] sm:gap-8">
                <p className="label-caps text-[0.62rem] text-primary/80">{t(ev.date)}</p>
                <div>
                  <h3 className="font-display text-2xl text-primary">{t(ev.title)}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {ev.city} · {ev.venue} · {t(ev.kind)}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Wall of love glimpse */}
      <Section className="py-24 md:py-32">
        <Label>{t(e("Leserstimmen", "The Wall of Love"))}</Label>
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {wallOfLove.slice(0, 3).map((q) => (
            <figure key={q.author + q.text.en} className="border-t border-primary/20 pt-6">
              <blockquote className="font-display text-2xl leading-snug text-primary">
                {t(q.text)}
              </blockquote>
              <figcaption className="label-caps mt-6 text-[0.6rem] text-muted-foreground">
                {q.author} · {t(q.role)}
              </figcaption>
            </figure>
          ))}
        </div>
        <TextLink to="/wall-of-love" className="mt-12">
          {t(e("Mehr Stimmen", "More voices"))}
        </TextLink>
      </Section>

      {/* Newsletter */}
      <Section className="pb-24">
        <div className="grid items-center gap-12 bg-secondary/50 px-8 py-16 md:px-14 lg:grid-cols-[1fr_1fr]">
          <div>
            <Wordmark size="sm" />
            <h2 className="mt-6 font-display text-[clamp(2rem,4vw,3rem)] leading-tight text-primary">
              {t(e("In Verbindung bleiben", "Stay connected"))}
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-foreground/80">
              {t(
                e(
                  "Neue Bücher, Lesungen, Gedanken und gelegentliche Worte von Hanna.",
                  "New books, readings, thoughts and occasional words from Hanna.",
                ),
              )}
            </p>
          </div>
          <div>
            <img
              src={stillDesk}
              alt=""
              aria-hidden
              loading="lazy"
              className="mb-8 aspect-[16/9] w-full object-cover lg:hidden"
            />
            <NewsletterForm />
          </div>
        </div>
      </Section>
    </>
  );
}


//