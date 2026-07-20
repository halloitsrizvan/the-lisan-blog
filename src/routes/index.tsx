import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ArticleCard } from "@/components/article-card";
import { authors, categories, featuredArticle, latestArticles } from "@/lib/content";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      {/* HERO — featured story */}
      <section className="relative">
        <Link
          to="/article/$slug"
          params={{ slug: featuredArticle.slug }}
          className="group block"
        >
          <div className="relative h-[78vh] min-h-[560px] w-full overflow-hidden">
            <img
              src={featuredArticle.cover}
              alt=""
              width={1600}
              height={1000}
              className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/10" />

            <div className="absolute inset-x-0 bottom-0 mx-auto max-w-5xl px-6 pb-16 text-primary-foreground sm:pb-20">
              <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.28em]">
                <span className="gold-rule" />
                <span>Featured Story</span>
                <span className="opacity-60">·</span>
                <span className="opacity-80">{featuredArticle.category}</span>
              </div>
              <h1 className="mt-6 max-w-3xl font-serif text-5xl leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
                {featuredArticle.title}
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed opacity-85 sm:text-lg">
                {featuredArticle.excerpt}
              </p>
              <div className="mt-8 flex items-center gap-4">
                <span className="inline-flex items-center gap-2 text-sm font-medium">
                  Read the story
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
                <span className="text-xs opacity-70">
                  By {featuredArticle.author} · {featuredArticle.readingTime} min read
                </span>
              </div>
            </div>
          </div>
        </Link>
      </section>

      {/* MASTHEAD tagline */}
      <section className="border-b border-border bg-paper">
        <div className="mx-auto flex max-w-5xl flex-col items-center px-6 py-14 text-center">
          <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.32em] text-muted-foreground">
            <span className="gold-rule" />
            Volume I · Issue 03
            <span className="gold-rule" />
          </div>
          <p className="mt-6 max-w-2xl font-serif text-2xl italic leading-relaxed text-foreground sm:text-3xl">
            A literary magazine of student writing — essays, poems, and stories, gathered with care.
          </p>
        </div>
      </section>

      {/* LATEST */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="flex items-end justify-between border-b border-border pb-6">
          <div>
            <p className="text-[10px] uppercase tracking-[0.28em] text-gold">The Current Issue</p>
            <h2 className="mt-2 font-serif text-4xl sm:text-5xl">Latest Publications</h2>
          </div>
          <Link
            to="/archive"
            className="hidden text-xs uppercase tracking-[0.2em] text-muted-foreground hover:text-foreground sm:inline"
          >
            View archive →
          </Link>
        </div>

        <div className="mt-12 grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {latestArticles.slice(0, 6).map((a) => (
            <ArticleCard key={a.slug} article={a} />
          ))}
        </div>
      </section>

      {/* PULL QUOTE */}
      <section className="border-y border-border bg-paper">
        <div className="mx-auto max-w-4xl px-6 py-24 text-center">
          <span className="font-serif text-6xl leading-none text-gold">“</span>
          <blockquote className="mt-4 font-serif text-3xl italic leading-[1.35] text-foreground sm:text-4xl">
            Words are the bridge between hearts.
          </blockquote>
          <p className="mt-8 text-[11px] uppercase tracking-[0.28em] text-muted-foreground">
            — Editorial, The Light
          </p>
        </div>
      </section>

      {/* FEATURED AUTHORS */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="border-b border-border pb-6">
          <p className="text-[10px] uppercase tracking-[0.28em] text-gold">Voices</p>
          <h2 className="mt-2 font-serif text-4xl sm:text-5xl">Featured Writers</h2>
        </div>

        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {authors.map((author) => (
            <div key={author.id} className="group flex gap-5">
              <img
                src={author.photo}
                alt={author.name}
                width={800}
                height={800}
                loading="lazy"
                className="h-24 w-24 shrink-0 rounded-full object-cover grayscale transition-all duration-500 group-hover:grayscale-0"
              />
              <div>
                <h3 className="font-serif text-xl">{author.name}</h3>
                <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  {author.department}
                </p>
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                  {author.bio}
                </p>
                <p className="mt-3 text-xs text-gold">{author.posts} published works</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="border-t border-border bg-paper">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="border-b border-border pb-6">
            <p className="text-[10px] uppercase tracking-[0.28em] text-gold">Explore</p>
            <h2 className="mt-2 font-serif text-4xl sm:text-5xl">Categories</h2>
          </div>

          <div className="mt-12 grid gap-px overflow-hidden rounded-sm bg-border sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((c) => (
              <Link
                key={c.slug}
                to="/"
                className="group flex items-baseline justify-between bg-background px-8 py-10 transition-colors hover:bg-hover"
              >
                <div>
                  <h3 className="font-serif text-2xl">{c.name}</h3>
                  <p className="mt-2 max-w-xs text-sm text-muted-foreground">{c.desc}</p>
                </div>
                <span className="font-serif text-3xl italic text-gold">{c.count}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SUBMIT CTA */}
      <section className="mx-auto max-w-4xl px-6 py-24 text-center">
        <p className="text-[10px] uppercase tracking-[0.28em] text-gold">A Home for Student Creativity</p>
        <h2 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl">
          Have something to say? <em className="text-gold">We are listening.</em>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
          The Light publishes student writing in four languages. Submit an essay, poem, or story
          and our editors will read it with care.
        </p>
        <Link
          to="/submit"
          className="mt-10 inline-flex items-center gap-2 rounded-full bg-foreground px-7 py-3 text-xs uppercase tracking-[0.22em] text-primary-foreground transition-colors hover:bg-foreground/90"
        >
          Submit your work
          <ArrowRight className="h-4 w-4" />
        </Link>
      </section>

      <SiteFooter />
    </div>
  );
}
