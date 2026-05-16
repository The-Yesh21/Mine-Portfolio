import { Reveal } from "../Reveal";
import { STACK_GROUPS } from "@/data/portfolio";

export function Stack() {
  return (
    <section id="stack" className="relative py-32 border-t border-border/50">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <Reveal>
          <div className="font-mono text-xs uppercase tracking-[0.3em] text-primary mb-6 flex items-center gap-3">
            <span>03</span>
            <span className="w-12 h-px bg-primary" />
            Stack & Skills
          </div>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="font-display font-bold text-4xl md:text-6xl tracking-tight max-w-3xl">
            The toolkit. <span className="text-outline">End to end.</span>
          </h2>
        </Reveal>

        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {STACK_GROUPS.map((g, i) => (
            <Reveal key={g.label} delay={(i % 3) * 60}>
              <div className="border border-border bg-card/40 p-6 h-full hover:border-primary/60 transition-colors group">
                <div className="flex items-center justify-between mb-5">
                  <h3 className="font-display font-bold text-xl">{g.label}</h3>
                  <span className="font-mono text-xs text-primary">0{i + 1}</span>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {g.items.map((it) => (
                    <li
                      key={it}
                      className="font-mono text-xs text-foreground/80 border border-border px-3 py-1.5 group-hover:border-primary/30 transition-colors"
                    >
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
