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
    <section id="about" className="px-4 md:px-6 py-16 md:py-32">
      <div className="max-w-6xl mx-auto">
        <div className="relative rounded-2xl md:rounded-3xl overflow-hidden">

          {/* ── MOBILE layout: stacked (image top, text below) ── */}
          <div className="block md:hidden">
            {/* Portrait — top half, face visible */}
            <div className="relative w-full h-72 overflow-hidden rounded-t-2xl">
              <img
                src={aboutPortrait}
                alt="Christiana Salawudeen"
                className="w-full h-full object-cover"
                style={{ objectPosition: "center 15%" }}
              />
              {/* Bottom fade into the dark text card below */}
              <div
                className="absolute inset-x-0 bottom-0 h-16"
                style={{ background: "linear-gradient(to top, #0a0a0a 0%, transparent 100%)" }}
              />
            </div>

            {/* Text card */}
            <div className="bg-[#0a0a0a] px-5 py-8 rounded-b-2xl border border-t-0 border-border">
              <p className="text-[10px] uppercase tracking-[0.25em] text-white/40 mb-5">
                ✦ About
              </p>
              <h2 className="font-display font-bold text-[32px] leading-[1.05] tracking-tight text-white">
                The designer who also{" "}
                <em className="font-serif-italic text-primary">
                  runs the room.
                </em>
              </h2>
              <div className="mt-5 space-y-4 text-white/60 leading-relaxed text-[15px]">
                <p>
                  I'm Christiana Salawudeen — a Product Designer and Virtual
                  Assistant with 2+ years of experience helping founders and
                  startups simplify workflows and ship polished digital products.
                </p>
                <p>
                  My background is unusual: I studied Industrial Chemistry at
                  Osun State University, then discovered UX design and never
                  looked back. I combine creative problem-solving with
                  operational rigor — I don't just design interfaces, I build
                  the systems around them.
                </p>
                <p>
                  I'm also an active volunteer with Gifting Hands Initiative,
                  supporting menstrual health awareness and education for girls
                  across Nigeria.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {skills.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-white/20 px-3 py-1.5 text-xs font-medium text-white/60"
                    style={{ backgroundColor: "rgba(255,255,255,0.06)" }}
                  >
                    {s}
                  </span>
                ))}
              </div>
              <a
                href="mailto:queenchristiana1999@gmail.com"
                className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-pill px-7 h-12 text-sm font-medium hover:scale-[1.02] transition-transform"
                style={{ backgroundColor: "#FF6A3D", color: "#0B0C12" }}
              >
                Work With Me
              </a>
            </div>
          </div>

          {/* ── DESKTOP layout: full-bleed background with left text ── */}
          <div className="hidden md:block relative min-h-[680px]">
            {/* Background portrait */}
            <div className="absolute inset-0 z-0">
              <img
                src={aboutPortrait}
                alt="Christiana Salawudeen"
                className="w-full h-full object-cover"
                style={{ objectPosition: "72% top" }}
              />
              {/* Left-to-right gradient: opaque left, transparent right */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to right, rgba(8,8,10,0.98) 0%, rgba(8,8,10,0.95) 32%, rgba(8,8,10,0.70) 50%, rgba(8,8,10,0.10) 70%, rgba(8,8,10,0.0) 85%)",
                }}
              />
              {/* Bottom fade */}
              <div
                className="absolute inset-x-0 bottom-0 h-20"
                style={{
                  background:
                    "linear-gradient(to top, rgba(8,8,10,1) 0%, transparent 100%)",
                }}
              />
            </div>

            {/* Content — left 52% only */}
            <div className="relative z-10 flex flex-col justify-center min-h-[680px] p-14 max-w-[52%]">
              <Reveal>
                <p className="text-xs uppercase tracking-[0.25em] text-white/50 mb-8">
                  ✦ About
                </p>
              </Reveal>
              <Reveal delay={80}>
                <h2 className="font-display font-bold text-[40px] lg:text-[48px] leading-[1.05] tracking-tight text-white">
                  The designer who
                  <br />
                  also{" "}
                  <em className="font-serif-italic text-primary">
                    runs the room.
                  </em>
                </h2>
              </Reveal>
              <Reveal delay={160}>
                <div className="mt-7 space-y-4 text-white/65 leading-relaxed text-[15px]">
                  <p>
                    I'm Christiana Salawudeen — a Product Designer and Virtual
                    Assistant with 2+ years of experience helping founders and
                    startups simplify workflows and ship polished digital
                    products.
                  </p>
                  <p>
                    My background is unusual: I studied Industrial Chemistry at
                    Osun State University, then discovered UX design and never
                    looked back. I combine creative problem-solving with
                    operational rigor — I don't just design interfaces, I build
                    the systems around them.
                  </p>
                  <p>
                    I'm also an active volunteer with Gifting Hands Initiative,
                    supporting menstrual health awareness and education for girls
                    across Nigeria.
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
      </div>
    </section>
  );
}