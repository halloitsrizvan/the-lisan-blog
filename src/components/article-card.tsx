import { Link } from "@tanstack/react-router";
import type { Article } from "@/lib/content";

interface Props {
  article: Article;
  compact?: boolean;
}

export function ArticleCard({ article, compact }: Props) {
  return (
    <Link
      to="/article/$slug"
      params={{ slug: article.slug }}
      className="group flex flex-col"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-muted">
        <img
          src={article.cover}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
        />
      </div>
      <div className="pt-5">
        <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-gold">
          <span>{article.category}</span>
          <span className="text-border">·</span>
          <span className="text-muted-foreground">{article.languageLabel}</span>
        </div>
        <h3
          className={`mt-3 font-serif ${compact ? "text-xl" : "text-2xl"} leading-snug text-foreground transition-colors group-hover:text-foreground/80`}
          lang={article.language}
          dir={article.language === "ar" || article.language === "ur" ? "rtl" : "ltr"}
        >
          {article.title}
        </h3>
        {!compact && (
          <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
            {article.excerpt}
          </p>
        )}
        <p className="mt-4 text-xs text-muted-foreground">
          By <span className="text-foreground">{article.author}</span>
          <span className="mx-2 text-border">·</span>
          {article.date}
          <span className="mx-2 text-border">·</span>
          {article.readingTime} min read
        </p>
      </div>
    </Link>
  );
}
