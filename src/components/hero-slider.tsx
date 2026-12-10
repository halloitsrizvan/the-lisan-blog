import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import type { Article } from "@/lib/content";

interface Props {
  slides: Article[];
  intervalMs?: number;
}

export function HeroSlider({ slides, intervalMs = 6000 }: Props) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || slides.length < 2) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [paused, slides.length, intervalMs]);

  const go = (n: number) => setIndex((n + slides.length) % slides.length);

  return (
    <section
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
    >
      <div className="relative h-[78vh] min-h-[560px] w-full overflow-hidden bg-black">
        {slides.map((slide, i) => {
          const active = i === index;
          return (
            <div
              key={slide.slug}
              className={`absolute inset-0 transition-opacity duration-1000 ease-out ${active ? "opacity-100" : "pointer-events-none opacity-0"}`}
              aria-hidden={!active}
            >
              <Link
                to="/article/$slug"
                params={{ slug: slide.slug }}
                className="group block h-full w-full"
                tabIndex={active ? 0 : -1}
              >
                <img
                  src={slide.cover}
                  alt=""
                  className={`h-full w-full object-cover transition-transform ease-out ${active ? "scale-105 duration-[8000ms]" : "scale-100 duration-0"}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-black/10" />

                <div className="absolute inset-x-0 bottom-0 mx-auto max-w-5xl px-6 pb-20 text-primary-foreground sm:pb-24">
                  <div
                    className={`flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] transition-all duration-700 ${active ? "translate-y-0 opacity-100 delay-200" : "translate-y-4 opacity-0"}`}
                  >
                    <span className="gold-rule" />
                    <span>Featured</span>
                    <span className="opacity-60">·</span>
                    <span className="opacity-80">{slide.category}</span>
                  </div>
                  <h1
                    className={`mt-6 max-w-3xl font-serif text-3xl leading-[1.12] tracking-tight transition-all duration-700 sm:text-4xl md:text-5xl ${active ? "translate-y-0 opacity-100 delay-300" : "translate-y-6 opacity-0"}`}
                    lang={slide.language}
                    dir={slide.language === "ar" || slide.language === "ur" ? "rtl" : "ltr"}
                  >
                    {slide.title}
                  </h1>
                  <p
                    className={`mt-6 max-w-2xl text-base leading-relaxed opacity-90 transition-all duration-700 sm:text-lg ${active ? "translate-y-0 opacity-90 delay-[450ms]" : "translate-y-6 opacity-0"}`}
                  >
                    {slide.excerpt}
                  </p>
                  <div
                    className={`mt-8 flex items-center gap-4 transition-all duration-700 ${active ? "translate-y-0 opacity-100 delay-[600ms]" : "translate-y-6 opacity-0"}`}
                  >
                    <span className="inline-flex items-center gap-2 text-sm font-medium">
                      Read the story
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                    <span className="text-xs opacity-70">
                      By {slide.author} · {slide.readingTime} min read
                    </span>
                  </div>
                </div>
              </Link>
            </div>
          );
        })}

        {/* Controls */}
        {slides.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label="Previous slide"
              className="absolute left-4 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/30 bg-black/20 p-2 text-white backdrop-blur-sm transition hover:bg-black/40 sm:left-6"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label="Next slide"
              className="absolute right-4 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/30 bg-black/20 p-2 text-white backdrop-blur-sm transition hover:bg-black/40 sm:right-6"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <div className="absolute inset-x-0 bottom-6 z-10 flex justify-center gap-2">
              {slides.map((s, i) => (
                <button
                  key={s.slug}
                  onClick={() => setIndex(i)}
                  aria-label={`Go to slide ${i + 1}`}
                  className={`h-1 rounded-full transition-all ${i === index ? "w-10 bg-gold" : "w-5 bg-white/40 hover:bg-white/70"}`}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
