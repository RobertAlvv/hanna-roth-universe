import { e, type Entry } from "@/i18n";
import coverMirror from "@/assets/cover-mirror.jpg";
import coverSpiegel from "@/assets/cover-spiegel.jpg";
import coverHerz from "@/assets/cover-herz.jpg";
import coverBetween from "@/assets/cover-between.jpg";

export type Book = {
  slug: string;
  title: string;
  subtitle: Entry;
  category: Entry;
  year: string;
  language: Entry;
  cover: string;
  short: Entry;
  description: Entry;
  about: Entry;
  excerpt: Entry;
  note: Entry;
  reviews: { quote: Entry; source: string }[];
};

export const books: Book[] = [
  {
    slug: "mirror-of-the-world",
    title: "Mirror of the World",
    subtitle: e("Gedichte", "Poems"),
    category: e("Lyrik", "Poetry"),
    year: "[YEAR]",
    language: e("Englisch", "English"),
    cover: coverMirror,
    short: e(
      "Ein Band über das Schauen — und darüber, was zurückschaut.",
      "A collection about looking — and about what looks back.",
    ),
    description: e(
      "Mirror of the World versammelt Gedichte über Nähe, Entfernung und die stillen Momente, in denen sich die Welt in uns spiegelt. Die Texte sind knapp, klar und tragen dennoch ein weites Echo.",
      "Mirror of the World gathers poems about closeness, distance, and the quiet moments in which the world reflects itself in us. The texts are spare and clear, and still carry a wide echo.",
    ),
    about: e(
      "Entstanden über mehrere Jahre und geschrieben zwischen Wien und dem Land, ist dieser Band Hanna Roths erste englischsprachige Sammlung. Sie ist in vier Bewegungen aufgebaut: Wasser, Fenster, Haut, Licht.",
      "Written over several years between Vienna and the countryside, this is Hanna Roth's first English-language collection. It is built in four movements: water, window, skin, light.",
    ),
    excerpt: e(
      "Ich halte das Wasser still,\nnur einen Atemzug lang —\nlange genug,\num zu sehen, wer da bleibt.",
      "I hold the water still,\nonly for a breath —\nlong enough\nto see who stays.",
    ),
    note: e(
      "Ich habe dieses Buch geschrieben, weil ich lernen wollte, langsamer hinzusehen. Vielleicht liest du es genauso.",
      "I wrote this book because I wanted to learn to look more slowly. Perhaps you will read it the same way.",
    ),
    reviews: [
      {
        quote: e(
          "Eine Stimme, die flüstert und dennoch bleibt.",
          "A voice that whispers and still remains.",
        ),
        source: "[PUBLICATION]",
      },
      {
        quote: e(
          "Gedichte, die man zweimal liest: einmal für die Worte, einmal für die Stille.",
          "Poems you read twice: once for the words, once for the silence.",
        ),
        source: "[REVIEWER]",
      },
    ],
  },
  {
    slug: "spiegel-der-welt",
    title: "Spiegel der Welt",
    subtitle: e("Gedichte", "Poems"),
    category: e("Lyrik", "Poetry"),
    year: "[YEAR]",
    language: e("Deutsch", "German"),
    cover: coverSpiegel,
    short: e(
      "Die deutschsprachige Fassung eines Buches über das Wiedererkennen.",
      "The German-language companion to a book about recognition.",
    ),
    description: e(
      "Spiegel der Welt ist kein Übersetzungsband, sondern ein eigenes Buch: dieselben Bilder, in einer anderen Sprache neu gedacht, mit dem Klang, in dem Hanna Roth zuerst schreibt.",
      "Spiegel der Welt is not a translation but a book of its own: the same images, rethought in another language, in the sound Hanna Roth writes in first.",
    ),
    about: e(
      "Der Band verhandelt Herkunft, Sprache und die kleinen Verschiebungen, die entstehen, wenn ein Gefühl die Sprache wechselt.",
      "The collection deals with origin, language, and the small shifts that occur when a feeling changes language.",
    ),
    excerpt: e(
      "Zwischen zwei Sprachen\nliegt ein Zimmer,\nin dem ich\nniemandem erklären muss,\nwarum ich leise bin.",
      "Between two languages\nthere is a room\nwhere I don't have to explain\nto anyone\nwhy I am quiet.",
    ),
    note: e(
      "Deutsch ist die Sprache, in der ich denke. Dieses Buch ist die Rückkehr dorthin.",
      "German is the language I think in. This book is the return to it.",
    ),
    reviews: [
      {
        quote: e(
          "Zart, präzise, ohne jede Sentimentalität.",
          "Tender, precise, without any sentimentality.",
        ),
        source: "[PUBLICATION]",
      },
    ],
  },
  {
    slug: "herz-gegen-kopf",
    title: "Herz gegen Kopf",
    subtitle: e("Prosa", "Prose"),
    category: e("Prosa", "Prose"),
    year: "[YEAR]",
    language: e("Deutsch", "German"),
    cover: coverHerz,
    short: e(
      "Kurze Prosa über das Ringen zwischen Gefühl und Vernunft.",
      "Short prose about the struggle between feeling and reason.",
    ),
    description: e(
      "Ein Buch in kurzen Kapiteln — Szenen, Briefe, Notizen. Jede Seite ein kleiner Streit zwischen dem, was wir fühlen, und dem, was wir für vernünftig halten.",
      "A book in short chapters — scenes, letters, notes. Each page a small argument between what we feel and what we consider reasonable.",
    ),
    about: e(
      "Die Texte entstanden aus Tagebüchern und Briefen und wurden über zwei Jahre zu einem Band verdichtet.",
      "The texts grew out of diaries and letters, condensed into one volume over two years.",
    ),
    excerpt: e(
      "Mein Kopf schreibt Listen.\nMein Herz schreibt Briefe.\nBeide vergessen,\ndass ich sie lesen muss.",
      "My head writes lists.\nMy heart writes letters.\nBoth forget\nthat I have to read them.",
    ),
    note: e(
      "Ich habe lange geglaubt, ich müsste mich entscheiden. Dieses Buch war meine Antwort: nein.",
      "For a long time I believed I had to choose. This book was my answer: no.",
    ),
    reviews: [
      {
        quote: e(
          "Ein Buch, das man verschenkt und dann doch behält.",
          "A book you give away and then keep anyway.",
        ),
        source: "[REVIEWER]",
      },
    ],
  },
  {
    slug: "in-between-humans",
    title: "In Between Humans",
    subtitle: e("Gedichte und Illustrationen", "Poems and Illustrations"),
    category: e("Lyrik & Illustration", "Poetry & Illustration"),
    year: "[YEAR]",
    language: e("Englisch", "English"),
    cover: coverBetween,
    short: e(
      "Gedichte und Zeichnungen über den Raum zwischen zwei Menschen.",
      "Poems and drawings about the space between two people.",
    ),
    description: e(
      "Ein illustrierter Band, in dem Zeichnung und Text gleichberechtigt sind. Über Freundschaft, Fremdheit und die Zärtlichkeit, die entsteht, wenn niemand etwas beweisen muss.",
      "An illustrated volume in which drawing and text carry equal weight. About friendship, strangeness, and the tenderness that appears when no one has to prove anything.",
    ),
    about: e(
      "Alle Illustrationen stammen von Hanna Roth selbst und wurden in Tusche und Aquarell gearbeitet.",
      "All illustrations are by Hanna Roth herself, worked in ink and watercolour.",
    ),
    excerpt: e(
      "Wir standen so nah,\ndass die Luft zwischen uns\neinen Namen bekam.",
      "We stood so close\nthat the air between us\nwas given a name.",
    ),
    note: e(
      "Manches lässt sich nicht schreiben. Dafür zeichne ich.",
      "Some things cannot be written. That is what I draw for.",
    ),
    reviews: [
      {
        quote: e(
          "Wort und Linie atmen hier im selben Takt.",
          "Word and line breathe here in the same rhythm.",
        ),
        source: "[PUBLICATION]",
      },
    ],
  },
];

export const getBook = (slug: string) => books.find((b) => b.slug === slug);
