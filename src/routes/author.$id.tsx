import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ArticleCard } from "@/components/article-card";
import { getAuthorById, getArticlesByAuthor, type Article } from "@/lib/content";

export const Route = createFileRoute("/author/$id")({
  loader: ({ params }) => {
    const author = getAuthorById(params.id);
    if (!author) throw notFound();
    return { author, works: getArticlesByAuthor(author.id) };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Author not found — The Light" }] };
    const a = loaderData.author;
    return {
      meta: [
        { title: `${a.name} — The Light` },
        { name: "description", content: a.bio },
        { property: "og:title", content: a.name },
        { property: "og:description", content: a.bio },
      ],
    };
  },
  component: AuthorPage,
  notFoundComponent: () => (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <div className="mx-auto max-w-2xl px-6 py-32 text-center">
        <h1 className="font-serif text-5xl">Author not found</h1>
        <Link to="/authors" className="mt-8 inline-block text-sm underline">Back to authors</Link>
      </div>
    </div>
  ),
});

function AuthorPage() {
  const { author, works } = Route.useLoaderData();
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <section className="mx-auto max-w-4xl px-6 pt-16 pb-8 text-center sm:pt-24">
        <Link
          to="/authors"
          className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-3 w-3" /> All authors
        </Link>
        <img
          src={author.photo}
          alt={author.name}
          className="mx-auto mt-10 h-36 w-36 rounded-full object-cover grayscale"
        />
        <h1 className="mt-8 font-serif text-5xl">{author.name}</h1>
        <p className="mt-3 text-[10px] uppercase tracking-[0.28em] text-gold">{author.department}</p>
        <p className="mx-auto mt-6 max-w-xl font-serif text-xl italic leading-relaxed text-muted-foreground">
          {author.bio}
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="border-b border-border pb-6">
          <p className="text-[10px] uppercase tracking-[0.28em] text-gold">Works</p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl">Published pieces</h2>
        </div>
        {works.length === 0 ? (
          <p className="mt-12 text-center text-muted-foreground">Nothing published yet.</p>
        ) : (
          <div className="mt-12 grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
            {works.map((a: Article) => <ArticleCard key={a.slug} article={a} />)}
          </div>
        )}
      </section>
      <SiteFooter />
    </div>
  );
}
