import { Link } from "@tanstack/react-router";
import { Menu, Search, X } from "lucide-react";
import { useState } from "react";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/articles", label: "Articles" },
  { to: "/poems", label: "Poems" },
  { to: "/stories", label: "Stories" },
  { to: "/archive", label: "Archive" },
  { to: "/about", label: "About" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-6">
        <Link to="/" aria-label="IDAM home" className="shrink-0">
          <img
            src="/Minimal Teal Portal Logo.png"
            alt="IDAM"
            className="h-14 w-14 rounded-lg object-cover"
          />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV.slice(1).map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-[13px] uppercase tracking-[0.15em] text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "text-foreground" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/archive"
            aria-label="Search"
            className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-hover hover:text-foreground"
          >
            <Search className="h-4 w-4" />
          </Link>
          <Link
            to="/submit"
            className="hidden rounded-full border border-foreground/80 px-4 py-1.5 text-xs uppercase tracking-[0.15em] text-foreground transition-colors hover:bg-foreground hover:text-primary-foreground sm:inline-flex"
          >
            Submit
          </Link>
          <button
            aria-label="Menu"
            onClick={() => setOpen(true)}
            className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-hover hover:text-foreground lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur-md lg:hidden">
          <div className="flex h-16 items-center justify-between border-b border-border/70 px-6">
            <Link to="/" aria-label="IDAM home" onClick={() => setOpen(false)}>
              <img
                src="/Minimal Teal Portal Logo.png"
                alt="IDAM"
                className="h-14 w-14 rounded-lg object-cover"
              />
            </Link>
            <button
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="rounded-full p-2 hover:bg-hover"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav className="flex flex-col px-6 py-8 bg-background/95 backdrop-blur-md">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="border-b border-border/60 py-4 font-serif text-2xl text-foreground"
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/submit"
              onClick={() => setOpen(false)}
              className="mt-6 inline-flex items-center justify-center rounded-full bg-foreground px-5 py-3 text-xs uppercase tracking-[0.2em] text-primary-foreground"
            >
              Submit your work
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
