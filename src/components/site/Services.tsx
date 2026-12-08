import { Reveal } from "./Reveal";

const services = [
  {
    n: "01",
    title: "Product Design (UI/UX)",
    desc: "Web apps, mobile apps, design systems, and responsive interfaces built in Figma & Framer.",
    tint: "#ff6a3d",
  },
  {
    n: "02",
    title: "AI & Workflow Automation",
    desc: "Smart no-code workflows using Zapier and AI tools to eliminate repetitive tasks.",
    tint: "#4da3ff",
  },
  {
    n: "03",
    title: "Virtual Assistance",
    desc: "Admin support, email and calendar management, CRM, and task coordination for busy founders.",
    tint: "#ffc24d",
  },
  {
    n: "04",
    title: "Prototyping & Systems",
    desc: "From low-fidelity wireframes to polished high-fidelity prototypes and scalable design systems.",
    tint: "#4dffc3",
  },
];

export function Services() {
  return (
    <section id="services" className="px-5 md:px-10 py-20 md:py-32">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <p className="text-[10px] md:text-xs uppercase tracking-[0.28em] text-muted-foreground mb-6">
            ✦ Services
          </p>
          <h2 className="font-display font-bold text-[30px] md:text-[52px] leading-[1.05] tracking-tight max-w-3xl">
            <em className="font-serif-italic text-primary">Everything</em> you need,
            <br className="hidden md:block" /> handled with precision.
          </h2>
        </Reveal>

        <div className="mt-12 md:mt-16 grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
          {services.map((s, i) => (
            <Reveal key={s.n} delay={i * 70}>
              <div
                className="group relative rounded-2xl bg-surface border border-border p-6 md:p-8 h-full overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-foreground/25"
              >
                {/* Reveal a tinted orb on hover, like the feature menu */}
                <span
                  aria-hidden
                  className="absolute -top-16 -right-16 size-44 rounded-full blur-[50px] opacity-0 group-hover:opacity-30 transition-opacity duration-500"
                  style={{ background: s.tint }}
                />
                <div className="relative">
                  <div className="flex items-center justify-between mb-5 md:mb-8">
                    <span
                      className="font-sans text-xs tabular-nums px-2.5 py-1 rounded-pill border"
                      style={{ color: s.tint, borderColor: `${s.tint}44`, backgroundColor: `${s.tint}12` }}
                    >
                      {s.n}
                    </span>
                    <span
                      aria-hidden
                      className="size-2.5 rounded-full transition-all duration-500 group-hover:scale-150"
                      style={{
                        background: s.tint,
                        boxShadow: `0 0 14px 2px ${s.tint}88`,
                        opacity: 0.35,
                      }}
                    />
                  </div>
                  <h3 className="font-display text-xl md:text-2xl font-semibold mb-2.5">{s.title}</h3>
                  <p className="text-sm md:text-[15px] text-muted-foreground leading-relaxed">{s.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
