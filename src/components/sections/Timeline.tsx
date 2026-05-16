import { Reveal } from "../Reveal";
import { TIMELINE } from "@/data/portfolio";

export function Timeline() {
  return (
    <section id="timeline" className="relative py-32 border-t border-border/50">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <Reveal>
          <div className="font-mono text-xs uppercase tracking-[0.3em] text-primary mb-6 flex items-center gap-3">
            <span>04</span>
            <span className="w-12 h-px bg-primary" />
            Journey
          </div>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="font-display font-bold text-4xl md:text-6xl tracking-tight max-w-3xl">
            Highlights from the <span className="text-primary">build</span> log.
          </h2>
        </Reveal>

        <div className="mt-16 md:mt-20 relative">
          <div className="absolute left-2 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2" />
          <div className="space-y-10 md:space-y-12">
            {TIMELINE.map((t, i) => (
              <Reveal key={i} delay={i * 100}>
                <div className={`relative pl-8 md:pl-0 md:grid md:grid-cols-2 md:gap-12 items-center`}>
                  <div className={`absolute left-2 md:left-1/2 w-2.5 h-2.5 rounded-full bg-primary md:-translate-x-1/2 ring-4 ring-background z-10`} />
                  <div className={`${i % 2 === 0 ? "md:text-right md:pr-12" : "md:col-start-2 md:pl-12"}`}>
                    <div className="font-mono text-[10px] md:text-xs uppercase tracking-widest text-primary mb-2">
                      {t.year}
                    </div>
                    <h3 className="font-display font-bold text-xl md:text-2xl mb-2 leading-tight">{t.title}</h3>
                    <p className="text-sm md:text-base text-foreground/70 leading-relaxed">{t.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
