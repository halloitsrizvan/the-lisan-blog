import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PageHeader } from "@/components/page-header";
import { articles } from "@/lib/content";
import { useMemo, useState } from "react";

export const Route = createFileRoute("/archive")({
  head: () => ({
    meta: [
      { title: "Archive — The Light" },
      { name: "description", content: "Every piece ever published in The Light." },
      { property: "og:title", content: "Archive — The Light" },
      { property: "og:description", content: "Every piece ever published in The Light." },
    ],
  }),
  component: ArchivePage,
});

function ArchivePage() {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<string>("All");

  const cats = useMemo(() => ["All", ...Array.from(new Set(articles.map((a) => a.category)))], []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((a) => {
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
      <PageHeader eyebrow="The Archive" title="Every piece, kept" description="Browse and search everything we've published." />

      <section className="mx-auto max-w-5xl px-6 py-14">
        <div className="flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-center sm:justify-between">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search titles, authors, excerpts…"
            className="w-full rounded-full border border-border bg-background px-5 py-2.5 text-sm outline-none placeholder:text-muted-foreground focus:border-foreground sm:max-w-md"
          />
          <div className="flex flex-wrap gap-2">
            {cats.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`rounded-full border px-3 py-1 text-[11px] uppercase tracking-[0.15em] transition ${
                  cat === c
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
