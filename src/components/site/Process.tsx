import { useState } from "react";
import { Reveal } from "./Reveal";

const steps = [
  {
    n: "01",
    label: "Discover",
    body: "I start by understanding the problem — your users, your constraints, your goals. Research, competitor analysis, and stakeholder alignment come first.",
    tint: "#4da3ff",
  },
  {
    n: "02",
    label: "Design",
    body: "Wireframes and flows before pixels. I map out the experience before I make it beautiful.",
    tint: "#ff6a3d",
  },
  {
    n: "03",
    label: "Build",
    body: "High-fidelity Figma designs, interactive prototypes, and design systems that developers love working with.",
    tint: "#ffc24d",
  },
  {
    n: "04",
    label: "Deliver",
    body: "Handoff with full documentation, asset exports, and ongoing support. I stay until it ships.",
    tint: "#4dffc3",
  },
];

export function Process() {
  const [active, setActive] = useState(0);

  return (
    <section className="px-5 md:px-10 py-20 md:py-32">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <p className="text-[10px] md:text-xs uppercase tracking-[0.28em] text-muted-foreground mb-6">
            ✦ Process
          </p>
          <h2 className="font-display font-bold text-[30px] md:text-[52px] leading-[1.05] tracking-tight max-w-3xl">
            A process built for{" "}
            <em className="font-serif-italic text-primary">clarity</em>.
          </h2>
        </Reveal>

        <Reveal>
          <div className="mt-12 md:mt-16 rounded-2xl bg-surface border border-border p-5 md:p-12 relative overflow-hidden">
            {/* Tinted glow follows the active step */}
            <span
              aria-hidden
              className="absolute -top-24 left-1/4 size-72 rounded-full blur-[90px] transition-all duration-700"
              style={{ background: steps[active].tint, opacity: 0.12 }}
            />

            <div className="relative flex flex-col md:flex-row md:items-center gap-1 md:gap-0 border-b border-border pb-4 md:pb-0">
              {steps.map((s, i) => (
                <button
                  key={s.n}
                  onClick={() => setActive(i)}
                  className={`flex-1 text-left md:text-center md:py-5 px-3 md:px-2 transition-colors relative rounded-lg md:rounded-none ${
                    active === i
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <span className="font-display text-xs md:text-sm tabular-nums" style={{ color: steps[i].tint }}>
                    {s.n}
                  </span>
                  <span className="ml-2.5 font-medium text-base md:text-lg">{s.label}</span>
                  {active === i && (
                    <span
                      className="hidden md:block absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 w-12 rounded-full transition-colors duration-500"
                      style={{ backgroundColor: s.tint }}
                    />
                  )}
                </button>
              ))}
            </div>

            <div key={active} className="relative mt-8 md:mt-10 max-w-2xl mx-auto text-center animate-fade-up">
              <p className="font-display text-xl md:text-3xl leading-snug text-foreground">
                {steps[active].body}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
