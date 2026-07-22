import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, RefreshCw } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ArticleCard } from "@/components/article-card";
import { HeroSlider } from "@/components/hero-slider";
import { authors, categories, Article } from "@/lib/content";
import { collection, getDocs, query, orderBy, where } from "firebase/firestore";
import { db } from "@/integrations/firebase/client";
import { format } from "date-fns";

export const Route = createFileRoute("/")({
  component: HomePage,
  loader: async () => {
    const q = query(
      collection(db, "articles"),
      orderBy("created_at", "desc")
    );
    const snapshot = await getDocs(q);
    const dbArticles = snapshot.docs
      .filter((doc) => doc.data().published !== false)
      .map((doc) => {
        const data = doc.data();
        return {
          slug: data.slug,
          title: data.title,
          excerpt: data.excerpt || "",
          cover: data.cover_url || "https://images.unsplash.com/photo-1542273917363-3b1817f69a5d?q=80&w=2074&auto=format&fit=crop",
          category: data.category || "Article",
          language: data.language || "en",
          languageLabel: data.language_label || "English",
          author: data.author_name || "Unknown",
          authorId: data.created_by || "",
          authorImage: data.author_image_url || undefined,
          date: data.created_at ? format(new Date(data.created_at), "MMM d, yyyy") : "Unknown Date",
          readingTime: data.reading_time || 5,
          featured: data.featured || false,
          content: [],
        } as Article;
      });
    return { articles: dbArticles };
  }
});

const CATEGORY_ROUTES: Record<string, "/articles" | "/poems" | "/stories"> = {
  articles: "/articles",
  poems: "/poems",
  stories: "/stories",
};

function CategorySection({
  title,
  label,
  articlesList,
  archiveLink,
  layout = "split"
}: {
  title: string,
  label: string,
  articlesList: Article[],
  archiveLink: string,
  layout?: "split" | "grid" | "overlay"
}) {
  if (articlesList.length === 0) return null;
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10 border-t border-border/40">
      <div className="flex items-end justify-between border-b border-border pb-8 gap-4">
        <div>
          <p className="text-[10px] uppercase tracking-[0.28em] text-brand">{label}</p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-5xl">{title}</h2>
        </div>
        <Link
          to={archiveLink}
          className="text-[10px] sm:text-xs uppercase tracking-[0.2em] text-muted-foreground hover:text-foreground whitespace-nowrap"
        >
          View all →
        </Link>
      </div>

      {layout === "overlay" ? (
        <div className="mt-12 flex flex-col lg:flex-row gap-4 h-auto lg:h-[500px]">
          {articlesList[0] && (
            <div className="w-full lg:w-1/2 h-[400px] lg:h-full">
              <ArticleCard article={articlesList[0]} overlayVariant featured />
            </div>
          )}
          {articlesList.slice(1, 3).length > 0 && (
            <div className="flex flex-col sm:flex-row lg:w-1/2 gap-4 h-[400px] sm:h-[300px] lg:h-full">
              {articlesList[1] && (
                <div className="flex-1 h-full">
                  <ArticleCard article={articlesList[1]} overlayVariant />
                </div>
              )}
              {articlesList[2] && (
                <div className="flex-1 h-full">
                  <ArticleCard article={articlesList[2]} overlayVariant />
                </div>
              )}
            </div>
          )}
        </div>
      ) : layout === "grid" ? (
        <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {articlesList.slice(0, 6).map((a) => (
            <ArticleCard key={a.slug} article={a} gridVariant />
          ))}
        </div>
      ) : (
        <div className="mt-12 grid gap-x-8 gap-y-16 lg:grid-cols-2">
          {articlesList[0] && (
            <div className="col-span-1">
              <ArticleCard article={articlesList[0]} featured />
            </div>
          )}
          <div className="flex flex-col gap-8 lg:col-span-1">
            {articlesList.slice(1, 4).map((a) => (
              <ArticleCard key={a.slug} article={a} compact showExcerpt />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

function HomePage() {
  const { articles } = Route.useLoaderData();
  const featuredArticles = articles.filter(a => a.featured);
  let latestArticles = articles.filter(a => !a.featured && a.category.toLowerCase() !== "poem" && a.category.toLowerCase() !== "story");

  // If there are too few non-featured articles to fill the layout, fall back to all articles
  if (latestArticles.length < 4) {
    latestArticles = articles.filter(a => a.category.toLowerCase() !== "poem" && a.category.toLowerCase() !== "story");
  }

  const getArticlesByCategory = (category: string) => {
    const c = category.toLowerCase();
    return articles.filter((a) => {
      const cat = a.category.toLowerCase();
      if (c === "articles") return cat === "essay" || cat === "reflection" || cat === "opinion" || cat === "article";
      if (c === "poems") return cat === "poem";
      if (c === "stories") return cat === "story";
      return true;
    });
  };

  const slides = featuredArticles.length > 0 ? featuredArticles : articles.slice(0, 3);

  const displayCategories = categories.map((c) => {
    let count = 0;
    const catName = c.name.toLowerCase();
    if (catName === "articles") {
      count = articles.filter(a => ["essay", "reflection", "opinion", "article"].includes(a.category.toLowerCase())).length;
    } else if (catName === "stories") {
      count = articles.filter(a => a.category.toLowerCase() === "story").length;
    } else if (catName === "poems") {
      count = articles.filter(a => a.category.toLowerCase() === "poem").length;
    } else if (catName === "essays") {
      count = articles.filter(a => a.category.toLowerCase() === "essay").length;
    } else if (catName === "reflections") {
      count = articles.filter(a => a.category.toLowerCase() === "reflection").length;
    } else {
      count = articles.filter(a => a.category.toLowerCase() === catName).length;
    }
    return { ...c, count };
  });

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      {/* HERO — sliding featured stories */}
      <HeroSlider slides={slides} />

      {/* TAGLINE */}
      {/* <section className="border-b border-border bg-paper">
        <div className="mx-auto flex max-w-5xl flex-col items-center px-6 py-14 text-center">
          <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.32em] text-muted-foreground">
            <span className="brand-rule" />
            IDAM
            <span className="brand-rule" />
          </div>
          <p className="mt-6 max-w-2xl font-serif text-2xl italic leading-relaxed text-foreground sm:text-3xl">
            A literary blog of student writing — essays, poems, and stories, gathered with care.
          </p>
        </div>
      </section> */}

      {/* LATEST */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="flex items-end justify-between border-b border-border pb-8 gap-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.28em] text-brand">Fresh from the desk</p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-5xl">Latest Articles</h2>
          </div>
          <Link
            to="/archive"
            className="text-[10px] sm:text-xs uppercase tracking-[0.2em] text-muted-foreground hover:text-foreground whitespace-nowrap"
          >
            View all →
          </Link>
        </div>

        <div className="mt-12 grid gap-x-8 gap-y-16 lg:grid-cols-2">
          {latestArticles[0] && (
            <div className="col-span-1">
              <ArticleCard article={latestArticles[0]} featured />
            </div>
          )}
          <div className="flex flex-col gap-8 lg:col-span-1">
            {latestArticles.slice(1, 4).map((a) => (
              <ArticleCard key={a.slug} article={a} compact showExcerpt />
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORY SECTIONS */}
      <CategorySection title="Articles" label="Articles" articlesList={getArticlesByCategory('articles')} archiveLink="/articles" layout="grid" />
      <CategorySection
        title="Poems & Stories"
        label="Poetry & Fiction"
        articlesList={[...getArticlesByCategory('poems'), ...getArticlesByCategory('stories')]}
        archiveLink="/poems"
        layout="overlay"
      />

      {/* PULL QUOTE */}
      {/* <section className="border-y border-border bg-paper">
        <div className="mx-auto max-w-4xl px-6 py-24 text-center">
          <span className="font-serif text-6xl leading-none text-brand">“</span>
          <blockquote className="mt-4 font-serif text-3xl italic leading-[1.35] text-foreground sm:text-4xl">
            Words are the bridge between hearts.
          </blockquote>
          <p className="mt-8 text-[11px] uppercase tracking-[0.28em] text-muted-foreground">
            — Editorial, IDAM
          </p>
        </div>
      </section> */}


      {/* CATEGORIES */}
      <section className="border-t border-border bg-paper">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="border-b border-border pb-6">
            <p className="text-[10px] uppercase tracking-[0.28em] text-brand">Explore</p>
            <h2 className="mt-2 font-serif text-4xl sm:text-5xl">Categories</h2>
          </div>

          <div className="mt-12 grid gap-px overflow-hidden rounded-sm bg-border sm:grid-cols-2 lg:grid-cols-3">
            {displayCategories.map((c, i) => {
              const to = CATEGORY_ROUTES[c.slug] ?? "/archive";
              return (
                <Link
                  key={`${c.slug}-${i}`}
                  to={to}
                  className="group flex items-baseline justify-between bg-background px-8 py-10 transition-colors hover:bg-hover"
                >
                  <div>
                    <h3 className="font-serif text-2xl">{c.name}</h3>
                    <p className="mt-2 max-w-xs text-sm text-muted-foreground">{c.desc}</p>
                  </div>
                  <span className="font-serif text-3xl italic text-brand">{c.count}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* SUBMIT CTA */}
      <section className="mx-auto max-w-4xl px-6 py-24 text-center">
        <p className="text-[10px] uppercase tracking-[0.28em] text-brand">A Home for Student Creativity</p>
        <h2 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl">
          Have something to say? <em className="text-brand">We are listening.</em>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
          IDAM publishes student writing in four languages. Submit an essay, poem, or story
          and our editors will read it with care.
        </p>
        <Link
          to="/submit"
          className="mt-10 inline-flex items-center gap-2 rounded-full bg-foreground px-7 py-3 text-xs uppercase tracking-[0.22em] text-primary-foreground transition-colors hover:bg-foreground/90"
        >
          Submit your work
          <ArrowRight className="h-4 w-4" />
        </Link>
      </section>

      <SiteFooter />
    </div>
  );
}
