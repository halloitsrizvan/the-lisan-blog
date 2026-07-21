import card1 from "@/assets/card-1.jpg";
import card2 from "@/assets/card-2.jpg";
import card3 from "@/assets/card-3.jpg";
import card4 from "@/assets/card-4.jpg";
import card5 from "@/assets/card-5.jpg";
import card6 from "@/assets/card-6.jpg";
import heroRiver from "@/assets/hero-river.jpg";
import author1 from "@/assets/author-1.jpg";
import author2 from "@/assets/author-2.jpg";
import author3 from "@/assets/author-3.jpg";

export type Language = "en" | "ml" | "ar" | "ur";

export interface Author {
  id: string;
  name: string;
  photo: string;
  bio: string;
  department: string;
  posts: number;
}

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  cover: string;
  category: string;
  language: Language;
  languageLabel: string;
  author: string;
  authorId: string;
  authorImage?: string;
  date: string;
  readingTime: number;
  featured?: boolean;
  content: string[];
}

export const authors: Author[] = [
  {
    id: "ahmed-rafi",
    name: "Ahmed Rafi",
    photo: author1,
    bio: "Third-year literature student exploring memory, place, and the quiet politics of everyday life.",
    department: "Department of English",
    posts: 12,
  },
  {
    id: "fathima-noor",
    name: "Fathima Noor",
    photo: author2,
    bio: "Poet writing in Malayalam and English. Interested in devotion, the domestic, and the sea.",
    department: "Department of Malayalam",
    posts: 9,
  },
  {
    id: "hamza-idris",
    name: "Hamza Idris",
    photo: author3,
    bio: "Essayist. Writes about technology, faith, and what remains constant when everything changes.",
    department: "Department of Islamic Studies",
    posts: 7,
  },
];

export const categories = [
  { slug: "articles", name: "Articles", desc: "Considered essays on ideas that matter.", count: 42 },
  { slug: "stories", name: "Stories", desc: "Short fiction from student writers.", count: 28 },
  { slug: "poems", name: "Poems", desc: "Verse in English, Malayalam, Arabic, and Urdu.", count: 61 },
  { slug: "articles", name: "Essays", desc: "Long-form reflections and inquiry.", count: 19 },
  { slug: "articles", name: "Reflections", desc: "Personal, quiet, honest.", count: 24 },
  { slug: "articles", name: "Opinion", desc: "Arguments made with care.", count: 15 },
];

export const articles: Article[] = [
  {
    slug: "the-silent-river",
    title: "The Silent River",
    excerpt:
      "On the banks of a river that no one names anymore, I learned the shape of listening. A meditation on memory, migration, and the language of water.",
    cover: heroRiver,
    category: "Essay",
    language: "en",
    languageLabel: "English",
    author: "Ahmed Rafi",
    authorId: "ahmed-rafi",
    date: "March 14, 2025",
    readingTime: 9,
    featured: true,
    content: [
      "There is a river near the village where my grandfather was born. No one calls it by its name anymore. Somewhere between his generation and mine, the word for it slipped out of use, the way a small coin slips through a pocket.",
      "I went back last winter, not to find the name, but to see if the river still remembered us. It did. It ran clear over stones I could count on one hand. It carried the sound of women washing, though there were no women there. The sound had settled into the water.",
      "My grandmother used to say the river was patient the way old people are patient — not because it had time, but because it had learned that hurrying rarely changed the shape of a thing. She said this in Malayalam, and the word she used for patience meant, more precisely, the ability to hold something without breaking.",
      "I sat on a flat stone at the edge of the water for a long time. I did not pray. I did not write. I simply listened, and after a while I could hear the river the way you hear a person breathing in the next room — steady, unremarkable, entirely necessary.",
      "When I stood up to leave, I understood something I had not understood before. A place does not become silent because it stops speaking. A place becomes silent because you have finally learned how to listen.",
    ],
  },
  {
    slug: "letters-to-a-younger-poet",
    title: "Letters to a Younger Poet",
    excerpt: "What I would tell myself at seventeen, if I could. On patience, imitation, and the slow art of finding a voice.",
    cover: card1,
    category: "Reflection",
    language: "en",
    languageLabel: "English",
    author: "Fathima Noor",
    authorId: "fathima-noor",
    date: "March 10, 2025",
    readingTime: 6,
    featured: true,
    content: [
      "You will write badly for a long time. This is not a failure of talent; it is the ordinary weather of learning.",
      "Read more than you write. Read things you do not immediately understand. The books will wait for you.",
      "Do not be embarrassed by imitation. Every voice begins as an echo of the voices that first taught it to sing.",
    ],
  },
  {
    slug: "the-calligrapher",
    title: "The Calligrapher's Patience",
    excerpt: "On the discipline of the pen, and what a single letter can hold.",
    cover: card2,
    category: "Essay",
    language: "ar",
    languageLabel: "العربية",
    author: "Hamza Idris",
    authorId: "hamza-idris",
    date: "March 6, 2025",
    readingTime: 7,
    featured: true,
    content: [
      "The old teacher would not let us write for the first week. We only watched him hold the pen.",
      "A letter, he told us, is a small house. The reader must be able to walk inside without stumbling.",
    ],
  },
  {
    slug: "walking-home-at-dusk",
    title: "Walking Home at Dusk",
    excerpt: "A short story about a boy, a hill, and a promise kept.",
    cover: card3,
    category: "Story",
    language: "en",
    languageLabel: "English",
    author: "Ahmed Rafi",
    authorId: "ahmed-rafi",
    date: "March 2, 2025",
    readingTime: 11,
    content: ["The hill was not tall, but at dusk it felt taller."],
  },
  {
    slug: "the-typewriter",
    title: "The Typewriter in the Corner",
    excerpt: "How an old machine taught me to think in complete sentences.",
    cover: card4,
    category: "Reflection",
    language: "en",
    languageLabel: "English",
    author: "Fathima Noor",
    authorId: "fathima-noor",
    date: "February 26, 2025",
    readingTime: 5,
    content: ["My father gave me the typewriter the summer I turned fifteen."],
  },
  {
    slug: "malayalam-verse",
    title: "മഴയുടെ ഭാഷ",
    excerpt: "മഴയെക്കുറിച്ചുള്ള ഒരു കവിത — ശബ്ദവും നിശ്ശബ്ദതയും തമ്മിലുള്ള സംഭാഷണം.",
    cover: card5,
    category: "Poem",
    language: "ml",
    languageLabel: "മലയാളം",
    author: "Fathima Noor",
    authorId: "fathima-noor",
    date: "February 22, 2025",
    readingTime: 3,
    content: ["മഴ പെയ്യുന്നു. ഞാൻ കേൾക്കുന്നു."],
  },
  {
    slug: "the-light-in-the-arch",
    title: "Ezhuthu in the Arch",
    excerpt: "On sacred architecture, quiet spaces, and the pause before prayer.",
    cover: card6,
    category: "Reflection",
    language: "en",
    languageLabel: "English",
    author: "Hamza Idris",
    authorId: "hamza-idris",
    date: "February 18, 2025",
    readingTime: 8,
    content: [
      "I have visited the mosque a hundred times, but only once did I notice the way the morning light fell through the eastern arch.",
    ],
  },
];

export const featuredArticles = articles.filter((a) => a.featured);
export const featuredArticle = featuredArticles[0];
export const latestArticles = articles.filter((a) => !a.featured);

export function getArticleBySlug(slug: string) {
  return articles.find((a) => a.slug === slug);
}

export function getArticlesByCategory(category: string) {
  const c = category.toLowerCase();
  return articles.filter((a) => {
    const cat = a.category.toLowerCase();
    if (c === "articles") return cat === "essay" || cat === "reflection" || cat === "opinion";
    if (c === "poems") return cat === "poem";
    if (c === "stories") return cat === "story";
    return true;
  });
}

export function getAuthorById(id: string) {
  return authors.find((a) => a.id === id);
}

export function getArticlesByAuthor(authorId: string) {
  return articles.filter((a) => a.authorId === authorId);
}
