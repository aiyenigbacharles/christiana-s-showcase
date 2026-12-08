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

function Ticker({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className="overflow-hidden"
      style={{
        maskImage:
          "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
      }}
    >
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {[...tickerItems, ...tickerItems].map((t, i) => (
          <span
            key={i}
            className={`flex items-center whitespace-nowrap font-medium uppercase tracking-[0.18em] text-white/55 ${
              compact ? "gap-5 px-4 py-3 text-[10px]" : "gap-8 px-6 py-4 text-sm"
            }`}
          >
            {t}
            <span className="text-primary">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] w-full flex flex-col overflow-hidden"
    >
      {/* Background portrait + cinematic gradient */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroPortrait}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover"
          style={{ objectPosition: "65% 20%" }}
          draggable={false}
        />
        <div
          className="absolute inset-0 hidden md:block"
          style={{
            background:
              "linear-gradient(to bottom, rgba(5,6,10,0.62) 0%, rgba(5,6,10,0) 30%, rgba(5,6,10,0) 55%, rgba(5,6,10,0.80) 80%, rgba(5,6,10,0.94) 100%)",
          }}
        />
        <div
          className="absolute inset-0 md:hidden"
          style={{
            background:
              "linear-gradient(to bottom, rgba(5,6,10,0.14) 0%, rgba(5,6,10,0.08) 40%, rgba(5,6,10,0.62) 65%, rgba(5,6,10,0.95) 100%)",
          }}
        />
        {/* Cool-blue ambient glow, ember accent below */}
        <div
          aria-hidden
          className="absolute -top-1/4 -left-1/4 w-[70vmax] h-[70vmax] rounded-full blur-[120px] animate-orb"
          style={{ background: "#4da3ff", opacity: 0.1 }}
        />
        <div
          aria-hidden
          className="absolute -bottom-1/3 -right-1/4 w-[60vmax] h-[60vmax] rounded-full blur-[120px] animate-orb-slow"
          style={{ background: "#ff6a3d", opacity: 0.1 }}
        />
      </div>

      {/* Top label */}
      <div className="relative z-10 px-5 md:px-10 pt-24 md:pt-36">
        <Reveal>
          <p className="text-[10px] md:text-xs uppercase tracking-[0.3em] text-white/60 text-center">
            Christiana Salawudeen · Abuja, Nigeria
          </p>
        </Reveal>
      </div>

      {/* Face zone */}
      <div className="flex-1" />

      {/* Headline pinned to the dark zone */}
      <div className="relative z-10 px-5 md:px-10 pb-4 md:pb-6">
        <Reveal delay={80}>
          <h1
            className="font-display font-black uppercase tracking-[-0.04em] leading-[0.88] text-white md:text-left text-center"
            style={{ fontSize: "clamp(3.2rem, 11vw, 10rem)" }}
          >
            <span className="block">Product</span>
            <span className="block">
              Designer
              <span className="block md:inline md:ml-4 font-serif-italic font-normal normal-case text-primary text-[0.42em] tracking-normal align-middle">
                &amp; virtual assistant
              </span>
            </span>
          </h1>
        </Reveal>
        <Reveal delay={160}>
          <p className="mt-3 md:mt-4 text-white/55 text-xs md:text-sm text-center md:text-left tracking-wide">
            Helping founders ship polished digital products.
          </p>
        </Reveal>
      </div>

      {/* Scroll indicator — desktop only, keeps mobile clean */}
      <a
        href="#intro"
        className="hidden md:flex absolute right-8 bottom-28 z-20 flex-col items-center gap-2 text-white/50 hover:text-white transition-colors"
      >
        <span className="relative flex items-center justify-center w-6 h-9 rounded-full border border-current">
          <span className="absolute top-1.5 w-1 h-1 rounded-full bg-current animate-scroll-dot" />
        </span>
        <span className="text-[10px] uppercase tracking-[0.2em]">Scroll</span>
      </a>

      {/* Marquee flush to the bottom */}
      <div className="relative z-10 mt-4 border-t border-white/10 bg-black/40 backdrop-blur-sm">
        <Ticker />
      </div>
      <div className="md:hidden relative z-10 border-t border-white/10 bg-black/40 backdrop-blur-sm -mt-px">
        <Ticker compact />
      </div>
    </section>
  );
}
