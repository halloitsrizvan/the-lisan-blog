import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ArticleCard } from "@/components/article-card";
import { PageHeader } from "@/components/page-header";
import { getArticlesByCategory } from "@/lib/content";

export const Route = createFileRoute("/poems")({
  head: () => ({
    meta: [
      { title: "Poems — The Light" },
      { name: "description", content: "Verse in English, Malayalam, Arabic, and Urdu." },
      { property: "og:title", content: "Poems — The Light" },
      { property: "og:description", content: "Verse from student poets." },
    ],
  }),
  component: PoemsPage,
});

function PoemsPage() {
  const items = getArticlesByCategory("poems");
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
