import { Linkedin, Mail, Twitter } from "lucide-react";
import { Reveal } from "./Reveal";

export function Contact() {
  return (
    <section id="contact" className="px-5 md:px-10 py-16 md:py-24">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div
            className="relative rounded-3xl px-6 py-20 md:px-12 md:py-32 text-center overflow-hidden"
            style={{ backgroundColor: "#0b0c12", color: "#F2F4F8" }}
          >
            {/* Orb accents, echoing the feature menu */}
            <span
              aria-hidden
              className="absolute -top-24 -left-20 w-96 h-96 rounded-full blur-[100px] animate-orb"
              style={{ background: "#ff6a3d", opacity: 0.22 }}
            />
            <span
              aria-hidden
              className="absolute -bottom-28 -right-24 w-[28rem] h-[28rem] rounded-full blur-[110px] animate-orb-slow"
              style={{ background: "#4da3ff", opacity: 0.2 }}
            />

            <div className="relative">
              <h2 className="font-display font-bold text-[32px] md:text-[64px] leading-[1.05] tracking-tight max-w-3xl mx-auto">
                Let's build something
                <br />
                <em className="font-serif-italic" style={{ color: "#FF6A3D" }}>
                  world-class
                </em>{" "}
                together.
              </h2>
              <p className="mt-6 text-sm md:text-lg max-w-xl mx-auto" style={{ color: "#9AA3B2" }}>
                Open for freelance projects, long-term partnerships, and remote roles.
              </p>

              <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center items-stretch sm:items-center">
                <a
                  href="mailto:queenchristiana1999@gmail.com"
                  className="inline-flex items-center justify-center gap-2 rounded-pill px-7 h-12 text-sm font-medium hover:scale-[1.03] transition-transform"
                  style={{ backgroundColor: "#FF6A3D", color: "#0B0C12" }}
                >
                  <Mail className="size-4" />
                  Send Me an Email
                </a>
                <a
                  href="https://www.linkedin.com/in/christiana-salawudeen"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-pill border px-7 h-12 text-sm font-medium hover:scale-[1.03] transition-transform"
                  style={{ borderColor: "#F2F4F8", color: "#F2F4F8" }}
                >
                  <Linkedin className="size-4" />
                  Connect on LinkedIn
                </a>
                <a
                  href="https://x.com/tiana_quin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-pill border px-7 h-12 text-sm font-medium hover:scale-[1.03] transition-transform"
                  style={{ borderColor: "#F2F4F8", color: "#F2F4F8" }}
                >
                  <Twitter className="size-4" />
                  Follow on X
                </a>
              </div>

              <p className="mt-8 text-xs" style={{ color: "#9AA3B2" }}>
                Based in Abuja, Nigeria · Available Remotely Worldwide
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
