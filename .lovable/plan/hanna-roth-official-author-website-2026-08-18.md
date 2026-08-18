# Hanna Roth — Official Author Website

A high-fidelity, fully navigable editorial website for the author Hanna Roth, built on her brand book: Burgundy Ink (#6E1E22) as the identity accent, Soft Ivory (#F6F1EA) as the dominant background, Muted Sage (#A8B2A1) for secondary editorial details. Quiet, poetic, generous whitespace — a creative universe, not a bookshop.

## Look and feel

- Ivory canvas throughout; burgundy reserved for the wordmark, accents, rules and primary actions; sage for tags, quiet cards, dividers and hover states.
- Typography: an elegant display serif for the "HANNA Roth" wordmark and editorial headlines (evoking the logotype's refined character), paired with a clean geometric sans (League Spartan, the brand's Spartan) for all body and UI text. Two families only.
- Editorial rhythm: asymmetric compositions, oversized imagery, large type scale jumps, thin burgundy hairlines, small caps labels, generous margins.
- Motion: restrained — soft fade/rise on scroll, slow image scale on hover, underline reveals on links. No gradients, glass, or saturated UI colour.

## Pages

All pages get their own route, their own metadata, and are linked through real navigation.

- **Home** — full-bleed editorial hero (author portrait, wordmark, positioning line "Words from the heart", primary CTA to Books, quiet secondary link to her story). Then: a short first-person introduction, featured books in an asymmetric composition, an excerpt/quote moment, From the Blog, upcoming events, a Wall of Love glimpse, newsletter.
- **Books (listing)** — All / by title filter (Mirror of the World, Spiegel der Welt, Herz gegen Kopf, In Between Humans). Large covers, staggered layout, category, one-line description, "Discover" and "Buy" actions.
- **Book detail** — one route per book: hero with cover, title, subtitle, short info, Buy CTA; then description, about the book, an excerpt set as literature, author's note, photo gallery, reviews, and a clear "Where to buy" block with distributor placeholders.
- **About Me** — portrait-led, personal narrative: short introduction, long biography, artistic perspective, social links, contact invitation.
- **Blog** — "From the Blog" cards (image, title, excerpt, date) that clearly lead out to the external blog, with an explicit note that the full writing lives there.
- **Events** — upcoming event cards (date, city, venue, event, description, CTA), a simple month calendar/agenda view, past events, photo gallery of readings and launches in an editorial masonry layout, and a "Book Hanna Roth" section listing readings, talks, interviews and workshops with an inquiry form.
- **Wall of Love** — an experimental, collage-like composition of reader quotes, reviews and press lines in varying scales and alignments, with a few oversized pull-quotes breaking the grid. Not a carousel.
- **Press** — press kit with clearly listed downloadable items (biography, author photos, book covers, logos, press releases) and a media contact block.
- **Contact** — separated tracks: general, press, booking, professional; each with its own contact detail and a single form.
- **Newsletter** — an inline editorial signup section (also embedded on Home and Books), never a popup.
- **Privacy Policy** and **Terms of Use** — structured pages with clearly marked placeholder legal text, plus a discreet cookie notice bar.

## Languages

German is the default; a discreet `DE | EN` switch sits in the header utility area, in the mobile drawer and in the footer. All content on every page is written in both German and English through a shared translation dictionary, so switching is instant and later manual edits are a single-file change per language.

## Navigation

- Desktop: HANNA Roth wordmark left; Books · About Me · Events · Wall of Love · Press centre-right; DE | EN and a Contact link as utility. Transparent over hero imagery, ivory with a hairline once scrolled.
- Mobile: minimal bar with wordmark and menu; full-height ivory drawer with large serif links, language switch and social links.
- Footer: wordmark and tagline, navigation columns, social links, newsletter, language selector, legal links, copyright.

## Imagery

Generated brand-aligned imagery in the ivory/burgundy/sage palette: author portraits, four book covers, reading and event photography, atmospheric editorial textures for section breaks. All content is fictional/placeholder — no real emails, links, prices or dates are invented; contact details and purchase links use clearly marked placeholders.

## Responsive

Designed at 1440 / 768 / 390. Mobile is rethought rather than shrunk: single-column hero with portrait above the type, horizontally scrolled book showcase, stacked event cards, simplified gallery, larger tap targets, reduced type scale steps.

## Accessibility

Contrast-checked burgundy-on-ivory and ivory-on-burgundy pairings, visible focus rings, keyboard-navigable drawer and menus, labelled form fields, semantic headings and landmarks, alt text on all imagery, no colour-only signalling.

## Technical notes

- TanStack Router file routes: `/`, `/books`, `/books/$slug`, `/about`, `/blog`, `/events`, `/wall-of-love`, `/press`, `/contact`, `/newsletter`, `/privacy`, `/terms`. Each leaf defines its own `head()` metadata.
- Brand tokens defined in `src/styles.css` under `@theme inline` (`--color-burgundy`, `--color-ivory`, `--color-sage`, plus mapped semantic tokens); fonts loaded via `<link>` in `__root.tsx`.
- Translations in a typed `src/i18n` dictionary with a React context provider and a `useT()` hook; language persisted in localStorage, read after hydration.
- Book, event, review, press and blog content live in typed data modules so real content can replace placeholders in one place.
- Forms (newsletter, contact, booking) are visual only: client-side validation and a success state, no data sent or stored. No third-party scripts, trackers or popups — keeping the site clean for corporate network filters.
