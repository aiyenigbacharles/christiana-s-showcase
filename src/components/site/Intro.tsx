import { Reveal } from "./Reveal";

export function Intro() {
  return (
    <section id="intro" className="px-5 md:px-10 py-24 md:py-40 border-t border-border">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
        <Reveal className="md:col-span-3">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            ✦ Introduction
          </p>
        </Reveal>
        <Reveal delay={120} className="md:col-span-9">
          <p className="font-display text-[26px] md:text-[46px] leading-[1.18] md:leading-[1.15] tracking-[-0.03em] font-medium">
            Christiana Salawudeen is a{" "}
            <span className="font-serif-italic text-primary">Product Designer</span> and{" "}
            <span className="font-serif-italic text-primary">Virtual Assistant</span> based in
            Abuja, Nigeria — helping founders ship beautiful digital products and run smarter
            operations from anywhere in the world.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
