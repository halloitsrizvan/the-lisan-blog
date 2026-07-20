import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PageHeader } from "@/components/page-header";
import { authors } from "@/lib/content";

export const Route = createFileRoute("/authors")({
  head: () => ({
    meta: [
      { title: "Authors — The Light" },
      { name: "description", content: "Meet the student writers behind The Light." },
      { property: "og:title", content: "Authors — The Light" },
      { property: "og:description", content: "Meet the student writers behind The Light." },
    ],
  }),
  component: AuthorsPage,
});

function AuthorsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <PageHeader eyebrow="Voices" title="Our Authors" description="The students who make The Light — writers, poets, essayists." />
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
          {authors.map((author) => (
            <Link
              key={author.id}
              to="/author/$id"
              params={{ id: author.id }}
              className="group flex flex-col items-center text-center"
            >
              <img
                src={author.photo}
                alt={author.name}
                loading="lazy"
                className="h-40 w-40 rounded-full object-cover grayscale transition-all duration-500 group-hover:grayscale-0"
              />
              <h3 className="mt-6 font-serif text-2xl">{author.name}</h3>
              <p className="mt-2 text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                {author.department}
              </p>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
                {author.bio}
              </p>
              <p className="mt-4 text-xs text-gold">{author.posts} published works</p>
            </Link>
          ))}
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}
