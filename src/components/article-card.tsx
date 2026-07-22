import { Link } from "@tanstack/react-router";
import type { Article } from "@/lib/content";

interface Props {
  article: Article;
  featured?: boolean;
  compact?: boolean;
  showExcerpt?: boolean;
  gridVariant?: boolean;
  overlayVariant?: boolean;
}

export function ArticleCard({ article, compact, featured, showExcerpt, gridVariant, overlayVariant }: Props) {
  if (overlayVariant) {
    return (
      <Link
        to="/article/$slug"
        params={{ slug: article.slug }}
        className="group relative flex h-full w-full overflow-hidden rounded-2xl"
      >
        <img
          src={article.cover}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
        <div className="relative mt-auto flex w-full flex-col justify-end p-6 text-white">
          <h3
            className={`font-medium leading-tight ${featured ? "text-2xl sm:text-3xl mb-3" : "text-lg sm:text-xl mb-2"}`}
            lang={article.language}
            dir={article.language === "ar" || article.language === "ur" ? "rtl" : "ltr"}
          >
            {article.title}
          </h3>
          {article.excerpt && (
            <p className={`line-clamp-2 text-sm text-white/80 max-w-md ${featured ? "mb-6" : "mb-4"}`}>
              {article.excerpt}
            </p>
          )}
          
          <div className={`flex items-center gap-3 text-xs font-medium text-white/90 ${featured ? "mb-6" : ""}`}>
            {article.authorImage ? (
              <div className="flex items-center gap-2">
                <img src={article.authorImage} alt="" className="h-6 w-6 rounded-full object-cover grayscale" />
                <span>{article.author}</span>
              </div>
            ) : (
              <span>{article.author}</span>
            )}
          </div>

          {featured && (
            <div className="w-fit rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-black transition-colors hover:bg-white/90 mt-2">
              More Detail →
            </div>
          )}
        </div>
      </Link>
    );
  }
  if (gridVariant) {
    return (
      <Link
        to="/article/$slug"
        params={{ slug: article.slug }}
        className="group flex flex-col gap-4"
      >
        <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-muted">
          <img
            src={article.cover}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
          />
        </div>
        <div className="flex flex-col">
          <h3
            className="text-lg font-medium tracking-tight text-foreground leading-tight transition-colors group-hover:text-brand"
            lang={article.language}
            dir={article.language === "ar" || article.language === "ur" ? "rtl" : "ltr"}
          >
            {article.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
            {article.excerpt}
          </p>
          <div className="mt-4 flex items-center gap-3 text-xs font-medium text-muted-foreground">
            {article.authorImage ? (
              <div className="flex items-center gap-2">
                <img src={article.authorImage} alt="" className="h-5 w-5 rounded-full object-cover grayscale" />
                <span className="text-foreground">{article.author}</span>
              </div>
            ) : (
              <span className="text-foreground">{article.author}</span>
            )}
            <span className="h-1 w-1 rounded-full bg-border" />
            <span>{article.date}</span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to="/article/$slug"
      params={{ slug: article.slug }}
      className={`group flex ${featured ? "flex-col" : "flex-row gap-6 items-center"}`}
    >
      <div className={`relative shrink-0 overflow-hidden rounded-2xl bg-muted ${
        featured ? "aspect-[6/3] w-full mb-6" : compact ? "aspect-square w-32" : "aspect-[4/3] w-48"
      }`}>
        <img
          src={article.cover}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
        />
      </div>
      <div className={`flex flex-col justify-center ${featured ? "" : "flex-1"}`}>
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="rounded-full border border-border px-3 py-1 text-xs font-medium text-muted-foreground">
            {article.category}
          </span>
          <span className="rounded-full border border-border px-3 py-1 text-xs font-medium text-muted-foreground">
            {article.languageLabel}
          </span>
        </div>
        <h3
          className={`font-semibold tracking-tight text-foreground transition-colors group-hover:text-brand ${
            featured ? "text-3xl sm:text-4xl" : "text-base"
          }`}
          lang={article.language}
          dir={article.language === "ar" || article.language === "ur" ? "rtl" : "ltr"}
        >
          {article.title}
        </h3>
        {(!compact || featured || showExcerpt) && (
          <p className="mt-3 line-clamp-2 text-xs text-muted-foreground">
            {article.excerpt}
          </p>
        )}
        <div className="mt-4 flex items-center gap-3 text-xs font-medium text-muted-foreground">
          {article.authorImage ? (
            <div className="flex items-center gap-2">
              <img src={article.authorImage} alt="" className="h-5 w-5 rounded-full object-cover grayscale" />
              <span className="text-foreground">{article.author}</span>
            </div>
          ) : (
            <span className="text-foreground">{article.author}</span>
          )}
        </div>
      </div>
    </Link>
  );
}
