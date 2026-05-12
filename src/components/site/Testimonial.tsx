import { Reveal } from "./Reveal";

export function Testimonial() {
  return (
    <section className="px-6 py-24 md:py-32">
      <div className="max-w-3xl mx-auto text-center">
        <Reveal>
          <h2 className="font-display font-bold text-[30px] md:text-[48px] leading-[1.05] tracking-tight">
            Built on <em className="text-primary not-italic font-display italic">trust.</em>
          </h2>
        </Reveal>

        <Reveal delay={120}>
          <div className="mt-12 relative rounded-2xl bg-surface border border-border p-10 md:p-14 shadow-soft">
            <span
              aria-hidden
              className="font-display absolute -top-6 left-8 text-[140px] leading-none text-primary"
            >
              &ldquo;
            </span>
            <p className="font-display text-2xl md:text-3xl leading-snug text-foreground">
              Christiana combines an exceptional eye for design with the operational mind of a
              systems thinker. She doesn't just complete tasks — she improves the process itself.
            </p>
            <p className="mt-8 text-sm text-muted-foreground">— Project Lead, Cromtech</p>
          </div>
        </Reveal>

        <Reveal delay={200}>
          <p className="mt-10 text-sm text-muted-foreground tracking-wide">
            African Leadership Experience · Cromtech · Gifting Hands Initiative
          </p>
        </Reveal>
      </div>
    </section>
  );
}
