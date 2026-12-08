import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import heroPortrait from "@/assets/tiana-1.jpg";
import aboutPortrait from "@/assets/tiana-2.jpg";
import ecommerceImg from "@/assets/projects/ecommerce.png";
import shopaImg from "@/assets/projects/shopa.png";

const links = [
  { label: "Home", href: "#top", scene: heroPortrait, tint: "#4da3ff", blurb: "Back to the beginning" },
  { label: "Work", href: "#work", scene: ecommerceImg, tint: "#ff6a3d", blurb: "Selected product design" },
  { label: "Services", href: "#services", scene: shopaImg, tint: "#ffc24d", blurb: "Design, automation & VA support" },
  { label: "About", href: "#about", scene: aboutPortrait, tint: "#4dffc3", blurb: "The human behind the pixels" },
  { label: "Contact", href: "#contact", scene: heroPortrait, tint: "#ff6a3d", blurb: "Let's build something great" },
];

function Orbs({ tint, dim }: { tint: string; dim: boolean }) {
  return (
    <div
      aria-hidden
      className="absolute inset-0 z-[1] overflow-hidden transition-opacity duration-700"
      style={{ opacity: dim ? 0 : 1 }}
    >
      <span
        className="absolute w-[42vmax] h-[42vmax] rounded-full blur-[90px] animate-orb"
        style={{ background: tint, opacity: 0.28, top: "-12%", left: "-8%" }}
      />
      <span
        className="absolute w-[34vmax] h-[34vmax] rounded-full blur-[80px] animate-orb-slow"
        style={{ background: tint, opacity: 0.2, bottom: "-10%", right: "-6%" }}
      />
      <span
        className="absolute w-[18vmax] h-[18vmax] rounded-full blur-[60px] animate-orb"
        style={{ background: "#4da3ff", opacity: 0.16, top: "30%", left: "55%" }}
      />
    </div>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [tapped, setTapped] = useState<number | null>(null);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
      if (y > 120 && y > lastY.current) setHidden(true);
      else setHidden(false);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // On touch devices there is no hover: first tap previews the scene, second follows the link.
  const onLinkTap = (i: number) => {
    if (tapped === i) return true;
    setTapped(i);
    setActive(i);
    return false;
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-transform duration-500 ease-out ${
          hidden && !open ? "-translate-y-full" : "translate-y-0"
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
              onClick={() => setOpen((o) => !o)}
              aria-label="Menu"
              aria-expanded={open}
              className="size-11 rounded-full glass-nav border border-border/60 flex items-center justify-center hover:border-foreground/40 transition-colors"
            >
              {open ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Feature menu: dark translucent panel over cinematic imagery */}
      <div
        className={`fixed inset-0 z-[60] transition-all duration-700 ease-out ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Scene layer */}
        <div className="absolute inset-0 z-0">
          {links.map((l, i) => (
            <img
              key={l.href}
              src={l.scene}
              alt=""
              aria-hidden="true"
              draggable={false}
              className="absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-out"
              style={{
                objectPosition: "60% 20%",
                opacity: open && active === i ? 1 : 0,
                transform: open && active === i ? "scale(1.02)" : "scale(1.08)",
              }}
            />
          ))}
          {/* Tint wash shifts with the hovered category */}
          <div
            className="absolute inset-0 transition-colors duration-1000"
            style={{
              background: `linear-gradient(to right, rgba(6,7,10,0.97) 0%, rgba(6,7,10,0.88) 38%, rgba(6,7,10,0.55) 60%, rgba(6,7,10,0.25) 100%)`,
            }}
          />
          <div
            className="absolute inset-0 transition-opacity duration-1000"
            style={{
              background: `radial-gradient(80% 90% at 75% 45%, ${links[active].tint}22 0%, transparent 60%)`,
            }}
          />
          <Orbs tint={links[active].tint} dim={!open} />
          <div className="absolute inset-0 bg-gradient-to-t from-[#06070a] via-transparent to-[#06070a]/60" />
        </div>

        {/* Panel content */}
        <div className="relative z-10 flex h-full flex-col">
          <div className="flex items-center justify-between px-5 md:px-10 py-5 md:py-7">
            <span className="font-display text-2xl md:text-3xl font-bold tracking-tight">
              Christiana<span className="text-primary">.</span>
            </span>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="size-11 rounded-full border border-white/20 glass-nav flex items-center justify-center hover:border-white/50 transition-colors"
            >
              <X className="size-4" />
            </button>
          </div>

          <nav className="flex-1 flex items-center px-6 md:px-16 overflow-y-auto">
            <ul className="space-y-1 md:space-y-2 py-6">
              {links.map((l, i) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onMouseEnter={() => setActive(i)}
                    onClick={(e) => {
                      if (!onLinkTap(i)) {
                        e.preventDefault();
                        return;
                      }
                      setOpen(false);
                    }}
                    className={`group flex items-baseline gap-4 md:gap-6 py-1 font-display text-[40px] md:text-[76px] leading-[1.05] font-bold tracking-tight transition-all duration-300 ${
                      active === i ? "text-white" : "text-white/45 hover:text-white/80"
                    }`}
                  >
                    <span className="font-sans text-xs md:text-sm text-white/40 tabular-nums w-7">
                      0{i + 1}
                    </span>
                    <span className="flex items-baseline gap-3 md:gap-5">
                      {l.label}
                      <span
                        aria-hidden
                        className="hidden md:inline-block size-3 rounded-full self-center transition-all duration-500"
                        style={{
                          background: l.tint,
                          boxShadow: `0 0 18px 2px ${l.tint}aa`,
                          opacity: active === i ? 1 : 0,
                          transform: active === i ? "scale(1)" : "scale(0.4)",
                        }}
                      />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="px-6 md:px-16 pb-8 md:pb-12">
            <div className="h-px w-full bg-white/10 mb-5" />
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 text-sm">
              <div>
                <p className="text-white/40 mb-1">{links[active].blurb}</p>
                <a
                  href="mailto:queenchristiana1999@gmail.com"
                  className="font-display text-lg md:text-2xl font-semibold text-white hover:text-primary transition-colors"
                >
                  queenchristiana1999@gmail.com
                </a>
              </div>
              <p className="text-white/40">Abuja, Nigeria · Available Worldwide</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
