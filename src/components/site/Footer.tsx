import { Linkedin, Mail, Figma, Twitter } from "lucide-react";

const cols = [
  {
    title: "Work",
    items: [
      { label: "Portfolio", href: "#work" },
      { label: "Behance", href: "https://www.behance.net/queenchristiana", external: true },
      { label: "Case Studies", href: "https://www.behance.net/queenchristiana", external: true },
    ],
  },
  {
    title: "Services",
    items: [
      { label: "UI/UX Design", href: "#services" },
      { label: "Virtual Assistance", href: "#services" },
      { label: "AI Automation", href: "#services" },
      { label: "Prototyping", href: "#services" },
    ],
  },
  {
    title: "Connect",
    items: [
      { label: "Contact", href: "#contact" },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/christiana-salawudeen",
        external: true,
      },
      { label: "X (Twitter)", href: "https://x.com/tiana_quin", external: true },
      { label: "Email", href: "mailto:queenchristiana1999@gmail.com", external: true },
    ],
  },
];

export function Footer() {
  return (
    <footer className="px-6 pt-20 pb-10 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-1">
            <a href="#top" className="font-display italic text-3xl font-semibold">
              Christiana<span className="text-primary">.</span>
            </a>
            <p className="mt-3 text-sm text-muted-foreground max-w-xs">
              Product Designer & Virtual Assistant
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://www.linkedin.com/in/christiana-salawudeen"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="size-10 rounded-full border border-border flex items-center justify-center hover:bg-surface hover:text-primary transition-colors"
              >
                <Linkedin className="size-4" />
              </a>
              <a
                href="https://x.com/tiana_quin"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X (Twitter)"
                className="size-10 rounded-full border border-border flex items-center justify-center hover:bg-surface hover:text-primary transition-colors"
              >
                <Twitter className="size-4" />
              </a>
              <a
                href="https://www.behance.net/queenchristiana"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Behance"
                className="size-10 rounded-full border border-border flex items-center justify-center hover:bg-surface hover:text-primary transition-colors"
              >
                <Figma className="size-4" />
              </a>
              <a
                href="mailto:queenchristiana1999@gmail.com"
                aria-label="Email"
                className="size-10 rounded-full border border-border flex items-center justify-center hover:bg-surface hover:text-primary transition-colors"
              >
                <Mail className="size-4" />
              </a>
            </div>
          </div>

          {cols.map((c) => (
            <div key={c.title}>
              <h4 className="text-sm font-semibold mb-4">{c.title}</h4>
              <ul className="space-y-3">
                {c.items.map((it) => (
                  <li key={it.label}>
                    <a
                      href={it.href}
                      target={it.external ? "_blank" : undefined}
                      rel={it.external ? "noopener noreferrer" : undefined}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {it.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-6 border-t border-border flex flex-col md:flex-row justify-between gap-2 text-xs text-muted-foreground">
          <p>© 2026 Christiana Salawudeen. All rights reserved.</p>
          <p className="italic font-display">Designed with intention.</p>
        </div>
      </div>
    </footer>
  );
}
