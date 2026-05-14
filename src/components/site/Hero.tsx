import { Reveal } from "./Reveal";
import heroPortrait from "@/assets/tiana-1.jpg";

const tickerItems = [
  "Figma",
  "Framer",
  "Zapier",
  "UI/UX Design",
  "AI Automation",
  "No-Code",
  "Virtual Assistance",
  "Product Design",
  "Wireframing",
  "Prototyping",
];

export function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] w-full flex flex-col overflow-hidden"
    >
      {/* ── Background image ── */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroPortrait}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover"
          style={{ objectPosition: "65% 20%" }}
          draggable={false}
        />

        {/* DESKTOP gradient — dark top-left for label, clear center for her face, dark bottom for text */}
        <div
          className="absolute inset-0 hidden md:block"
          style={{
            background: [
              "linear-gradient(to bottom, rgba(0,0,0,0.60) 0%, rgba(0,0,0,0.0) 30%, rgba(0,0,0,0.0) 55%, rgba(0,0,0,0.80) 80%, rgba(0,0,0,0.92) 100%)",
            ].join(","),
          }}
        />

        {/* MOBILE gradient — very light at top (face zone), heavy at bottom (text zone) */}
        <div
          className="absolute inset-0 md:hidden"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.10) 0%, rgba(0,0,0,0.08) 40%, rgba(0,0,0,0.60) 65%, rgba(0,0,0,0.93) 100%)",
          }}
        />
      </div>

      {/* ══════════════════════════════════════════
          DESKTOP LAYOUT
      ══════════════════════════════════════════ */}
      <div className="hidden md:flex relative z-10 flex-col min-h-[100svh]">

        {/* Top label */}
        <div className="px-10 pt-36">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.32em] text-white/60 text-center">
              Christiana Salawudeen — Abuja, Nigeria
            </p>
          </Reveal>
        </div>

        {/* Spacer pushes headline to bottom */}
        <div className="flex-1" />

        {/* Headline — bottom-left, large, sitting on dark gradient */}
        <div className="px-10 pb-6">
          <Reveal delay={80}>
            <h1
              className="font-display font-black uppercase tracking-[-0.04em] leading-[0.88] text-white"
              style={{ fontSize: "clamp(5rem, 10vw, 10rem)" }}
            >
              <span className="block">Product</span>
              <span className="block">
                <span className="font-serif-italic font-normal text-primary lowercase tracking-tight pr-3">
                  &amp;
                </span>
                Designer
              </span>
            </h1>
          </Reveal>
        </div>

        {/* Scroll indicator */}
        <a
          href="#intro"
          className="absolute right-8 bottom-24 z-20 flex flex-col items-center gap-2 text-white/50 hover:text-white transition-colors"
        >
          <span className="relative flex items-center justify-center w-6 h-9 rounded-full border border-current">
            <span className="absolute top-1.5 w-1 h-1 rounded-full bg-current animate-scroll-dot" />
          </span>
          <span className="text-[10px] uppercase tracking-[0.2em]">Scroll</span>
        </a>

        {/* Marquee */}
        <div className="border-t border-white/10 bg-black/40 backdrop-blur-sm">
          <div
            className="overflow-hidden py-4"
            style={{
              maskImage: "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
              WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
            }}
          >
            <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
              {[...tickerItems, ...tickerItems].map((t, i) => (
                <span
                  key={i}
                  className="flex items-center gap-8 px-6 text-sm font-medium uppercase tracking-[0.18em] text-white/60 whitespace-nowrap"
                >
                  {t}
                  <span className="text-primary">✦</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════
          MOBILE LAYOUT
      ══════════════════════════════════════════ */}
      <div className="md:hidden relative z-10 flex flex-col min-h-[100svh]">

        {/* Top label — floats above her face in the clear zone */}
        <div className="px-5 pt-28">
          <Reveal>
            <p className="text-[10px] uppercase tracking-[0.28em] text-white/55 text-center">
              Christiana Salawudeen · Abuja, Nigeria
            </p>
          </Reveal>
        </div>

        {/* Spacer — her face occupies this middle space */}
        <div className="flex-1" />

        {/* Headline pinned to bottom dark zone */}
        <div className="px-5 pb-3">
          <Reveal delay={80}>
            <h1
              className="font-display font-black uppercase tracking-[-0.04em] leading-[0.88] text-white text-center"
              style={{ fontSize: "clamp(3.2rem, 14vw, 4.5rem)" }}
            >
              <span className="block">Product</span>
              <span className="block">
                <span className="font-serif-italic font-normal text-primary lowercase tracking-tight pr-2">
                  &amp;
                </span>
                Designer
              </span>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-2 text-white/50 text-[11px] text-center tracking-wide">
              Helping founders ship polished digital products.
            </p>
          </Reveal>
        </div>

        {/* Marquee flush to bottom */}
        <div className="mt-4 border-t border-white/10 bg-black/40 backdrop-blur-sm">
          <div
            className="overflow-hidden py-3"
            style={{
              maskImage: "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
              WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
            }}
          >
            <div className="flex w-max animate-marquee">
              {[...tickerItems, ...tickerItems].map((t, i) => (
                <span
                  key={i}
                  className="flex items-center gap-6 px-5 text-[10px] font-medium uppercase tracking-[0.18em] text-white/50 whitespace-nowrap"
                >
                  {t}
                  <span className="text-primary">✦</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}