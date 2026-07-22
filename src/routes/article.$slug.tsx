import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Bookmark, Share2 } from "lucide-react";
import { toast } from "sonner";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ArticleCard } from "@/components/article-card";
import { Article } from "@/lib/content";
import { collection, getDocs, query, where, orderBy } from "firebase/firestore";
import { db } from "@/integrations/firebase/client";
import { format } from "date-fns";

export const Route = createFileRoute("/article/$slug")({
  loader: async ({ params }) => {
    const q = query(collection(db, "articles"), where("slug", "==", params.slug));
    const snapshot = await getDocs(q);
    if (snapshot.empty) throw notFound();

    const doc = snapshot.docs[0];
    const data = doc.data();
    if (data.published === false) throw notFound();

    const article = {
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
      content: data.content ? data.content.split('\n').filter((p: string) => p.trim() !== '') : [],
    } as Article;

    // Fetch related articles (just latest 3 for now)
    const relQ = query(collection(db, "articles"), orderBy("created_at", "desc"));
    const relSnap = await getDocs(relQ);
    const related = relSnap.docs
      .filter((d) => d.data().published !== false && d.data().slug !== params.slug)
      .slice(0, 3)
      .map((d) => {
        const dData = d.data();
        return {
          slug: dData.slug,
          title: dData.title,
          excerpt: dData.excerpt || "",
          cover: dData.cover_url || "https://images.unsplash.com/photo-1542273917363-3b1817f69a5d?q=80&w=2074&auto=format&fit=crop",
          category: dData.category || "Article",
          language: dData.language || "en",
          languageLabel: dData.language_label || "English",
          author: dData.author_name || "Unknown",
          authorId: dData.created_by || "",
          authorImage: dData.author_image_url || undefined,
          date: dData.created_at ? format(new Date(dData.created_at), "MMM d, yyyy") : "Unknown Date",
          readingTime: dData.reading_time || 5,
          featured: dData.featured || false,
          content: [],
        } as Article;
      });

    return { article, related };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Not found — IDAM" }] };
    const a = loaderData.article;
    return {
      meta: [
        { title: `${a.title} — IDAM` },
        { name: "description", content: a.excerpt },
        { property: "og:title", content: a.title },
        { property: "og:description", content: a.excerpt },
        { property: "og:type", content: "article" },
      ],
    };
  },
  component: ArticlePage,
  notFoundComponent: () => (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <div className="mx-auto max-w-2xl px-6 py-32 text-center">
        <h1 className="font-serif text-5xl">Not found</h1>
        <p className="mt-4 text-muted-foreground">That story doesn't exist.</p>
        <Link to="/" className="mt-8 inline-block text-sm underline">Return home</Link>
      </div>
    </div>
  ),
});

function ArticlePage() {
  const { article, related } = Route.useLoaderData();
  const isRtl = article.language === "ar" || article.language === "ur";

  const handleShare = async () => {
    const shareData = {
      title: article.title,
      text: article.excerpt,
      url: window.location.href,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(window.location.href);
        toast.success("Link copied to clipboard");
      }
    } catch (err) {
      console.error('Error sharing:', err);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <article>
        {/* Article header */}
        <header className="mx-auto max-w-3xl px-6 pt-16 pb-10 text-center sm:pt-24">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-3 w-3" />
            Back to home
          </Link>

          <div className="mt-10 flex items-center justify-center gap-3 text-[10px] uppercase tracking-[0.28em] text-gold">
            <span className="gold-rule" />
            {article.category}
            <span className="text-border">·</span>
            <span className="text-muted-foreground">{article.languageLabel}</span>
            <span className="gold-rule" />
          </div>

          <h1
            className="mt-6 font-serif text-4xl leading-[1.1] tracking-tight sm:text-6xl"
            lang={article.language}
            dir={isRtl ? "rtl" : "ltr"}
          >
            {article.title}
          </h1>

          <p className="mx-auto mt-6 max-w-2xl font-serif text-xl italic leading-relaxed text-muted-foreground">
            {article.excerpt}
          </p>

          <div className="mt-10 flex items-center justify-center gap-3 text-xs text-muted-foreground">
            {article.authorImage && (
              <img
                src={article.authorImage}
                alt=""
                width={800}
                height={800}
                loading="lazy"
                className="h-10 w-10 rounded-full object-cover grayscale"
              />
            )}
            <div className="text-left">
              <p className="text-foreground">By {article.author}</p>
              <p className="text-[11px]">
                {article.date} · {article.readingTime} min read
              </p>
            </div>
          </div>
        </header>

        {/* Cover */}
        <div className="mx-auto max-w-5xl px-6">
          <div className="aspect-[16/9] overflow-hidden bg-muted">
            <img
              src={article.cover}
              alt=""
              width={1600}
              height={900}
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Body */}
        <div className="px-6 py-16 sm:py-24">
          <div
            className="prose-editorial"
            lang={article.language}
            dir={isRtl ? "rtl" : "ltr"}
          >
            {article.content.map((para: string, i: number) => (
              <p
                key={i}
                className={
                  i === 0
                    ? "first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-[5.5rem] first-letter:leading-[0.85] first-letter:font-semibold first-letter:text-gold"
                    : ""
                }
              >
                {para}
              </p>
            ))}
          </div>

          {/* actions */}
          <div className="mx-auto mt-16 flex max-w-2xl items-center justify-between border-y border-border py-6 text-xs uppercase tracking-[0.2em] text-muted-foreground">
            <span>Share this story</span>
            <div className="flex items-center gap-4">
              <button
                className="inline-flex items-center gap-2 hover:text-foreground transition-colors"
                aria-label="Share"
                onClick={handleShare}
              >
                <Share2 className="h-4 w-4" /> Share
              </button>
              <button className="inline-flex items-center gap-2 hover:text-foreground" aria-label="Bookmark">
                <Bookmark className="h-4 w-4" /> Save
              </button>
            </div>
          </div>
        </div>
      </article>

      {/* Related */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="border-b border-border pb-6">
          <p className="text-[10px] uppercase tracking-[0.28em] text-gold">Continue reading</p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl">Related stories</h2>
        </div>
        <div className="mt-12 grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((a) => (
            <ArticleCard key={a.slug} article={a} compact />
          ))}
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
