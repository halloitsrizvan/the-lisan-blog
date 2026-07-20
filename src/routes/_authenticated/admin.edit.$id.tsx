import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getArticleAdmin, updateArticle } from "@/lib/articles.functions";
import { ArticleForm } from "@/components/article-form";
import { ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/_authenticated/admin/edit/$id")({
  head: () => ({ meta: [{ title: "Edit piece — Admin" }, { name: "robots", content: "noindex" }] }),
  component: EditPage,
});

function EditPage() {
  const { id } = Route.useParams();
  const fetchOne = useServerFn(getArticleAdmin);
  const update = useServerFn(updateArticle);
  const navigate = useNavigate();
  const qc = useQueryClient();

  const { data, isLoading, error } = useQuery({
    queryKey: ["admin", "article", id],
    queryFn: () => fetchOne({ data: { id } }),
  });

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-5">
          <Link to="/admin" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" /> Back to admin
          </Link>
          <span className="font-serif text-lg">Edit piece</span>
        </div>
      </header>
      <main className="mx-auto max-w-4xl px-6 py-10">
        {isLoading && <p className="text-sm text-muted-foreground">Loading…</p>}
        {error && <p className="text-sm text-destructive">{(error as Error).message}</p>}
        {data && (
          <ArticleForm
            initial={{
              slug: data.slug,
              title: data.title,
              excerpt: data.excerpt ?? "",
              content: data.content ?? "",
              cover_url: data.cover_url ?? "",
              category: data.category,
              language: data.language as any,
              language_label: data.language_label,
              author_name: data.author_name ?? "",
              reading_time: data.reading_time,
              featured: data.featured,
              published: data.published,
            }}
            submitLabel="Save changes"
            onCancel={() => navigate({ to: "/admin" })}
            onSubmit={async (v) => {
              const patch = { ...v, cover_url: v.cover_url || null };
              await update({ data: { id, patch } });
              await qc.invalidateQueries({ queryKey: ["admin", "articles"] });
              await qc.invalidateQueries({ queryKey: ["admin", "article", id] });
              navigate({ to: "/admin" });
            }}
          />
        )}
      </main>
    </div>
  );
}
