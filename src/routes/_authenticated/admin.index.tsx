import { createFileRoute, Link, useNavigate, useRouter } from "@tanstack/react-router";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { auth } from "@/integrations/firebase/client";
import { listArticlesAdmin, deleteArticle, updateArticle } from "@/lib/articles.functions";
import { Pencil, Plus, Trash2, LogOut, CheckCircle, XCircle } from "lucide-react";

export const Route = createFileRoute("/_authenticated/admin/")({
  head: () => ({ meta: [{ title: "Admin — IDAM" }, { name: "robots", content: "noindex" }] }),
  component: AdminHome,
});

function AdminHome() {
  const qc = useQueryClient();
  const navigate = useNavigate();
  const router = useRouter();

  const { data, isLoading, error } = useQuery({
    queryKey: ["admin", "articles"],
    queryFn: () => listArticlesAdmin(),
  });

  const del = useMutation({
    mutationFn: (id: string) => deleteArticle({ id }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin", "articles"] }),
  });

  const togglePublish = useMutation({
    mutationFn: ({ id, published }: { id: string, published: boolean }) => updateArticle({ id, patch: { published } }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin", "articles"] }),
  });

  async function signOut() {
    await qc.cancelQueries();
    qc.clear();
    await auth.signOut();
    router.invalidate();
    navigate({ to: "/auth", replace: true });
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-6xl flex-col sm:flex-row sm:items-center items-start justify-between gap-4 px-6 py-5">
          <div>
            <Link to="/" className="font-serif text-xl font-semibold">
              IDAM
            </Link>
            <span className="ml-3 text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
              Admin
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/admin/new"
              className="inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-xs uppercase tracking-[0.15em] text-primary-foreground"
            >
              <Plus className="h-3.5 w-3.5" /> New work
            </Link>
            <button
              onClick={signOut}
              className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-xs uppercase tracking-[0.15em] hover:bg-hover"
            >
              <LogOut className="h-3.5 w-3.5" /> Sign out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10">
        <h1 className="font-serif text-3xl">All works</h1>
        <p className="mt-1 text-sm text-muted-foreground">Articles, poems, and stories.</p>

        {isLoading && <p className="mt-8 text-sm text-muted-foreground">Loading…</p>}
        {error && (
          <p className="mt-8 text-sm text-destructive">
            {(error as Error).message}
          </p>
        )}

        {data && data.length === 0 && (
          <div className="mt-10 rounded-xl border border-dashed border-border p-10 text-center">
            <p className="text-muted-foreground">No works yet.</p>
            <Link
              to="/admin/new"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-xs uppercase tracking-[0.15em] text-primary-foreground"
            >
              <Plus className="h-3.5 w-3.5" /> Create the first
            </Link>
          </div>
        )}

        {data && data.length > 0 && (
          <div className="mt-8 overflow-x-auto overflow-y-hidden rounded-xl border border-border w-full">
            <table className="w-full text-sm min-w-[700px]">
              <thead className="bg-muted/40 text-left text-xs uppercase tracking-[0.15em] text-muted-foreground">
                <tr>
                  <th className="px-4 py-3">Title</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Lang</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3"></th>
                </tr>
              </thead>
              <tbody>
                {data.map((a: any) => (
                  <tr key={a.id} className="border-t border-border">
                    <td className="px-4 py-3">
                      <div className="font-medium">{a.title}</div>
                      <div className="text-xs text-muted-foreground">/{a.slug}</div>
                    </td>
                    <td className="px-4 py-3">{a.category}</td>
                    <td className="px-4 py-3">{a.language_label}</td>
                    <td className="px-4 py-3">
                      <span
                        className={
                          "inline-flex items-center rounded-full px-2 py-0.5 text-[10px] uppercase tracking-[0.15em] " +
                          (a.published
                            ? "bg-foreground/10 text-foreground"
                            : "bg-muted text-muted-foreground")
                        }
                      >
                        {a.published ? "Published" : "Draft"}
                      </span>
                      {a.featured && (
                        <span className="ml-2 inline-flex items-center rounded-full bg-primary/10 px-2 py-0.5 text-[10px] uppercase tracking-[0.15em] text-primary">
                          Featured
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => togglePublish.mutate({ id: a.id, published: !a.published })}
                          className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1 text-xs hover:bg-hover"
                        >
                          {a.published ? <><XCircle className="h-3 w-3" /> Unpublish</> : <><CheckCircle className="h-3 w-3 text-green-600" /> Publish</>}
                        </button>
                        <Link
                          to="/admin/edit/$id"
                          params={{ id: a.id }}
                          className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1 text-xs hover:bg-hover"
                        >
                          <Pencil className="h-3 w-3" /> Edit
                        </Link>
                        <button
                          onClick={() => {
                            if (confirm(`Delete "${a.title}"?`)) del.mutate(a.id);
                          }}
                          className="inline-flex items-center gap-1 rounded-full border border-destructive/40 px-3 py-1 text-xs text-destructive hover:bg-destructive/10"
                        >
                          <Trash2 className="h-3 w-3" /> Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}
