import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Loader2 } from "lucide-react";
import { useState } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PageHeader } from "@/components/page-header";
import { submitPublicArticle } from "@/lib/articles.functions";
import { FirebaseError } from "firebase/app";
import { ZodError } from "zod";

export const Route = createFileRoute("/submit")({
  head: () => ({
    meta: [
      { title: "Submit your work — IDAM" },
      { name: "description", content: "Send your essay, poem, or story to IDAM. Our editors read every submission." },
      { property: "og:title", content: "Submit — IDAM" },
      { property: "og:description", content: "Send your writing to IDAM." },
    ],
  }),
  component: SubmitPage,
});

function SubmitPage() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      const formData = new FormData(e.currentTarget);
      const name = formData.get("name") as string;
      const email = formData.get("email") as string;
      const department = formData.get("department") as string;
      const title = formData.get("title") as string;
      const category = formData.get("category") as string;
      const languageLabel = formData.get("language") as string;
      const body = formData.get("body") as string;
      const note = formData.get("note") as string;

      let languageCode = "en";
      if (languageLabel === "Malayalam") languageCode = "ml";
      if (languageLabel === "Arabic") languageCode = "ar";
      if (languageLabel === "Urdu") languageCode = "ur";

      await submitPublicArticle({
        title,
        author_name: name,
        category,
        language: languageCode,
        language_label: languageLabel,
        content: body,
        excerpt: body.substring(0, 150) + (body.length > 150 ? "..." : ""),
        submitter_email: email,
        submitter_department: department,
        submitter_note: note,
      });

      setSubmitted(true);
    } catch (err: unknown) {
      console.error(err);
      if (err instanceof FirebaseError && err.code === "permission-denied") {
        setError("Submissions are currently unavailable. Please contact the editors.");
      } else if (err instanceof ZodError) {
        setError("Please check your submission and try again.");
      } else {
        setError("Failed to submit. Please check your connection and try again.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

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
              Submit another work
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            {error && <div role="alert" className="text-sm text-destructive">{error}</div>}
            <Field label="Your name">
              <input required maxLength={200} type="text" name="name" className="input" />
            </Field>
            <Field label="Email">
              <input required type="email" name="email" className="input" />
            </Field>
            <Field label="Department / Year">
              <input type="text" name="department" className="input" placeholder="e.g. English, 3rd year" />
            </Field>
            <Field label="Title of your work">
              <input required maxLength={300} type="text" name="title" className="input" />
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
                placeholder="Paste your work here…"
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
                disabled={isSubmitting}
                className="inline-flex items-center gap-2 rounded-full bg-foreground px-7 py-3 text-xs uppercase tracking-[0.22em] text-primary-foreground transition-colors hover:bg-foreground/90 disabled:opacity-50"
              >
                {isSubmitting && <Loader2 className="h-3 w-3 animate-spin" />}
                {isSubmitting ? "Sending..." : "Send submission"}
              </button>
            </div>
          </form>
        )}
      </section>

      <style>{`
        .input {
          width: 100%;
          background: transparent;
          border: 1px solid #d4d4d8;
          padding: 0.75rem 1rem;
          border-radius: 4px;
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
