interface Props {
  eyebrow?: string;
  title: string;
  description?: string;
}

export function PageHeader({ eyebrow, title, description }: Props) {
  return (
    <section className="border-b border-border bg-paper">
      <div className="mx-auto max-w-4xl px-6 py-20 text-center sm:py-24">
        {eyebrow && (
          <div className="flex items-center justify-center gap-3 text-[10px] uppercase tracking-[0.32em] text-gold">
            <span className="gold-rule" />
            {eyebrow}
            <span className="gold-rule" />
          </div>
        )}
        <h1 className="mt-6 font-serif text-5xl leading-[1.05] tracking-tight sm:text-6xl">
          {title}
        </h1>
        {description && (
          <p className="mx-auto mt-6 max-w-2xl font-serif text-xl italic leading-relaxed text-muted-foreground">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
