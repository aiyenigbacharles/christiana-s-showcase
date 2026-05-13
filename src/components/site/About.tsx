import { Reveal } from "./Reveal";
import aboutPortrait from "@/assets/tiana-2.jpg";

const skills = [
  "Figma",
  "Framer",
  "Zapier",
  "No-Code",
  "AI Workflows",
  "Product Design",
  "UX Research",
  "Virtual Assistance",
];

export function About() {
  return (
    <section id="about" className="px-6 py-24 md:py-32">
      <div className="max-w-6xl mx-auto">
        <div className="relative rounded-3xl overflow-hidden min-h-[600px] md:min-h-[700px]">

          {/* Background portrait — pushed right so face is visible */}
          <div className="absolute inset-0 z-0">
            <img
              src={aboutPortrait}
              alt="Christiana Salawudeen"
              className="w-full h-full object-cover"
              style={{ objectPosition: "70% top" }}
            />
            {/* Strong left-side gradient so text is readable, fades out before her face */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to right, rgba(8,8,10,0.98) 0%, rgba(8,8,10,0.95) 30%, rgba(8,8,10,0.75) 48%, rgba(8,8,10,0.15) 68%, rgba(8,8,10,0.0) 85%)",
              }}
            />
            {/* Bottom fade to blend into page bg */}
            <div
              className="absolute inset-x-0 bottom-0 h-20"
              style={{
                background:
                  "linear-gradient(to top, rgba(8,8,10,1) 0%, transparent 100%)",
              }}
            />
          </div>

          {/* Content — constrained to left ~55% */}
          <div className="relative z-10 flex flex-col justify-center min-h-[600px] md:min-h-[700px] p-8 md:p-14 max-w-[55%]">
            <Reveal>
              <p className="text-xs uppercase tracking-[0.25em] text-white/50 mb-8">
                ✦ About
              </p>
            </Reveal>

            <Reveal delay={80}>
              <h2 className="font-display font-bold text-[28px] md:text-[44px] leading-[1.05] tracking-tight text-white">
                The designer who
                <br />
                also{" "}
                <em className="font-serif-italic text-primary">
                  runs the room.
                </em>
              </h2>
            </Reveal>

            <Reveal delay={160}>
              <div className="mt-7 space-y-4 text-white/65 leading-relaxed text-sm md:text-[15px]">
                <p>
                  I'm Christiana Salawudeen; a Product Designer and Virtual Assistant with 2+
                  years of experience helping founders and startups simplify workflows and ship
                  polished digital products.
                </p>
                <p>
                  My background is unusual: I studied Industrial Chemistry at Osun State
                  University, then discovered UX design and never looked back. I combine creative
                  problem-solving with operational rigor — I don't just design interfaces, I build
                  the systems around them.
                </p>
                <p>
                  I'm also an active volunteer with Gifting Hands Initiative, supporting menstrual
                  health awareness and education for girls across Nigeria.
                </p>
              </div>
            </Reveal>

            <Reveal delay={240}>
              <div className="mt-8 flex flex-wrap gap-2">
                {skills.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-white/20 px-4 py-1.5 text-xs font-medium text-white/60 hover:border-primary/50 hover:text-white/90 transition-colors duration-300"
                    style={{ backgroundColor: "rgba(255,255,255,0.05)" }}
                  >
                    {s}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

        </div>
      </div>
    </section>
  );
}