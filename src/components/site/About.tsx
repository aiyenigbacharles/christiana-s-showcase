import { Reveal } from "./Reveal";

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
    <section id="about" className="px-6 py-24 md:py-32 bg-surface/50">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-[360px_1fr] gap-12 md:gap-16 items-center">
        <Reveal>
          <div
            className="aspect-square w-full max-w-[360px] mx-auto rounded-full flex items-center justify-center"
            style={{
              background:
                "radial-gradient(circle at 30% 30%, #FFD9D2 0%, #E0CCFF 60%, #C8B5FF 100%)",
            }}
          >
            <span className="font-display italic font-bold text-[140px] text-primary/80 leading-none">
              CS
            </span>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <h2 className="font-display font-bold text-[30px] md:text-[48px] leading-[1.05] tracking-tight">
              The designer who
              <br />
              also <em className="text-primary not-italic font-display italic">
                runs the room.
              </em>
            </h2>
          </Reveal>

          <Reveal delay={100}>
            <div className="mt-8 space-y-5 text-muted-foreground leading-relaxed text-base md:text-[17px]">
              <p>
                I'm Christiana Salawudeen — a Product Designer and Virtual Assistant with 2+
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
                I'm also an active volunteer with Gifting Hands Initiative, where I support
                menstrual health awareness and education for girls across Nigeria.
              </p>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div className="mt-8 flex flex-wrap gap-2">
              {skills.map((s) => (
                <span
                  key={s}
                  className="rounded-pill border border-border bg-background px-4 py-2 text-sm font-medium"
                >
                  {s}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
