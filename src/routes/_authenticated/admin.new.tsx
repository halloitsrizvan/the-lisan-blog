import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQueryClient } from "@tanstack/react-query";
import { createArticle } from "@/lib/articles.functions";
import { ArticleForm, emptyArticle } from "@/components/article-form";
import { ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/_authenticated/admin/new")({
  head: () => ({ meta: [{ title: "New piece — Admin" }, { name: "robots", content: "noindex" }] }),
  component: NewPage,
});

function NewPage() {
  const create = useServerFn(createArticle);
  const navigate = useNavigate();
  const qc = useQueryClient();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-5">
          <Link to="/admin" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" /> Back to admin
          </Link>
          <span className="font-serif text-lg">New piece</span>
        </div>
      </header>
      <main className="mx-auto max-w-4xl px-6 py-10">
        <ArticleForm
          initial={emptyArticle}
          submitLabel="Create"
          onCancel={() => navigate({ to: "/admin" })}
          onSubmit={async (v) => {
            const payload = { ...v, cover_url: v.cover_url || null };
            await create({ data: payload });
            await qc.invalidateQueries({ queryKey: ["admin", "articles"] });
            navigate({ to: "/admin" });
          }}
        />
      </main>
    </div>
  );
}
