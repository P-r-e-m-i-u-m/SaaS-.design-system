import { useState, useEffect } from "react";
import { cn } from "../../utils/cn";
import { Button } from "../ui/Button";

const links = ["Features", "How It Works", "Pricing", "Testimonials"];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-[var(--background)]/90 backdrop-blur-md border-b border-[var(--border)] shadow-sm"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 group">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg gradient-bg shadow-accent">
            <svg className="h-4 w-4 text-white" viewBox="0 0 16 16" fill="currentColor">
              <circle cx="8" cy="8" r="3" />
              <circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </span>
          <span className="font-display text-lg text-[var(--foreground)]">Nucleus</span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace(/\s+/g, "-")}`}
              className="text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors duration-200"
            >
              {link}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Button variant="ghost" size="sm">Sign in</Button>
          <Button variant="primary" size="sm" arrow>Get started</Button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2 rounded-lg hover:bg-[var(--muted)] transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={cn("block h-0.5 w-5 bg-[var(--foreground)] transition-all duration-200", menuOpen && "translate-y-2 rotate-45")} />
          <span className={cn("block h-0.5 w-5 bg-[var(--foreground)] transition-all duration-200", menuOpen && "opacity-0")} />
          <span className={cn("block h-0.5 w-5 bg-[var(--foreground)] transition-all duration-200", menuOpen && "-translate-y-2 -rotate-45")} />
        </button>
      </div>

      {/* Mobile menu */}
      <div className={cn(
        "md:hidden overflow-hidden transition-all duration-300 border-b border-[var(--border)] bg-[var(--background)]",
        menuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
      )}>
        <nav className="px-6 py-4 flex flex-col gap-4">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace(/\s+/g, "-")}`}
              onClick={() => setMenuOpen(false)}
              className="text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors"
            >
              {link}
            </a>
          ))}
          <div className="flex flex-col gap-2 pt-2 border-t border-[var(--border)]">
            <Button variant="secondary" size="sm">Sign in</Button>
            <Button variant="primary" size="sm" arrow>Get started</Button>
          </div>
        </nav>
      </div>
    </header>
  );
}
