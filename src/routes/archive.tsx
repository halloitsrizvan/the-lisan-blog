import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PageHeader } from "@/components/page-header";
import { Article } from "@/lib/content";
import { useMemo, useState } from "react";
import { collection, getDocs, query, orderBy } from "firebase/firestore";
import { db } from "@/integrations/firebase/client";
import { format } from "date-fns";

export const Route = createFileRoute("/archive")({
  head: () => ({
    meta: [
      { title: "Archive — Ezhuthu" },
      { name: "description", content: "Every work ever published in Ezhuthu." },
      { property: "og:title", content: "Archive — Ezhuthu" },
      { property: "og:description", content: "Every work ever published in Ezhuthu." },
    ],
  }),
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
  },
  component: ArchivePage,
});

function ArchivePage() {
  const { articles: items } = Route.useLoaderData();
  const [queryStr, setQueryStr] = useState("");
  const [cat, setCat] = useState<string>("All");

  const cats = useMemo(() => ["All", ...Array.from(new Set(items.map((a) => a.category)))], [items]);

  const filtered = useMemo(() => {
    const q = queryStr.trim().toLowerCase();
    return items.filter((a) => {
      const matchesCat = cat === "All" || a.category === cat;
      const matchesQ =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.author.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q);
      return matchesCat && matchesQ;
    });
  }, [query, cat]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <PageHeader eyebrow="The Archive" title="Every work, kept" description="Browse and search everything we've published." />

      <section className="mx-auto max-w-5xl px-6 py-14">
        <div className="flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-center sm:justify-between">
          <input
            type="search"
            value={queryStr}
            onChange={(e) => setQueryStr(e.target.value)}
            placeholder="Search titles, authors, excerpts…"
            className="w-full rounded-full border border-border bg-background px-5 py-2.5 text-sm outline-none placeholder:text-muted-foreground focus:border-foreground sm:max-w-md"
          />
          <div className="flex flex-wrap gap-2">
            {cats.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`rounded-full border px-3 py-1 text-[11px] uppercase tracking-[0.15em] transition ${cat === c
                    ? "border-foreground bg-foreground text-primary-foreground"
                    : "border-border text-muted-foreground hover:text-foreground"
                  }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <ul className="mt-10 divide-y divide-border">
          {filtered.map((a) => (
            <li key={a.slug}>
              <Link
                to="/article/$slug"
                params={{ slug: a.slug }}
                className="group grid grid-cols-[1fr_auto] items-baseline gap-6 py-6 transition-colors hover:bg-hover/40"
              >
                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-gold">
                    {a.category} · {a.languageLabel}
                  </p>
                  <h3
                    className="mt-2 font-serif text-2xl leading-snug transition-colors group-hover:text-foreground/70"
                    lang={a.language}
                    dir={a.language === "ar" || a.language === "ur" ? "rtl" : "ltr"}
                  >
                    {a.title}
                  </h3>
                  <p className="mt-1 text-xs text-muted-foreground">
                    By {a.author} · {a.readingTime} min read
                  </p>
                </div>
                <span className="text-xs text-muted-foreground">{a.date}</span>
              </Link>
            </li>
          ))}
          {filtered.length === 0 && (
            <li className="py-16 text-center text-muted-foreground">No results.</li>
          )}
        </ul>
      </section>

      <SiteFooter />
    </div>
  );
}
