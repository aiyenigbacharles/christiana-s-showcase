import { Linkedin, Mail, Twitter } from "lucide-react";
import { Reveal } from "./Reveal";

export function Contact() {
  return (
    <section id="contact" className="px-6 py-16 md:py-24">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div
            className="rounded-3xl px-6 py-20 md:px-12 md:py-32 text-center"
            style={{ backgroundColor: "#0D0D0D", color: "#F5F5F5" }}
          >
            <h2 className="font-display font-bold text-[34px] md:text-[64px] leading-[1.05] tracking-tight max-w-3xl mx-auto">
              Let's build something
              <br />
              <em className="font-serif-italic" style={{ color: "#9D7AFF" }}>
                world-class
              </em>{" "}
              together.
            </h2>
            <p className="mt-6 text-base md:text-lg max-w-xl mx-auto" style={{ color: "#9CA3AF" }}>
              Open for freelance projects, long-term partnerships, and remote roles.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="mailto:queenchristiana1999@gmail.com"
                className="inline-flex items-center justify-center gap-2 rounded-pill px-7 h-12 text-sm font-medium hover:scale-[1.03] transition-transform"
                style={{ backgroundColor: "#9D7AFF", color: "#0A0A0A" }}
              >
                <Mail className="size-4" />
                Send Me an Email
              </a>
              <a
                href="https://www.linkedin.com/in/christiana-salawudeen"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-pill border px-7 h-12 text-sm font-medium hover:scale-[1.03] transition-transform"
                style={{ borderColor: "#F5F5F5", color: "#F5F5F5" }}
              >
                <Linkedin className="size-4" />
                Connect on LinkedIn
              </a>
              <a
                href="https://x.com/tiana_quin"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-pill border px-7 h-12 text-sm font-medium hover:scale-[1.03] transition-transform"
                style={{ borderColor: "#F5F5F5", color: "#F5F5F5" }}
              >
                <Twitter className="size-4" />
                Follow on X
              </a>
            </div>

            <p className="mt-8 text-xs" style={{ color: "#9CA3AF" }}>
              Based in Abuja, Nigeria · Available Remotely Worldwide
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
