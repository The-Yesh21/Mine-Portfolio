import { Reveal } from "../Reveal";
import { SKILLS_TICKER } from "@/data/portfolio";

const STATS = [
  { v: "10+", l: "Projects Built" },
  { v: "4", l: "Domains · Web · AI · Embedded · Sim" },
  { v: "GSC", l: "Google Solution Challenge" },
  { v: "1", l: "Mission · Build what matters" },
];

export function About() {
  return (
    <section id="about" className="relative py-24 md:py-32 border-t border-border/50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <Reveal>
          <div className="font-mono text-xs uppercase tracking-[0.3em] text-primary mb-8 md:mb-12 flex items-center gap-3">
            <span>01</span>
            <span className="w-12 h-px bg-primary" />
            About
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-10 md:gap-12 items-start">
          <Reveal className="lg:col-span-7">
            <h2 className="font-display font-bold text-3xl md:text-6xl leading-[1.1] tracking-tight">
              I'm a CS student who doesn't <span className="text-outline">wait</span> for
              permission to build.
            </h2>
            <p className="mt-6 md:mt-8 text-base md:text-lg text-foreground/70 max-w-2xl leading-relaxed">
              I orchestrate complex systems — blending ML models, full-stack apps, and
              hardware circuits into things that <span className="text-primary">actually work</span>.
              Currently studying Computer Science Engineering at Dr. Ambedkar Institute of
              Technology, Bengaluru.
            </p>
          </Reveal>

          <div className="lg:col-span-5 grid grid-cols-2 gap-3">
            {STATS.map((s, i) => (
              <Reveal key={s.l} delay={i * 80}>
                <div className="border border-border bg-card/40 p-5 md:p-6 h-full hover:border-primary transition-colors group">
                  <div className="font-display font-bold text-3xl md:text-4xl text-primary group-hover:scale-110 transition-transform origin-left">
                    {s.v}
                  </div>
                  <div className="mt-2 md:mt-3 font-mono text-[9px] md:text-[10px] uppercase tracking-widest text-muted-foreground leading-relaxed">
                    {s.l}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-20 md:mt-24 relative overflow-hidden border-y border-border py-4 md:py-6 bg-ink/40">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...SKILLS_TICKER, ...SKILLS_TICKER].map((s, i) => (
            <span key={i} className="mx-4 md:mx-8 font-display text-2xl md:text-5xl font-bold text-foreground/30 hover:text-primary transition-colors">
              {s} <span className="text-primary mx-2">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
