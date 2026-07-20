import { useState, type FormEvent } from "react";

export interface ArticleFormValues {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  cover_url: string;
  category: string;
  language: "en" | "ml" | "ar" | "ur";
  language_label: string;
  author_name: string;
  reading_time: number;
  featured: boolean;
  published: boolean;
}

const LANGS: { value: ArticleFormValues["language"]; label: string }[] = [
  { value: "en", label: "English" },
  { value: "ml", label: "മലയാളം" },
  { value: "ar", label: "العربية" },
  { value: "ur", label: "اردو" },
];

const CATEGORIES = ["Essay", "Reflection", "Opinion", "Poem", "Story"];

export const emptyArticle: ArticleFormValues = {
  slug: "",
  title: "",
  excerpt: "",
  content: "",
  cover_url: "",
  category: "Essay",
  language: "en",
  language_label: "English",
  author_name: "",
  reading_time: 5,
  featured: false,
  published: true,
};

export function ArticleForm({
  initial,
  submitLabel,
  onSubmit,
  onCancel,
}: {
  initial: ArticleFormValues;
  submitLabel: string;
  onSubmit: (v: ArticleFormValues) => Promise<void> | void;
  onCancel?: () => void;
}) {
  const [v, setV] = useState<ArticleFormValues>(initial);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  function set<K extends keyof ArticleFormValues>(k: K, val: ArticleFormValues[K]) {
    setV((prev) => ({ ...prev, [k]: val }));
  }

  async function handle(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await onSubmit(v);
    } catch (err: any) {
      setError(err?.message ?? "Failed to save");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handle} className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Title" required>
          <input
            className="input"
            required
            value={v.title}
            onChange={(e) => set("title", e.target.value)}
          />
        </Field>
        <Field label="Slug (URL)" required hint="lowercase-with-dashes">
          <input
            className="input"
            required
            pattern="[a-z0-9\-]+"
            value={v.slug}
            onChange={(e) => set("slug", e.target.value)}
          />
        </Field>
      </div>

      <Field label="Excerpt">
        <textarea
          className="input min-h-[80px]"
          value={v.excerpt}
          onChange={(e) => set("excerpt", e.target.value)}
        />
      </Field>

      <Field label="Content" hint="Paragraphs separated by blank lines.">
        <textarea
          className="input min-h-[300px] font-serif text-base leading-relaxed"
          value={v.content}
          onChange={(e) => set("content", e.target.value)}
        />
      </Field>

      <div className="grid gap-4 md:grid-cols-3">
        <Field label="Category">
          <select
            className="input"
            value={v.category}
            onChange={(e) => set("category", e.target.value)}
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </Field>
        <Field label="Language">
          <select
            className="input"
            value={v.language}
            onChange={(e) => {
              const lang = e.target.value as ArticleFormValues["language"];
              const label = LANGS.find((l) => l.value === lang)?.label ?? "English";
              set("language", lang);
              set("language_label", label);
            }}
          >
            {LANGS.map((l) => (
              <option key={l.value} value={l.value}>{l.label}</option>
            ))}
          </select>
        </Field>
        <Field label="Reading time (min)">
          <input
            type="number"
            min={1}
            max={240}
            className="input"
            value={v.reading_time}
            onChange={(e) => set("reading_time", Number(e.target.value))}
          />
        </Field>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Author name">
          <input
            className="input"
            value={v.author_name}
            onChange={(e) => set("author_name", e.target.value)}
          />
        </Field>
        <Field label="Cover image URL" hint="Optional. https://…">
          <input
            className="input"
            type="url"
            value={v.cover_url}
            onChange={(e) => set("cover_url", e.target.value)}
          />
        </Field>
      </div>

      <div className="flex flex-wrap gap-6">
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={v.published}
            onChange={(e) => set("published", e.target.checked)}
          />
          Published
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={v.featured}
            onChange={(e) => set("featured", e.target.checked)}
          />
          Featured on homepage
        </label>
      </div>

      {error && <p className="text-sm text-destructive">{error}</p>}

      <div className="flex justify-end gap-2 border-t border-border pt-6">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-full border border-border px-5 py-2 text-xs uppercase tracking-[0.15em] hover:bg-hover"
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          disabled={submitting}
          className="rounded-full bg-foreground px-6 py-2 text-xs uppercase tracking-[0.15em] text-primary-foreground disabled:opacity-60"
        >
          {submitting ? "Saving…" : submitLabel}
        </button>
      </div>

      <style>{`
        .input {
          width: 100%;
          border: 1px solid hsl(var(--border));
          background: hsl(var(--background));
          border-radius: 6px;
          padding: 0.5rem 0.75rem;
          font-size: 0.875rem;
        }
        .input:focus { outline: 2px solid hsl(var(--ring)); outline-offset: 1px; }
      `}</style>
    </form>
  );
}

function Field({
  label,
  hint,
  required,
  children,
}: {
  label: string;
  hint?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="text-xs uppercase tracking-[0.15em] text-muted-foreground">
        {label} {required && <span className="text-destructive">*</span>}
      </span>
      <div className="mt-1">{children}</div>
      {hint && <span className="mt-1 block text-xs text-muted-foreground">{hint}</span>}
    </label>
  );
}
