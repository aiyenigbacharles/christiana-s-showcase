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
      className="relative min-h-[100svh] w-full flex flex-col bg-background overflow-hidden"
    >
      {/* Headline */}
      <div className="relative z-10 px-5 md:px-10 pt-32 md:pt-36 text-center">
        <p className="text-[11px] md:text-xs uppercase tracking-[0.32em] text-muted-foreground mb-5">
          Christiana Salawudeen — Abuja, Nigeria
        </p>
        <h1 className="font-display font-semibold uppercase tracking-[-0.045em] leading-[0.88] text-foreground text-[15vw] md:text-[8.5vw]">
          <span className="block">Product</span>
          <span className="block">
            <span className="font-serif-italic font-normal text-primary lowercase tracking-tight pr-2">
              &amp;
            </span>
            Designer
          </span>
        </h1>
      </div>

      {/* Portrait — contained, framed */}
      <div className="relative z-0 flex-1 flex items-end justify-center px-5 md:px-10 mt-[-4vw] md:mt-[-3vw]">
        <div className="relative w-full max-w-[420px] md:max-w-[520px] aspect-[3/4] rounded-[28px] overflow-hidden ring-1 ring-white/10 shadow-[0_40px_120px_-30px_rgba(108,71,255,0.45)]">
          <img
            src={heroPortrait}
            alt="Christiana Salawudeen"
            className="absolute inset-0 w-full h-full object-cover object-center select-none"
            draggable={false}
          />
          {/* Soft top gradient on image so it blends with bg */}
          <div className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-background/70 to-transparent pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#intro"
        className="hidden md:flex absolute right-8 bottom-24 z-20 flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
      >
        <span className="relative flex items-center justify-center w-6 h-9 rounded-full border border-current">
          <span className="absolute top-1.5 w-1 h-1 rounded-full bg-current animate-scroll-dot" />
        </span>
        <span className="text-[10px] uppercase tracking-[0.2em]">Scroll</span>
      </a>

      {/* Bottom marquee strip */}
      <div className="relative z-10 mt-10 border-t border-border bg-background/60 backdrop-blur-sm">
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
