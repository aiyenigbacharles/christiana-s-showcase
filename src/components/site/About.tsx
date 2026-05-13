import { Reveal } from "./Reveal";
import aboutPortrait from "@/assets/tiana-3.png";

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
          <div className="aspect-[3/4] w-full max-w-[360px] mx-auto rounded-3xl overflow-hidden border border-border bg-surface">
            <img
              src={aboutPortrait}
              alt="Christiana Salawudeen"
              className="w-full h-full object-cover"
            />
          </div>
        </Reveal>

        <div>
          <Reveal>
            <h2 className="font-display font-bold text-[30px] md:text-[48px] leading-[1.05] tracking-tight">
              The designer who
              <br />
              also <em className="font-serif-italic text-primary">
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
