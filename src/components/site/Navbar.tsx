import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "@/hooks/use-theme";

const links = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Process", href: "#process" },
];

export function Navbar() {
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50">
        <div className="flex items-center justify-between px-5 md:px-10 py-5 md:py-7">
          <a href="#top" className="font-display text-2xl md:text-3xl font-bold tracking-tight">
            Christiana<span className="text-primary">.</span>
          </a>

          <div className="flex items-center gap-2">
            <button
              onClick={toggle}
              aria-label="Toggle theme"
              className="size-11 rounded-full glass-nav border border-border flex items-center justify-center hover:border-foreground/40 transition-colors"
            >
              {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
            </button>

            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-2 rounded-full glass-nav border border-border px-5 h-11 text-sm font-medium hover:border-foreground/40 transition-colors"
            >
              Let's work together
            </a>

            <button
              onClick={() => setOpen(true)}
              aria-label="Menu"
              className="size-11 rounded-full glass-nav border border-border flex items-center justify-center hover:border-foreground/40 transition-colors"
            >
              <Menu className="size-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen menu overlay */}
      <div
        className={`fixed inset-0 z-[60] bg-background transition-all duration-500 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex items-center justify-between px-5 md:px-10 py-5 md:py-7">
          <span className="font-display text-2xl md:text-3xl font-bold tracking-tight">
            Christiana<span className="text-primary">.</span>
          </span>
          <button
            onClick={() => setOpen(false)}
            aria-label="Close"
            className="size-11 rounded-full border border-border flex items-center justify-center hover:border-foreground/40"
          >
            <X className="size-4" />
          </button>
        </div>

        <nav className="px-6 md:px-16 mt-12 md:mt-24">
          <ul className="space-y-2 md:space-y-3">
            {links.map((l, i) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="group flex items-baseline gap-6 font-display text-[44px] md:text-[88px] leading-[1.05] font-bold tracking-tight text-foreground/70 hover:text-foreground transition-colors"
                >
                  <span className="font-sans text-xs md:text-sm text-muted-foreground tabular-nums">
                    0{i + 1}
                  </span>
                  <span>
                    {l.label}
                    <span className="inline-block ml-3 opacity-0 -translate-x-3 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-primary">
                      →
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-16 md:mt-24 flex flex-col md:flex-row md:items-end md:justify-between gap-8 text-sm">
            <div>
              <p className="text-muted-foreground mb-2">Get in touch</p>
              <a
                href="mailto:queenchristiana1999@gmail.com"
                className="font-display text-xl md:text-2xl font-semibold hover:text-primary transition-colors"
              >
                queenchristiana1999@gmail.com
              </a>
            </div>
            <p className="text-muted-foreground">Abuja, Nigeria · Available Worldwide</p>
          </div>
        </nav>
      </div>
    </>
  );
}
