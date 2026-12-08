import { Reveal } from "./Reveal";

const stats = [
  { value: "2+ Years", label: "Experience", tint: "#ff6a3d" },
  { value: "3 Industries", label: "Design · VA · Automation", tint: "#4da3ff" },
  { value: "97.21%", label: "African Leadership Experience", tint: "#4dffc3" },
];

export function Stats() {
  return (
    <section className="px-5 md:px-10 py-14 md:py-20">
      <Reveal>
        <div className="max-w-5xl mx-auto rounded-2xl md:rounded-pill bg-surface border border-border px-6 py-8 md:px-12 md:py-10 grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-4">
          {stats.map((s, i) => (
            <div
              key={s.value}
              className={`text-center sm:px-6 ${
                i !== 0 ? "sm:border-l sm:border-border" : ""
              }`}
            >
              <div
                className="font-display text-3xl md:text-4xl font-bold"
                style={{ color: s.tint }}
              >
                {s.value}
              </div>
              <div className="mt-1.5 text-sm text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
