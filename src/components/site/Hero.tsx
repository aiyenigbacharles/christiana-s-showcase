import { ArrowRight, Sparkles } from "lucide-react";

const tickerItems = [
  "Figma",
  "Framer",
  "Zapier",
  "UI/UX Design",
  "AI Automation",
  "No-Code Tools",
  "Virtual Assistance",
  "Product Design",
  "Wireframing",
  "Prototyping",
];

export function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-32 pb-16 overflow-hidden"
    >
      {/* radial blob */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 flex items-center justify-center"
      >
        <div className="size-[680px] rounded-full bg-primary/[0.06] blur-3xl" />
      </div>

      <div className="max-w-[820px] w-full text-center flex flex-col items-center gap-8">
        <div className="inline-flex items-center gap-2 rounded-pill border border-border bg-surface/60 px-4 py-1.5 text-xs font-medium tracking-wide animate-shimmer">
          <Sparkles className="size-3.5 text-primary" />
          Available for new projects
        </div>

        <h1 className="font-display font-bold leading-[1.02] tracking-tight text-[40px] md:text-[72px]">
          I <em className="text-primary not-italic font-display italic">design</em> products.
          <br />
          I <em className="text-secondary not-italic font-display italic">build</em> systems.
        </h1>

        <p className="text-muted-foreground text-base md:text-lg max-w-[640px] leading-relaxed">
          Product Designer & Virtual Assistant helping founders ship beautiful digital products
          and run smarter operations — from Abuja, Nigeria to the world.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <a
            href="#work"
            className="group inline-flex items-center justify-center gap-2 rounded-pill bg-primary text-primary-foreground px-7 h-12 text-sm font-medium shadow-soft hover:scale-[1.03] transition-transform"
          >
            View My Work
            <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 rounded-pill border border-border bg-background px-7 h-12 text-sm font-medium hover:bg-surface hover:scale-[1.03] transition-all"
          >
            Get In Touch
          </a>
        </div>
      </div>

      {/* Marquee */}
      <div className="mt-24 w-full marquee-mask overflow-hidden">
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          {[...tickerItems, ...tickerItems].map((t, i) => (
            <span
              key={i}
              className="flex items-center gap-8 px-6 text-sm font-light text-muted-foreground whitespace-nowrap"
            >
              {t}
              <span className="text-primary/40">·</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
