import { e, type Entry } from "@/i18n";
import coverMirror from "@/assets/mirror of the world.jpg";
import coverSpiegel from "@/assets/Spiegel-der-Welt.jpg";
import coverHerz from "@/assets/Herz-gegen-Kopf.jpg";
import coverBetween from "@/assets/In-Between-Humans.jpg";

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
    subtitle: e("Gedichte", "INTERVIEW COLLECTION"),
    category: e("INTERVIEW COLLECTION", "INTERVIEW COLLECTION"),
    year: "[2024]",
    language: e("English/German/Spanish", "English/German/Spanish"),
    cover: coverMirror,
    short: e(
      "Ein Band über das Schauen — und darüber, was zurückschaut.",
      "Interviews interwoven autobiographically\nStorytelling about why strangers are like us - and about how we are like them.",
    ),
    description: e(
      "Mirror of the World versammelt Gedichte über Nähe, Entfernung und die stillen Momente, in denen sich die Welt in uns spiegelt. Die Texte sind knapp, klar und tragen dennoch ein weites Echo.",
      "",
    ),
    about: e(
      "Entstanden über mehrere Jahre und geschrieben zwischen Wien und dem Land, ist dieser Band Hanna Roths erste englischsprachige Sammlung. Sie ist in vier Bewegungen aufgebaut: Wasser, Fenster, Haut, Licht.",
      "12 stories about unique, different personalities, all connected by the author and her biography. The texts are based on interviews and are each accompanied by a portrait. This book is trilingual: German/English/Spanish.",
    ),
    excerpt: e(
      "Ich halte das Wasser still,\nnur einen Atemzug lang —\nlange genug,\num zu sehen, wer da bleibt.",
      "It always matters if we treat ourselves, others, or nature carefully and kindly.\nSpeaking various languages make me feel that I can get to know and meet people on a different level.\nDance always and look at people the way kids do: unfiltered.",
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
    subtitle: e("Gedichte", "INTERVIEW COLLECTION"),
    category: e("INTERVIEW COLLECTION", "INTERVIEW COLLECTION"),
    year: "[2024]",
    language: e("Deutsch", "German"),
    cover: coverSpiegel,
    short: e(
      "Die deutschsprachige Fassung eines Buches über das Wiedererkennen.",
      "Interviews interwoven autobiographically\nStorytelling about why strangers are like us - and about how we are like them.",
    ),
    description: e(
      "Spiegel der Welt ist kein Übersetzungsband, sondern ein eigenes Buch: dieselben Bilder, in einer anderen Sprache neu gedacht, mit dem Klang, in dem Hanna Roth zuerst schreibt.",
      "",
    ),
    about: e(
      "Der Band verhandelt Herkunft, Sprache und die kleinen Verschiebungen, die entstehen, wenn ein Gefühl die Sprache wechselt.",
      "Now available entirely in German! Twelve stories about twelve people with very different characteristics, backgrounds, and interests, yet who are strikingly similar in fascinating ways. Thirteen color photographs and a connection to the author's biography make this book a complete work of art.",
    ),
    excerpt: e(
      "Zwischen zwei Sprachen\nliegt ein Zimmer,\nin dem ich\nniemandem erklären muss,\nwarum ich leise bin.",
      "To me, sport equals life. There are just so many emotions and you can put everything you have into it.\nArt is the color of your soul that steps into the spotlight and becomes tangible.\nHumans come from nature. That is where they should be and where they want to be.",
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
    subtitle: e("Prosa", "poetry"),
    category: e("Erzählende Lyrik", "Narrative poetry"),
    year: "2024",
    language: e("Deutsch", "German"),
    cover: coverHerz,
    short: e(
      "Kurze Prosa über das Ringen zwischen Gefühl und Vernunft.",
      "Mental health, university years, family issues - new adult life told lyrically.",
    ),
    description: e(
      "Ein Buch in kurzen Kapiteln — Szenen, Briefe, Notizen. Jede Seite ein kleiner Streit zwischen dem, was wir fühlen, und dem, was wir für vernünftig halten.",
      "",
    ),
    about: e(
      "Die Texte entstanden aus Tagebüchern und Briefen und wurden über zwei Jahre zu einem Band verdichtet.",
      "And now I am weak, weaker than I ever was as a child, weaker than I was at 17, when my hair was still longer, weaker than I was before the pandemic—yet, finally, I can see that the pills are working. I continue to swallow one with trembling hands at every breakfast, and another every evening so I can sleep, to tame the demons for a while. A New Adult book addressing mental health in lyrical form. Texts about growing up, identity, travel, love, family, and friendship. This book is for all poetry slam lovers and those who want to become one. It voices what many of us think but are afraid to say aloud.",
    ),
    excerpt: e(
      "Mein Kopf schreibt Listen.\nMein Herz schreibt Briefe.\nBeide vergessen,\ndass ich sie lesen muss.",
      "It always matters if we treat ourselves, others, or nature carefully and kindly.\nSpeaking various languages make me feel that I can get to know and meet people on a different level.\nDance always and look at people the way kids do: unfiltered.",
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
    subtitle: e("Gedichte und Illustrationen", "Poems"),
    category: e("Poetry", "Poetry"),
    year: "[2026]",
    language: e("German and English", "German and English"),
    cover: coverBetween,
    short: e(
      "Gedichte und Zeichnungen über den Raum zwischen zwei Menschen.",
      "Human relationships and their many nuances, from the love for kids to your appreciation of your grandparents, from hate to frustration and joy. Deeply touching.",
    ),
    description: e(
      "Ein illustrierter Band, in dem Zeichnung und Text gleichberechtigt sind. Über Freundschaft, Fremdheit und die Zärtlichkeit, die entsteht, wenn niemand etwas beweisen muss.",
      "",
    ),
    about: e(
      "Alle Illustrationen stammen von Hanna Roth selbst und wurden in Tusche und Aquarell gearbeitet.",
      "Human relationships are complex, multifaceted, and difficult to put into words. Yet *Zwischenmenschlich* does just that. This collection of short stories explores the various nuances, emotions, hopes, and opportunities that bring people together or drive them apart. Hanna Roth describes the people closest to her and relates them to her emotional life. In doing so, she perfectly captures the fact that so often it's not just love, or just grief, just joy, or just disappointment—but also a whole lot in between. With great sensitivity, the author explores what these emotions (can) mean for our relationships with one another.",
    ),
    excerpt: e(
      "Wir standen so nah,\ndass die Luft zwischen uns\neinen Namen bekam.",
      "Why does anybody need poetry? Why should we be reading poems in the 21st century, let alone write them?\nThere are no tears anymore; it is only words pouring out of me.\nIt hurts to love you. It always fucking hurts because you touch corners inside of me in which nobody has been before.",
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
