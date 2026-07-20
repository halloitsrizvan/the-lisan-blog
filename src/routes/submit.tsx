import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PageHeader } from "@/components/page-header";

export const Route = createFileRoute("/submit")({
  head: () => ({
    meta: [
      { title: "Submit your work — The Light" },
      { name: "description", content: "Send your essay, poem, or story to The Light. Our editors read every submission." },
      { property: "og:title", content: "Submit — The Light" },
      { property: "og:description", content: "Send your writing to The Light." },
    ],
  }),
  component: SubmitPage,
});

function SubmitPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <PageHeader
        eyebrow="A Home for Student Creativity"
        title="Submit your work"
        description="Essays, poems, and stories in English, Malayalam, Arabic, or Urdu — we read everything."
      />

      <section className="mx-auto max-w-2xl px-6 py-16">
        {submitted ? (
          <div className="rounded-sm border border-border bg-paper p-10 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-gold" />
            <h2 className="mt-6 font-serif text-3xl">Thank you</h2>
            <p className="mt-4 text-muted-foreground">
              Your submission has been received. Our editors will get back to you within 2–3 weeks.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="mt-8 text-xs uppercase tracking-[0.22em] text-muted-foreground underline hover:text-foreground"
            >
              Submit another piece
            </button>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="space-y-6"
          >
            <Field label="Your name">
              <input required type="text" name="name" className="input" />
            </Field>
            <Field label="Email">
              <input required type="email" name="email" className="input" />
            </Field>
            <Field label="Department / Year">
              <input type="text" name="department" className="input" placeholder="e.g. English, 3rd year" />
            </Field>
            <Field label="Title of your piece">
              <input required type="text" name="title" className="input" />
            </Field>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Category">
                <select required name="category" className="input">
                  <option value="">Choose…</option>
                  <option>Essay</option>
                  <option>Poem</option>
                  <option>Story</option>
                  <option>Reflection</option>
                  <option>Opinion</option>
                </select>
              </Field>
              <Field label="Language">
                <select required name="language" className="input">
                  <option value="">Choose…</option>
                  <option>English</option>
                  <option>Malayalam</option>
                  <option>Arabic</option>
                  <option>Urdu</option>
                </select>
              </Field>
            </div>
            <Field label="Your writing">
              <textarea
                required
                name="body"
                rows={12}
                className="input resize-y font-serif leading-relaxed"
                placeholder="Paste your piece here…"
              />
            </Field>
            <Field label="A short note to the editors (optional)">
              <textarea name="note" rows={3} className="input" />
            </Field>

            <div className="flex items-center justify-between pt-4">
              <p className="text-xs text-muted-foreground">
                By submitting, you confirm this is your original work.
              </p>
              <button
                type="submit"
                className="rounded-full bg-foreground px-7 py-3 text-xs uppercase tracking-[0.22em] text-primary-foreground transition-colors hover:bg-foreground/90"
              >
                Send submission
              </button>
            </div>
          </form>
        )}
      </section>

      <style>{`
        .input {
          width: 100%;
          background: transparent;
          border: 1px solid hsl(var(--border));
          padding: 0.75rem 1rem;
          border-radius: 2px;
          font-size: 0.9rem;
          outline: none;
          transition: border-color 0.2s;
          color: hsl(var(--foreground));
        }
        .input:focus { border-color: hsl(var(--foreground)); }
      `}</style>

      <SiteFooter />
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">{label}</span>
      <div className="mt-2">{children}</div>
    </label>
  );
}
