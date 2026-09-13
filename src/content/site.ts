import { e, type Entry } from "@/i18n";
import eventReading from "@/assets/hanna1.jpg";
import eventLaunch from "@/assets/hanna3.jpg";
import stillDesk from "@/assets/hanna2.jpg";
import portrait from "@/assets/about-me-hanna.jpg";
import heroHanna from "@/assets/foto-principal-hanna.jpg";
import biographyPdf from "@/press_content/Hanna_Roth_About_Me_Combined.pdf";
import coverBooksZip from "@/press_content/COVER-BOOKS.zip?url";

export const BLOG_URL = "https://irgendwannmalnewyork.blogspot.com/2026/07/28-and-counting.html";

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
    iso: "2026-08-06",
    date: e("6. August 2026", "6 August 2026"),
    day: "06",
    month: e("Aug", "Aug"),
    city: "Salzburg",
    venue: "BWS Gnigl/Schallmoos, Fritschgasse 5",
    title: e("CITY ENCOUNTERS — Writing Workshop", "CITY ENCOUNTERS — Writing Workshop"),
    description: e(
      "Writing workshops in collaboration with INFLUX and Stadt Salzburg.",
      "Writing workshops in collaboration with INFLUX and Stadt Salzburg.",
    ),
    kind: e("Workshop", "Workshop"),
  },
  {
    iso: "2026-08-14",
    date: e("14. August 2026", "14 August 2026"),
    day: "14",
    month: e("Aug", "Aug"),
    city: "Salzburg",
    venue: "Spielplatz Johann-Elias-Straße",
    title: e("CITY ENCOUNTERS — Writing Workshop", "CITY ENCOUNTERS — Writing Workshop"),
    description: e(
      "Writing workshops in collaboration with INFLUX and Stadt Salzburg.",
      "Writing workshops in collaboration with INFLUX and Stadt Salzburg.",
    ),
    kind: e("Workshop", "Workshop"),
  },
  {
    iso: "2026-09-20",
    date: e("20. September 2026", "20 September 2026"),
    day: "20",
    month: e("Sep", "Sep"),
    city: "Salzburg",
    venue: "ABZ Haus der Möglichkeiten",
    title: e("CITY ENCOUNTERS Finale", "CITY ENCOUNTERS Finale"),
    description: e(
      "Performance/Workshop/Get together with all participating projects.",
      "Performance/Workshop/Get together with all participating projects.",
    ),
    kind: e("Finale", "Finale"),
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
      "Es war wieder dieses vertraute, warme Gefühl, das ich bereits aus ihren anderen Büchern kenne. Als würde man für ein paar Stunden dem Alltag entfliehen und an einen Ort zurückkehren, an dem man sich einfach wohlfühlt.",
      "It was that familiar, warm feeling again, the one I already know from her other books. As if for a few hours one could escape everyday life and return to a place where one simply feels comfortable.",
    ),
    author: "Daria",
    role: e("Leserin", "Reader"),
    size: "lg",
  },
  {
    text: e(
      "Die Gestaltung des Buches ist einfach nur der Hammer so so wunderschön, da wurde wirklich grandiose Arbeit geleistet. Für mich ein wahres Herzensbuch und eine klare Leseempfehlung.",
      "The design of the book is simply amazing—so incredibly beautiful; real great work was done here. For me, it is a true heart-book and a clear reading recommendation.",
    ),
    author: "Steffi",
    role: e("Leser", "Reader"),
    size: "md",
  },
  {
    text: e("Die Gedichte verdienen es, gelesen und verstanden zu werden.", "The poems deserve to be read and understood."),
    author: "Thomas",
    role: e("Rezension", "Review"),
    size: "sm",
  },
  {
    text: e(
      "Die Worte berühren, sind ehrlich und nachfühlbar. Beobachtungen sind eindrücklich und malerisch aufs Papier gebracht und werden von zauberhaften Illustrationen begleitet. Besonders berührt haben mich z.B. das Kapitel „Das Ende dieses Weges“ und die wunderschönen Liebeserklärungen in „Zimmer 10“ und „Alpha+Omega“",
      "The words touch you, are honest and palpable. Observations are vivid and painted onto paper in a picturesque way, accompanied by enchanting illustrations. What particularly moved me, for example, were the chapter ‘Das Ende dieses Weges’ and the beautiful love confessions in ‘Zimmer 10’ and ‘Alpha+Omega’.",
    ),
    author: "Jutta",
    role: e("Veranstaltungsgast", "Event guest"),
    size: "md",
  },
  {
    text: e(
      "Dieses Buch ist ein wahrer Schatz für alle, die die Schönheit in der Einzigartigkeit jedes Menschen sehen und schätzen wollen. Es hinterlässt ein warmes, zufriedenes Gefühl und die Erkenntnis, dass das, was uns im Alltag oft entgeht, das eigentlich wichtige ist.",
      "This book is a true treasure for anyone who wants to see and appreciate the beauty in each person's uniqueness. It leaves a warm, contented feeling and the realization that what often escapes us in everyday life is what is truly important.",
    ),
    author: "Petra",
    role: e("Leserin", "Reader"),
    size: "lg",
  },
  {
    text: e(
      "Ein Poetry Slam zum Lesen. Ein schönes Werk für den Abend oder den sonntäglichen Kaffee, ganz besonders, wenn man ein bisschen mit sich und seinen Gedanken allein sein will.",
      "A poetry slam to read. A beautiful work for the evening or the Sunday coffee, especially when you want to be alone with yourself and your thoughts for a little while.",
    ),
    author: "Sarah",
    role: e("Kritik", "Criticism"),
    size: "md",
  },
  {
    text: e(
      "Es ist perfekt zum Nachdenken, zum Schwelgen in Erinnerungen und zum Motivieren. Viele Passagen der Gedichte sind einzeln ebenso schön zu lesen wie im großen Ganzen. Ich habe mir ein paar Passagen sogar abfotografiert, weil mir diese so gut gefallen haben.",
      "It is perfect for reflection, for wallowing in memories, and for motivation. Many passages of the poems are as beautiful to read individually as they are in the whole. I even photographed a few passages because I liked them so much.",
    ),
    author: "Daniel",
    role: e("Leserin", "Reader"),
    size: "sm",
  },
  {
    text: e(
      "Für mich schaffte die spezielle Art des Interviews eine zusätzliche Dimension und fügte eine persönliche Note hinzu, die das Buch von anderen abhebt",
      "For me, the special way the interview was conducted created an additional dimension and added a personal touch that sets the book apart from others.",
    ),
    author: "Katja",
    role: e("Rezension", "Review"),
    size: "md",
  },
];

export const blogPosts = [
  {
    image: stillDesk,
    date: "Juli 21, 2026",
    title: e("Über das Schreiben am Morgen", "28 and counting"),
    excerpt: e(
      "Warum die ersten dreißig Minuten des Tages die ehrlichsten sind — und was passiert, wenn man sie nicht verteidigt.",
      "Hello, it's me, I was wondering if after all these years you'd like to meet. *",
    ),
  },
  {
    image: eventReading,
    date: "März 17, 2024",
    title: e("Notizen von einer Lesereise", "Anna-Maria - Sensitivity and idealism"),
    href: "https://irgendwannmalnewyork.blogspot.com/2024/03/anna-maria-sensitivity-and-idealism.html",
    excerpt: e(
      "Kleine Städte, kalte Bahnhöfe, und Menschen, die nach der Lesung noch bleiben.",
      "I first get to know Anna-Maria, the protagonist of this text, verbally through my brother Stefan before I see her for the first time.",
    ),
  },
  {
    image: eventLaunch,
    date: "[DATE]",
    title: e("Was ein Buch mit einem macht", "Günther - Piano Man"),
    href: "https://irgendwannmalnewyork.blogspot.com/2024/03/gunther-piano-man.html",
    excerpt: e(
      "Über den Moment, in dem ein Text nicht mehr mir gehört, sondern den Leserinnen und Lesern.",
      "Die hier vorgestellte Person stellt wohl die speziellste in dieser Serie für mich dar, da wir uns vor dem Interview nur ein einziges Mal persönlich gesehen hatten",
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
  {
    title: e("Buchcover in hoher Auflösung", "Book covers in high resolution"),
    format: "ZIP · 0.59 MB",
    href: coverBooksZip,
    download: "COVER-BOOKS.zip",
  },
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
