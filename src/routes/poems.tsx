import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ArticleCard } from "@/components/article-card";
import { PageHeader } from "@/components/page-header";
import { Article } from "@/lib/content";
import { collection, getDocs, query, orderBy } from "firebase/firestore";
import { db } from "@/integrations/firebase/client";
import { format } from "date-fns";

export const Route = createFileRoute("/poems")({
  head: () => ({
    meta: [
      { title: "Poems — Ezhuthu" },
      { name: "description", content: "Verse in English, Malayalam, Arabic, and Urdu." },
      { property: "og:title", content: "Poems — Ezhuthu" },
      { property: "og:description", content: "Verse from student poets." },
    ],
  }),
  loader: async () => {
    const q = query(
      collection(db, "articles"),
      orderBy("created_at", "desc")
    );
    const snapshot = await getDocs(q);
    const dbArticles = snapshot.docs
      .filter((doc) => {
        const data = doc.data();
        if (data.published === false) return false;
        const cat = (data.category || "").toLowerCase();
        return cat === "poem";
      })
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
  },
  component: PoemsPage,
});

function PoemsPage() {
  const { articles: items } = Route.useLoaderData();
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <PageHeader eyebrow="Verse" title="Poems" description="Lines that ask to be read aloud — in four languages." />
      <section className="mx-auto max-w-7xl px-6 py-20">
        {items.length === 0 ? (
          <p className="text-center text-muted-foreground">No poems yet.</p>
        ) : (
          <div className="grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((a) => <ArticleCard key={a.slug} article={a} />)}
          </div>
        )}
      </section>
      <SiteFooter />
    </div>
  );
}
