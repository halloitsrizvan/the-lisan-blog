import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border bg-paper">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <Link to="/" aria-label="IDAM home">
                <img
                  src="/Minimal Teal Portal Logo.png"
                  alt="IDAM"
                  className="h-20 w-20 rounded-xl object-cover"
                />
              </Link>
              <span className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                LISAN Union
              </span>
            </div>
            <p className="mt-4 max-w-md font-serif text-lg italic leading-relaxed text-muted-foreground">
              Where every voice finds its light.
            </p>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground">
              The official digital literary magazine of LISAN Union — publishing student writing
              in English, Malayalam, Arabic, and Urdu.
            </p>
          </div>

          <div>
            <h4 className="text-[11px] uppercase tracking-[0.2em] text-foreground">Read</h4>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li><Link to="/articles" className="hover:text-foreground">Articles</Link></li>
              <li><Link to="/poems" className="hover:text-foreground">Poems</Link></li>
              <li><Link to="/stories" className="hover:text-foreground">Stories</Link></li>
              <li><Link to="/archive" className="hover:text-foreground">Archive</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] uppercase tracking-[0.2em] text-foreground">IDAM</h4>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li><Link to="/about" className="hover:text-foreground">About</Link></li>
              <li><Link to="/submit" className="hover:text-foreground">Submit</Link></li>
              <li><Link to="/authors" className="hover:text-foreground">Authors</Link></li>
              <li><a href="mailto:thelight@lisan.org" className="hover:text-foreground">Contact</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-border pt-8 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} IDAM — a publication of LISAN Union.</p>
          <p className="font-serif italic">Words that inspire. Stories that endure.</p>
        </div>
      </div>
    </footer>
  );
}
