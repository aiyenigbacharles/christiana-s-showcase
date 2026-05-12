import { Mouse } from "lucide-react";
import heroPortrait from "@/assets/hero-portrait.jpg";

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
      className="relative min-h-screen w-full flex flex-col justify-end overflow-hidden bg-background"
    >
      {/* Portrait — centered, behind text */}
      <div className="absolute inset-0 flex items-end justify-center pointer-events-none">
        <img
          src={heroPortrait}
          alt="Christiana Salawudeen"
          width={1024}
          height={1280}
          className="h-[88vh] md:h-[92vh] w-auto object-contain object-bottom select-none"
          draggable={false}
        />
        {/* Top + bottom vignettes for legibility */}
        <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-background to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-background to-transparent" />
      </div>

      {/* Massive headline overlay */}
      <div className="relative z-10 px-5 md:px-10 pb-32 md:pb-40">
        <h1 className="font-display font-bold uppercase tracking-[-0.04em] leading-[0.85] text-foreground text-[19vw] md:text-[16.5vw] text-center">
          <span className="block">Product</span>
          <span className="block">
            <span className="font-serif-italic font-normal text-primary lowercase tracking-tight">
              &amp;
            </span>{" "}
            Designer
          </span>
        </h1>
      </div>

      {/* Scroll indicator */}
      <a
        href="#intro"
        className="absolute left-1/2 -translate-x-1/2 bottom-8 z-20 flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
      >
        <span className="relative flex items-center justify-center w-6 h-9 rounded-full border border-current">
          <span className="absolute top-1.5 w-1 h-1 rounded-full bg-current animate-scroll-dot" />
        </span>
        <span className="text-[10px] uppercase tracking-[0.2em]">Scroll</span>
      </a>

      {/* Bottom marquee strip */}
      <div className="relative z-10 border-t border-border bg-background/40 backdrop-blur-sm">
        <div className="marquee-mask overflow-hidden py-4">
          <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
            {[...tickerItems, ...tickerItems].map((t, i) => (
              <span
                key={i}
                className="flex items-center gap-8 px-6 text-xs md:text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground whitespace-nowrap"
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
