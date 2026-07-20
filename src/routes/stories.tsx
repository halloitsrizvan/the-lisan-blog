import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ArticleCard } from "@/components/article-card";
import { PageHeader } from "@/components/page-header";
import { getArticlesByCategory } from "@/lib/content";

export const Route = createFileRoute("/stories")({
  head: () => ({
    meta: [
      { title: "Stories — The Light" },
      { name: "description", content: "Short fiction from student writers." },
      { property: "og:title", content: "Stories — The Light" },
      { property: "og:description", content: "Short fiction from student writers." },
    ],
  }),
  component: StoriesPage,
});

function StoriesPage() {
  const items = getArticlesByCategory("stories");
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <PageHeader eyebrow="Fiction" title="Stories" description="Short fiction — quiet, careful, human." />
      <section className="mx-auto max-w-7xl px-6 py-20">
        {items.length === 0 ? (
          <p className="text-center text-muted-foreground">No stories yet.</p>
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
