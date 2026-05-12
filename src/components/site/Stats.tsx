import { Reveal } from "./Reveal";

const stats = [
  { value: "2+ Years", label: "Experience" },
  { value: "3 Industries", label: "Design · VA · Automation" },
  { value: "97.21%", label: "African Leadership Experience" },
];

export function Stats() {
  return (
    <section className="px-6 py-16 md:py-24">
      <Reveal>
        <div className="max-w-5xl mx-auto rounded-pill bg-surface border border-border px-6 py-8 md:px-12 md:py-10 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-4">
          {stats.map((s, i) => (
            <div
              key={s.value}
              className={`text-center md:px-6 ${
                i !== 0 ? "md:border-l md:border-border" : ""
              }`}
            >
              <div className="font-display text-3xl md:text-4xl font-bold text-primary">
                {s.value}
              </div>
              <div className="mt-1 text-sm text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
