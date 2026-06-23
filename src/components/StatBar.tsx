import { Reveal } from "./Reveal";

const stats = [
  { value: "70k+", label: "Partner Farmers" },
  { value: "33", label: "Washing Stations" },
  { value: "100%", label: "Traceable Lots" },
  { value: "15+", label: "Years of Excellence" },
];

export function StatBar() {
  return (
    <section className="bg-forest">
      <div className="container-rtc grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 80}>
            <div className="py-12 px-4 text-center">
              <div className="font-display text-4xl md:text-5xl text-tan-light">{s.value}</div>
              <div className="mt-2 text-[11px] uppercase tracking-[0.2em] text-cream/70">
                {s.label}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
