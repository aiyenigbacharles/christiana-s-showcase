import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Process", href: "#process" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
      // hide when scrolling down past 120, show when scrolling up
      if (y > 120 && y > lastY.current) setHidden(true);
      else setHidden(false);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-transform duration-500 ease-out ${
          hidden ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <div
          className={`flex items-center justify-between px-4 md:px-8 transition-all duration-300 ${
            scrolled ? "py-3" : "py-5 md:py-6"
          }`}
        >
          <a
            href="#top"
            className={`inline-flex items-center rounded-full font-display font-semibold tracking-tight transition-all duration-300 ${
              scrolled
                ? "glass-nav border border-border/60 px-4 h-11 text-base md:text-lg"
                : "px-1 text-2xl md:text-3xl"
            }`}
          >
            Christiana<span className="text-primary">.</span>
          </a>

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-2 rounded-full glass-nav border border-border/60 px-5 h-11 text-sm font-medium hover:border-foreground/40 transition-colors"
            >
              Let's work together
            </a>

            <button
              onClick={() => setOpen(true)}
              aria-label="Menu"
              className="size-11 rounded-full glass-nav border border-border/60 flex items-center justify-center hover:border-foreground/40 transition-colors"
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
