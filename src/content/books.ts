import { e, type Entry } from "@/i18n";
import coverMirror from "@/assets/feed-mirror-transparent.png";
import coverSpiegel from "@/assets/feed-spiegel-transparent.png";
import coverHerz from "@/assets/new-heart-vs-mind.png";
import coverBetween from "@/assets/new-between-humans.png";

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
    subtitle: e("Interviewband", "Interview collection"),
    category: e("Interviewband", "Interview collection"),
    year: "[2024]",
    language: e("Englisch/Deutsch/Spanisch", "English/German/Spanish"),
    cover: coverMirror,
    short: e(
      "Autobiografisch miteinander verwobene Interviews erzählen davon, warum Fremde uns ähneln – und wir ihnen.",
      "Interviews interwoven autobiographically\nStorytelling about why strangers are like us - and about how we are like them.",
    ),
    description: e(
      "Mirror of the World versammelt zwölf Geschichten über unterschiedliche Persönlichkeiten. Interviews, biografische Erzählungen und Porträts verbinden die Begegnungen zu einem vielstimmigen Bild.",
      "Mirror of the World brings together twelve stories about encounters, identity, and the ways we recognize ourselves in others.",
    ),
    about: e(
      "Zwölf Geschichten über einzigartige, unterschiedliche Persönlichkeiten, die durch die Autorin und ihre Biografie miteinander verbunden sind. Sie beruhen auf Interviews und werden jeweils von einem Porträt begleitet. Das Buch ist dreisprachig: Deutsch, Englisch und Spanisch.",
      "12 stories about unique, different personalities, all connected by the author and her biography. The texts are based on interviews and are each accompanied by a portrait. This book is trilingual: German/English/Spanish.",
    ),
    excerpt: e(
      "Tanz immer. Sieh die Menschen mit unverstelltem Blick, so wie Kinder.",
      "Dance always and look at people the way kids do: unfiltered.",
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
    subtitle: e("Interviewband", "Interview collection"),
    category: e("Interviewband", "Interview collection"),
    year: "[2024]",
    language: e("Deutsch", "German"),
    cover: coverSpiegel,
    short: e(
      "Interviews, autobiografisch miteinander verwoben. Geschichten darüber, warum Fremde uns ähneln – und wir ihnen.",
      "Interviews interwoven autobiographically\nStorytelling about why strangers are like us - and about how we are like them.",
    ),
    description: e(
      "Spiegel der Welt ist kein Übersetzungsband, sondern ein eigenständiges Buch: dieselben Bilder, in einer anderen Sprache neu gedacht und in dem Klang, in dem Hanna Roth zuerst schreibt.",
      "Spiegel der Welt is not a translated edition but a book in its own right: the same images, reimagined in another language and in the voice in which Hanna Roth first writes.",
    ),
    about: e(
      "Der Band versammelt zwölf Geschichten über zwölf Menschen mit unterschiedlichen Eigenschaften, Hintergründen und Interessen, die einander dennoch auf faszinierende Weise ähneln. Dreizehn Farbfotografien und die Verbindung zur Biografie der Autorin machen das Buch zu einem Gesamtkunstwerk.",
      "Now available entirely in German! Twelve stories about twelve people with very different characteristics, backgrounds, and interests, yet who are strikingly similar in fascinating ways. Thirteen color photographs and a connection to the author's biography make this book a complete work of art.",
    ),
    excerpt: e(
      "Dort sollten sie sein – und dort wollen sie sein.",
      "That is where they should be and where they want to be.",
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
    subtitle: e("Erzählende Lyrik", "Narrative poetry"),
    category: e("Erzählende Lyrik", "Narrative poetry"),
    year: "2024",
    language: e("Deutsch", "German"),
    cover: coverHerz,
    short: e(
      "Ein poetischer Roman für junge Erwachsene über psychische Gesundheit, die Studienjahre, familiäre Konflikte und das Erwachsenwerden.",
      "Mental health, university years, family issues - new adult life told lyrically.",
    ),
    description: e(
      "Ein Buch in kurzen Kapiteln – aus Szenen, Briefen und Notizen. Seite für Seite ringt das Gefühl mit dem, was der Verstand für vernünftig hält.",
      "A book told through short chapters, scenes, letters, and notes. Each page holds a small struggle between what we feel and what we think is reasonable.",
    ),
    about: e(
      "Und jetzt bin ich schwach – schwächer als je zuvor: schwächer als als Kind, schwächer als mit siebzehn, als meine Haare noch länger waren, schwächer als vor der Pandemie. Und doch merke ich endlich, dass die Tabletten wirken. Jeden Morgen zum Frühstück nehme ich mit zitternden Händen eine, jeden Abend eine weitere, damit ich schlafen und die Dämonen eine Weile bändigen kann. Ein Buch für junge Erwachsene, das psychische Gesundheit in poetischer Form behandelt. Die Texte handeln vom Erwachsenwerden, von Identität, Reisen, Liebe, Familie und Freundschaft. Dieses Buch ist für alle Fans von Bühnenpoesie – und für alle, die es noch werden möchten. Es spricht aus, was viele von uns denken, sich aber nicht laut zu sagen trauen.",
      "And now I am weak, weaker than I ever was as a child, weaker than I was at 17, when my hair was still longer, weaker than I was before the pandemic—yet, finally, I can see that the pills are working. I continue to swallow one with trembling hands at every breakfast, and another every evening so I can sleep, to tame the demons for a while. A New Adult book addressing mental health in lyrical form. Texts about growing up, identity, travel, love, family, and friendship. This book is for all poetry slam lovers and those who want to become one. It voices what many of us think but are afraid to say aloud.",
    ),
    excerpt: e(
      "Tanz immer. Sieh die Menschen mit unverstelltem Blick, so wie Kinder.",
      "Dance always and look at people the way kids do: unfiltered.",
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
    category: e("Lyrik", "Poetry"),
    year: "[2026]",
    language: e("Deutsch und Englisch", "German and English"),
    cover: coverBetween,
    short: e(
      "Menschliche Beziehungen und ihre vielen Facetten: von der Liebe zu Kindern und der Wertschätzung für die Großeltern bis hin zu Hass, Frustration und Freude. Tief bewegend.",
      "Human relationships and their many nuances, from the love for kids to your appreciation of your grandparents, from hate to frustration and joy. Deeply touching.",
    ),
    description: e(
      "Ein illustrierter Band, in dem Zeichnung und Text gleichberechtigt sind. Über Freundschaft, Fremdheit und die Zärtlichkeit, die entsteht, wenn niemand etwas beweisen muss.",
      "",
    ),
    about: e(
      "Menschliche Beziehungen sind komplex, vielschichtig und lassen sich nur schwer in Worte fassen. Und doch gelingt genau das *Zwischenmenschlich*. Dieser Band kurzer Texte erkundet die vielen Nuancen, Gefühle, Hoffnungen und Möglichkeiten, die Menschen zusammenbringen oder voneinander entfernen. Hanna Roth beschreibt die Menschen, die ihr am nächsten stehen, und setzt sie in Beziehung zu ihrem eigenen Gefühlsleben. Dabei zeigt sie eindrücklich: Es ist so oft nicht nur Liebe oder Trauer, nicht nur Freude oder Enttäuschung – dazwischen liegt noch so viel mehr. Mit großer Sensibilität fragt die Autorin, was diese Gefühle für unsere Beziehungen bedeuten können.",
      "Human relationships are complex, multifaceted, and difficult to put into words. Yet *Zwischenmenschlich* does just that. This collection of short stories explores the various nuances, emotions, hopes, and opportunities that bring people together or drive them apart. Hanna Roth describes the people closest to her and relates them to her emotional life. In doing so, she perfectly captures the fact that so often it's not just love, or just grief, just joy, or just disappointment—but also a whole lot in between. With great sensitivity, the author explores what these emotions (can) mean for our relationships with one another.",
    ),
    excerpt: e(
      "Es tut immer verdammt weh, weil du Stellen in mir berührst, die noch niemand zuvor erreicht hat.",
      "It always fucking hurts because you touch corners inside of me in which nobody has been before.",
    ),
    note: e(
      "Es fließen keine Tränen mehr; nur noch Worte strömen aus mir heraus.",
      "There are no tears anymore; it is only words pouring out of me.",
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
