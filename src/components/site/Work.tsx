import { ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";
import ecommerceImg from "@/assets/projects/ecommerce.png";
import aboutUsImg from "@/assets/projects/about-us.png";
import taxiImg from "@/assets/projects/taxi.png";
import wildlifeImg from "@/assets/projects/wildlife.png";
import shopaImg from "@/assets/projects/shopa.png";
import renewableImg from "@/assets/projects/renewable.png";
import charityImg from "@/assets/projects/charity.png";
import ntfxTradingImg from "@/assets/projects/ntfx-trading.png";

const projects = [
  {
    name: "E-commerce Mobile App",
    category: "Mobile App",
    desc: "End-to-end shopping experience with intuitive product discovery, cart flows, and a refined checkout journey.",
    href: "https://www.behance.net/gallery/226377575/E-commerce-mobile-app",
    image: ecommerceImg,
    bg: "#F2EBDC",
  },
  {
    name: "Responsive About Us Page",
    category: "Web Design",
    desc: "Editorial About page exploring brand storytelling with a fully responsive layout system.",
    href: "https://www.behance.net/gallery/226384123/Responsive-About-Us-page",
    image: aboutUsImg,
    bg: "#1B2A4A",
  },
  {
    name: "Taxi Mobile App",
    category: "Mobile App",
    desc: "Ride-hailing experience focused on quick booking, live tracking, and trust-building micro-interactions.",
    href: "https://www.behance.net/gallery/197015011/Taxi-Mobile-App",
    image: taxiImg,
    bg: "#FFFFFF",
  },
  {
    name: "Wildlife Landing Page",
    category: "Responsive Web",
    desc: "Cinematic, responsive landing page celebrating wildlife conservation through bold typography and imagery.",
    href: "https://www.behance.net/gallery/191938247/A-Wildlife-website-landing-page-(Responsive)",
    image: wildlifeImg,
    bg: "#5A6B4A",
  },
  {
    name: "Shopa — Payment Terminal",
    category: "Product Design",
    desc: "POS terminal flow with a built-in tip feature, balancing speed at checkout with merchant clarity.",
    href: "https://www.behance.net/gallery/186985277/Shopa-A-Payment-Terminal-With-A-Tip-Feature",
    image: shopaImg,
    bg: "#3A5BBF",
  },
  {
    name: "Renewable Energy Website",
    category: "Web Design",
    desc: "Marketing website for a renewable energy brand — clean information architecture and confident hero moments.",
    href: "https://www.behance.net/gallery/183620817/A-Renewable-Energy-Website",
    image: renewableImg,
    bg: "#3F6552",
  },
  {
    name: "Charity Hub Landing Page",
    category: "Web Design",
    desc: "Warm, conversion-focused landing page for a charity organization — donations, programs, and impact stories.",
    href: "https://www.behance.net/gallery/191839847/A-charity-organization-landing-page",
    image: charityImg,
    bg: "#F08A3C",
  },
  {
    name: "NTFX Trading",
    category: "Web Design",
    desc: "Online forex trading education platform offering structured courses, expert mentorship, trading strategies, and a supportive community for beginner and experienced traders.",
    href: "https://www.ntfxtrading.com/",
    image: ntfxTradingImg,
    bg: "#0A1712",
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
                  style={{ backgroundColor: p.bg }}
                >
                  <img
                    src={p.image}
                    alt={p.name}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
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