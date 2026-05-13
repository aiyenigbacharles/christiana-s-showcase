import { Reveal } from "./Reveal";
import heroPortrait from "@/assets/tiana-5.jpg";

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
      {/* Full-bleed background image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroPortrait}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-center"
          draggable={false}
        />
        {/* Gradient overlay: dark at top for text, lighter in middle to show her face, dark at bottom for ticker */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.25) 40%, rgba(0,0,0,0.50) 75%, rgba(0,0,0,0.85) 100%)",
          }}
        />
      </div>

      {/* Headline */}
      <div className="relative z-10 px-5 md:px-10 pt-32 md:pt-36 text-center">
        <Reveal>
          <p className="text-[11px] md:text-xs uppercase tracking-[0.32em] text-white/60 mb-5">
            Christiana Salawudeen - Abuja, Nigeria
          </p>
        </Reveal>
        <Reveal delay={80}>
          <h1 className="font-display font-semibold uppercase tracking-[-0.045em] leading-[0.88] text-white text-[15vw] md:text-[8.5vw]">
            <span className="block">Product</span>
            <span className="block">
              <span className="font-serif-italic font-normal text-primary lowercase tracking-tight pr-2">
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
        className="hidden md:flex absolute right-8 bottom-24 z-20 flex-col items-center gap-2 text-white/50 hover:text-white transition-colors"
      >
        <span className="relative flex items-center justify-center w-6 h-9 rounded-full border border-current">
          <span className="absolute top-1.5 w-1 h-1 rounded-full bg-current animate-scroll-dot" />
        </span>
        <span className="text-[10px] uppercase tracking-[0.2em]">Scroll</span>
      </a>

      {/* Spacer to push ticker to bottom */}
      <div className="flex-1" />

      {/* Bottom marquee strip */}
      <div className="relative z-10 border-t border-white/10 bg-black/30 backdrop-blur-sm">
        <div className="marquee-mask overflow-hidden py-4">
          <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
            {[...tickerItems, ...tickerItems].map((t, i) => (
              <span
                key={i}
                className="flex items-center gap-8 px-6 text-xs md:text-sm font-medium uppercase tracking-[0.18em] text-white/60 whitespace-nowrap"
              >
                {t}
                <span className="text-primary">✦</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}