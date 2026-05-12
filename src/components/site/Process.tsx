import { useState } from "react";
import { Reveal } from "./Reveal";

const steps = [
  {
    n: "01",
    label: "Discover",
    body: "I start by understanding the problem — your users, your constraints, your goals. Research, competitor analysis, and stakeholder alignment come first.",
  },
  {
    n: "02",
    label: "Design",
    body: "Wireframes and flows before pixels. I map out the experience before I make it beautiful.",
  },
  {
    n: "03",
    label: "Build",
    body: "High-fidelity Figma designs, interactive prototypes, and design systems that developers love working with.",
  },
  {
    n: "04",
    label: "Deliver",
    body: "Handoff with full documentation, asset exports, and ongoing support. I stay until it ships.",
  },
];

export function Process() {
  const [active, setActive] = useState(0);

  return (
    <section className="px-6 py-24 md:py-32">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <h2 className="font-display font-bold text-[30px] md:text-[48px] leading-[1.05] tracking-tight max-w-3xl">
            A process built for{" "}
            <em className="text-primary not-italic font-display italic">clarity</em>.
          </h2>
        </Reveal>

        <Reveal>
          <div className="mt-16 rounded-2xl bg-surface border border-border p-6 md:p-12">
            <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-0 border-b border-border pb-6 md:pb-0">
              {steps.map((s, i) => (
                <button
                  key={s.n}
                  onClick={() => setActive(i)}
                  className={`flex-1 text-left md:text-center md:py-5 px-4 md:px-2 transition-colors relative ${
                    active === i
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <span className="font-display text-sm md:text-base">{s.n}</span>
                  <span className="ml-3 font-medium text-base md:text-lg">{s.label}</span>
                  {active === i && (
                    <span className="hidden md:block absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 w-12 bg-primary rounded-full" />
                  )}
                </button>
              ))}
            </div>

            <div key={active} className="mt-10 max-w-2xl mx-auto text-center animate-fade-up">
              <p className="font-display text-2xl md:text-3xl leading-snug text-foreground">
                {steps[active].body}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
