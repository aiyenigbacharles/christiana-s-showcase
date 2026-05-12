import { ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";

const projects = [
  {
    name: "Cromtech Platform",
    category: "UI/UX Design",
    desc: "Enterprise digital product designed for a US-based tech company — end-to-end research to high-fidelity Figma mockups.",
    gradient: "linear-gradient(135deg, #6C47FF 0%, #FF6B6B 100%)",
  },
  {
    name: "Mobile App Design",
    category: "Mobile App",
    desc: "User-centered mobile interface focusing on intuitive flows and accessible design systems.",
    gradient: "linear-gradient(135deg, #FF6B6B 0%, #FFB37A 100%)",
  },
  {
    name: "Virtual Assistant Systems",
    category: "Operations",
    desc: "Workflow & operations design — admin systems, email templates, and process maps for remote founders.",
    gradient: "linear-gradient(135deg, #1F1B4D 0%, #6C47FF 100%)",
  },
];

export function Work() {
  return (
    <section id="work" className="px-6 py-24 md:py-32 bg-surface/50">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
            <h2 className="font-display font-bold text-[30px] md:text-[48px] leading-[1.05] tracking-tight">
              Selected <em className="text-primary not-italic font-display italic">Work</em>
            </h2>
            <p className="text-muted-foreground max-w-md">
              Projects that blend design thinking with real-world impact.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <Reveal key={p.name} delay={i * 100}>
              <a
                href="https://www.behance.net/queenchristiana"
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-2xl bg-background border border-border overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift h-full"
              >
                <div
                  className="aspect-[4/3] w-full relative overflow-hidden"
                  style={{ background: p.gradient }}
                >
                  <div className="absolute inset-6 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 flex items-end p-5">
                    <span className="font-display italic text-white/90 text-2xl">{p.name}</span>
                  </div>
                </div>
                <div className="p-6">
                  <span className="inline-block rounded-pill bg-surface border border-border px-3 py-1 text-xs font-medium text-muted-foreground mb-3">
                    {p.category}
                  </span>
                  <h3 className="font-display text-xl font-semibold mb-2">{p.name}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">{p.desc}</p>
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-primary">
                    View Project
                    <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-12 flex justify-center">
            <a
              href="https://www.behance.net/queenchristiana"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-pill border border-border bg-background px-7 h-12 text-sm font-medium hover:bg-surface hover:scale-[1.03] transition-all"
            >
              View All on Behance
              <ArrowRight className="size-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
