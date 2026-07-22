import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getArticleAdmin, updateArticle } from "@/lib/articles.functions";
import { ArticleForm } from "@/components/article-form";
import { ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/_authenticated/admin/edit/$id")({
  head: () => ({ meta: [{ title: "Edit work — Admin" }, { name: "robots", content: "noindex" }] }),
  component: EditPage,
});

function EditPage() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const qc = useQueryClient();

  const { data, isLoading, error } = useQuery({
    queryKey: ["admin", "article", id],
    queryFn: () => getArticleAdmin({ id }),
  });

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-5">
          <Link to="/admin" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" /> Back to admin
          </Link>
          <span className="font-serif text-lg">Edit work</span>
        </div>
      </header>
      <main className="mx-auto max-w-4xl px-6 py-10">
        {isLoading && <p className="text-sm text-muted-foreground">Loading…</p>}
        {error && <p className="text-sm text-destructive">{(error as Error).message}</p>}
        {data && (
          <>
            {(data.submitter_email || data.submitter_department || data.submitter_note) && (
              <div className="mb-8 rounded-lg border border-border bg-muted/30 p-6 text-sm">
                <h2 className="mb-4 font-semibold uppercase tracking-wider text-[10px] text-muted-foreground">Submitter Info</h2>
                <div className="grid gap-3 text-muted-foreground">
                  {data.submitter_email && <p><strong className="text-foreground font-medium">Email:</strong> {data.submitter_email}</p>}
                  {data.submitter_department && <p><strong className="text-foreground font-medium">Department:</strong> {data.submitter_department}</p>}
                  {data.submitter_note && <p><strong className="text-foreground font-medium">Note:</strong> {data.submitter_note}</p>}
                </div>
              </div>
            )}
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
                author_image_url: data.author_image_url ?? "",
                reading_time: data.reading_time,
                featured: data.featured,
                published: data.published,
              }}
              submitLabel="Save changes"
              onCancel={() => navigate({ to: "/admin" })}
              onSubmit={async (v) => {
                const patch = { ...v, cover_url: v.cover_url || null, author_image_url: v.author_image_url || null };
                await updateArticle({ id, patch });
                await qc.invalidateQueries({ queryKey: ["admin", "articles"] });
                await qc.invalidateQueries({ queryKey: ["admin", "article", id] });
                navigate({ to: "/admin" });
              }}
            />
          </>
        )}
      </main>
    </div>
  );
}
