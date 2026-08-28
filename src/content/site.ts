import { e, type Entry } from "@/i18n";
import eventReading from "@/assets/event-reading.jpg";
import eventLaunch from "@/assets/event-launch.jpg";
import stillDesk from "@/assets/still-desk.jpg";
import portrait from "@/assets/portrait-hanna.jpg";
import heroHanna from "@/assets/foto-principal-hanna.jpg";
import biographyPdf from "@/press_content/Hanna_Roth_About_Me_Combined.pdf";

export const BLOG_URL = "https://irgendwannmalnewyork.blogspot.com/";

export const contactPlaceholders = {
  general: "hannaroth8@gmail.com",
  press: "hannaroth8@gmail.com",
  booking: "[BOOKING EMAIL]",
  city: "",
};

export const socials = [
  { label: "Instagram", href: "https://www.instagram.com/hannaroth.author/" },
  { label: "Facebook", href: "https://www.facebook.com/hanna.roth.355/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/hanna-roth-090b23347/" },
  { label: "Blog", href: BLOG_URL },
];

export type EventItem = {
  iso: string;
  date: Entry;
  day: string;
  month: Entry;
  city: string;
  venue: string;
  title: Entry;
  description: Entry;
  kind: Entry;
};

export const upcomingEvents: EventItem[] = [
  {
    iso: "2026-09-12",
    date: e("12. September 2026", "12 September 2026"),
    day: "12",
    month: e("Sep", "Sep"),
    city: "Wien",
    venue: "[VENUE]",
    title: e("Lesung: Spiegel der Welt", "Reading: Spiegel der Welt"),
    description: e(
      "Ein Abend mit Gedichten aus dem neuen Band, gefolgt von einem Gespräch mit dem Publikum.",
      "An evening of poems from the new collection, followed by a conversation with the audience.",
    ),
    kind: e("Lesung", "Reading"),
  },
  {
    iso: "2026-09-26",
    date: e("26. September 2026", "26 September 2026"),
    day: "26",
    month: e("Sep", "Sep"),
    city: "Graz",
    venue: "[VENUE]",
    title: e("Buchpräsentation: In Between Humans", "Book Launch: In Between Humans"),
    description: e(
      "Präsentation des illustrierten Bandes mit einer kleinen Ausstellung der Originalzeichnungen.",
      "Presentation of the illustrated volume with a small exhibition of the original drawings.",
    ),
    kind: e("Buchpräsentation", "Book launch"),
  },
  {
    iso: "2026-10-10",
    date: e("10. Oktober 2026", "10 October 2026"),
    day: "10",
    month: e("Okt", "Oct"),
    city: "Salzburg",
    venue: "[VENUE]",
    title: e("Workshop: Schreiben aus der Stille", "Workshop: Writing from Silence"),
    description: e(
      "Ein halbtägiger Schreibworkshop für zwölf Teilnehmende. Anmeldung über die Veranstalterin.",
      "A half-day writing workshop for twelve participants. Registration through the host venue.",
    ),
    kind: e("Workshop", "Workshop"),
  },
  {
    iso: "2026-10-24",
    date: e("24. Oktober 2026", "24 October 2026"),
    day: "24",
    month: e("Okt", "Oct"),
    city: "Linz",
    venue: "[VENUE]",
    title: e("Lesung & Gespräch: Herz gegen Kopf", "Reading & Talk: Herz gegen Kopf"),
    description: e(
      "Texte über Entscheidungen, gefolgt von einem Gespräch über das Schreiben zwischen zwei Sprachen.",
      "Texts about decisions, followed by a conversation on writing between two languages.",
    ),
    kind: e("Lesung", "Reading"),
  },
];

export const pastEvents: EventItem[] = [
  {
    iso: "2026-05-14",
    date: e("14. Mai 2026", "14 May 2026"),
    day: "14",
    month: e("Mai", "May"),
    city: "Wien",
    venue: "[VENUE]",
    title: e("Literaturfestival — Podiumsgespräch", "Literature Festival — Panel"),
    description: e(
      "Gespräch über Mehrsprachigkeit in der zeitgenössischen Lyrik.",
      "A conversation about multilingualism in contemporary poetry.",
    ),
    kind: e("Gespräch", "Talk"),
  },
  {
    iso: "2026-03-08",
    date: e("8. März 2026", "8 March 2026"),
    day: "08",
    month: e("Mär", "Mar"),
    city: "Innsbruck",
    venue: "[VENUE]",
    title: e("Lesung im Buchladen", "Bookshop Reading"),
    description: e(
      "Ein Abend bei Kerzenlicht mit Texten aus Herz gegen Kopf.",
      "A candlelit evening with texts from Herz gegen Kopf.",
    ),
    kind: e("Lesung", "Reading"),
  },
];


export const bookingFormats: Entry[] = [
  e("Lesungen", "Readings"),
  e("Literarische Veranstaltungen", "Literary events"),
  e("Vorträge & Gespräche", "Talks & conversations"),
  e("Interviews", "Interviews"),
  e("Schreibworkshops", "Writing workshops"),
  e("Weitere professionelle Auftritte", "Other professional appearances"),
];

export const gallery = [
  { src: eventReading, alt: e("Lesung in einer Buchhandlung", "Reading in a bookshop"), span: "tall" },
  { src: stillDesk, alt: e("Notizbuch und Tee auf Leinen", "Notebook and tea on linen"), span: "wide" },
  { src: eventLaunch, alt: e("Buchpräsentation am Abend", "Book launch in the evening"), span: "tall" },
  { src: portrait, alt: e("Porträt von Hanna Roth", "Portrait of Hanna Roth"), span: "normal" },
  { src: heroHanna, alt: e("Hanna Roth am Fenster", "Hanna Roth by the window"), span: "wide" },
];

export type Quote = { text: Entry; author: string; role: Entry; size: "sm" | "md" | "lg" };

export const wallOfLove: Quote[] = [
  {
    text: e(
      "Ich habe dieses Buch in einer Nacht gelesen und danach lange nicht geschlafen. Im guten Sinn.",
      "I read this book in one night and did not sleep for a long time afterwards. In the good way.",
    ),
    author: "[READER]",
    role: e("Leserin", "Reader"),
    size: "lg",
  },
  {
    text: e(
      "Ihre Gedichte klingen wie ein Brief, den jemand nur für mich geschrieben hat.",
      "Her poems sound like a letter someone wrote only for me.",
    ),
    author: "[READER]",
    role: e("Leser", "Reader"),
    size: "md",
  },
  {
    text: e("Zart, aber nie harmlos.", "Tender, but never harmless."),
    author: "[PUBLICATION]",
    role: e("Rezension", "Review"),
    size: "sm",
  },
  {
    text: e(
      "Bei der Lesung war es so still, dass man das Papier hören konnte.",
      "At the reading it was so quiet you could hear the paper.",
    ),
    author: "[ATTENDEE]",
    role: e("Veranstaltungsgast", "Event guest"),
    size: "md",
  },
  {
    text: e(
      "Ich verschenke ihre Bücher an alle, die gerade nicht wissen, wie sie etwas sagen sollen.",
      "I give her books to everyone who doesn't know how to say something right now.",
    ),
    author: "[READER]",
    role: e("Leserin", "Reader"),
    size: "lg",
  },
  {
    text: e("Eine der leisesten und klarsten Stimmen ihrer Generation.", "One of the quietest and clearest voices of her generation."),
    author: "[REVIEWER]",
    role: e("Kritik", "Criticism"),
    size: "md",
  },
  {
    text: e("Ich habe geweint. In der Straßenbahn.", "I cried. On the tram."),
    author: "[READER]",
    role: e("Leserin", "Reader"),
    size: "sm",
  },
  {
    text: e(
      "Worte, die nichts beweisen wollen — und gerade deshalb bleiben.",
      "Words that want to prove nothing — and stay precisely because of that.",
    ),
    author: "[PUBLICATION]",
    role: e("Rezension", "Review"),
    size: "md",
  },
];

export const blogPosts = [
  {
    image: stillDesk,
    date: "[DATE]",
    title: e("Über das Schreiben am Morgen", "On writing in the morning"),
    excerpt: e(
      "Warum die ersten dreißig Minuten des Tages die ehrlichsten sind — und was passiert, wenn man sie nicht verteidigt.",
      "Why the first thirty minutes of the day are the most honest — and what happens when you don't defend them.",
    ),
  },
  {
    image: eventReading,
    date: "[DATE]",
    title: e("Notizen von einer Lesereise", "Notes from a reading tour"),
    excerpt: e(
      "Kleine Städte, kalte Bahnhöfe, und Menschen, die nach der Lesung noch bleiben.",
      "Small towns, cold stations, and people who stay behind after the reading.",
    ),
  },
  {
    image: eventLaunch,
    date: "[DATE]",
    title: e("Was ein Buch mit einem macht", "What a book does to you"),
    excerpt: e(
      "Über den Moment, in dem ein Text nicht mehr mir gehört, sondern den Leserinnen und Lesern.",
      "On the moment a text stops being mine and belongs to its readers.",
    ),
  },
];

export const pressKit = [
  {
    title: e("Autorinnenbiografie (kurz & lang)", "Author biography (short & long)"),
    format: "PDF · 318.21 KB",
    href: biographyPdf,
    download: "Hanna_Roth_About_Me_Combined.pdf",
  },
  {
    title: e("Autorinnenfotos, druckfähig", "Author photographs, print-ready"),
    format: "ZIP · 0.02 KB",
    href: "/Author%20Photograph.zip",
    download: "Author Photograph.zip",
  },
  { title: e("Buchcover in hoher Auflösung", "Book covers in high resolution"), format: "ZIP · [SIZE]" },
  {
    title: e("Logo & Wortmarke", "Logo & wordmark"),
    format: "ZIP · 0.02 KB",
    href: "/logo-wordmark.zip",
    download: "logo-wordmark.zip",
  },
  {
    title: e("Pressemitteilungen", "Press releases"),
    format: "ZIP · 26.39 MB",
    href: "/press-releases.zip",
    download: "press-releases.zip",
  },
  {
    title: e("Vollständiges Presskit", "Complete press kit"),
    format: "ZIP · 41.64 MB",
    href: "/complete-press-kit.zip",
    download: "complete-press-kit.zip",
  },
];

export const retailers: Entry[] = [
  e("Amazon", "Amazon"),
  e("Autorinnenseite", "Author page"),
  e("Buchhandlung vor Ort", "Local bookshop"),
];
