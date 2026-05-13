import { ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";

const projects = [
  {
    name: "E-commerce Mobile App",
    category: "Mobile App",
    desc: "End-to-end shopping experience with intuitive product discovery, cart flows, and a refined checkout journey.",
    href: "https://www.behance.net/gallery/226377575/E-commerce-mobile-app",
    gradient: "linear-gradient(135deg, #6C47FF 0%, #FF6B6B 100%)",
  },
  {
    name: "Responsive About Us Page",
    category: "Web Design",
    desc: "Editorial About page exploring brand storytelling with a fully responsive layout system.",
    href: "https://www.behance.net/gallery/226384123/Responsive-About-Us-page",
    gradient: "linear-gradient(135deg, #FF6B6B 0%, #FFB37A 100%)",
  },
  {
    name: "Taxi Mobile App",
    category: "Mobile App",
    desc: "Ride-hailing experience focused on quick booking, live tracking, and trust-building micro-interactions.",
    href: "https://www.behance.net/gallery/197015011/Taxi-Mobile-App",
    gradient: "linear-gradient(135deg, #1F1B4D 0%, #6C47FF 100%)",
  },
  {
    name: "Wildlife Landing Page",
    category: "Responsive Web",
    desc: "Cinematic, responsive landing page celebrating wildlife conservation through bold typography and imagery.",
    href: "https://www.behance.net/gallery/191938247/A-Wildlife-website-landing-page-(Responsive)",
    gradient: "linear-gradient(135deg, #0F766E 0%, #84CC16 100%)",
  },
  {
    name: "Shopa — Payment Terminal",
    category: "Product Design",
    desc: "POS terminal flow with a built-in tip feature, balancing speed at checkout with merchant clarity.",
    href: "https://www.behance.net/gallery/186985277/Shopa-A-Payment-Terminal-With-A-Tip-Feature",
    gradient: "linear-gradient(135deg, #312E81 0%, #EC4899 100%)",
  },
  {
    name: "Renewable Energy Website",
    category: "Web Design",
    desc: "Marketing website for a renewable energy brand — clean information architecture and confident hero moments.",
    href: "https://www.behance.net/gallery/183620817/A-Renewable-Energy-Website",
    gradient: "linear-gradient(135deg, #0EA5E9 0%, #22C55E 100%)",
  },
  {
    name: "Charity Hub Landing Page",
    category: "Web Design",
    desc: "Warm, conversion-focused landing page for a charity organization — donations, programs, and impact stories.",
    href: "https://www.behance.net/gallery/191839847/A-charity-organization-landing-page",
    gradient: "linear-gradient(135deg, #F59E0B 0%, #EF4444 100%)",
  },
];

export function Work() {
  return (
    <section id="work" className="px-6 py-24 md:py-32 bg-surface/50">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
            <h2 className="font-display font-bold text-[30px] md:text-[48px] leading-[1.05] tracking-tight">
              Selected <em className="font-serif-italic text-primary">Work</em>
            </h2>
            <p className="text-muted-foreground max-w-md">
              Projects that blend design thinking with real-world impact.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <Reveal key={p.name} delay={i * 80}>
              <a
                href={p.href}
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
