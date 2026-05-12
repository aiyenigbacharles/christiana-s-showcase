import { ArrowUpRight, Bot, ClipboardList, MonitorSmartphone, Palette } from "lucide-react";
import { Reveal } from "./Reveal";

const services = [
  {
    icon: Palette,
    title: "Product Design (UI/UX)",
    desc: "Web apps, mobile apps, design systems, and responsive interfaces built in Figma & Framer.",
  },
  {
    icon: Bot,
    title: "AI & Workflow Automation",
    desc: "Smart no-code workflows using Zapier and AI tools to eliminate repetitive tasks.",
  },
  {
    icon: ClipboardList,
    title: "Virtual Assistance",
    desc: "Admin support, email and calendar management, CRM, and task coordination for busy founders.",
  },
  {
    icon: MonitorSmartphone,
    title: "Prototyping & Systems",
    desc: "From low-fidelity wireframes to polished high-fidelity prototypes and scalable design systems.",
  },
];

export function Services() {
  return (
    <section id="services" className="px-6 py-24 md:py-32">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <h2 className="font-display font-bold text-[30px] md:text-[48px] leading-[1.05] tracking-tight max-w-3xl">
            <em className="text-primary not-italic font-display italic">Everything</em> you need,
            <br />
            handled with precision.
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-5">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 80}>
              <div className="group relative rounded-2xl bg-surface border border-border p-8 md:p-10 h-full transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift">
                <div className="size-12 rounded-xl bg-background border border-border flex items-center justify-center mb-6">
                  <s.icon className="size-5 text-primary" />
                </div>
                <h3 className="font-display text-2xl font-semibold mb-3">{s.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{s.desc}</p>
                <ArrowUpRight className="absolute top-8 right-8 size-5 text-muted-foreground opacity-0 -translate-x-2 translate-y-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
