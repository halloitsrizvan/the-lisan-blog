import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — The Light" },
      {
        name: "description",
        content:
          "The Light is the official digital literary magazine of LISAN Union, publishing student writing with care.",
      },
      { property: "og:title", content: "About — The Light" },
      { property: "og:description", content: "A literary magazine of LISAN Union." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <section className="mx-auto max-w-3xl px-6 pt-24 pb-16 text-center">
        <div className="flex items-center justify-center gap-3 text-[10px] uppercase tracking-[0.28em] text-gold">
          <span className="gold-rule" />
          About
          <span className="gold-rule" />
        </div>
        <h1 className="mt-6 font-serif text-5xl leading-tight sm:text-6xl">
          A home for student creativity
        </h1>
        <p className="mt-8 font-serif text-xl italic leading-relaxed text-muted-foreground">
          The Light is the official digital literary magazine of LISAN Union — a quiet place
          where student writing in English, Malayalam, Arabic, and Urdu is gathered, read
          with care, and archived for those who come after.
        </p>
      </section>

      <section className="mx-auto max-w-2xl px-6 pb-24">
        <div className="prose-editorial">
          <h2>Our mission</h2>
          <p>
            The Light exists to celebrate student writing — not to compete with it, not to
            hurry it, but to hold it well. We publish essays, poems, stories, reflections,
            and opinion pieces in four languages, and we treat every submission as if it
            mattered, because it does.
          </p>
          <blockquote>
            We believe that a small, well-kept magazine is a form of care.
          </blockquote>
          <h2>Editorial team</h2>
          <p>
            Our editors are students, alumni, and faculty who read on their own time. Every
            piece is read by at least two editors before it is accepted, and once accepted,
            it is edited slowly.
          </p>
          <h2>LISAN Union</h2>
          <p>
            LISAN Union is the literary and cultural collective from which The Light was
            born. We host readings, workshops, and translation circles. This magazine is our
            archive.
          </p>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
