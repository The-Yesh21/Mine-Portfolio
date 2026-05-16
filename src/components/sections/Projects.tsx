import { useState } from "react";
import { Reveal } from "../Reveal";
import { PROJECTS } from "@/data/portfolio";

export function Projects() {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? PROJECTS : PROJECTS.slice(0, 4);

  return (
    <section id="work" className="relative py-32 border-t border-border/50">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <Reveal>
          <div className="font-mono text-xs uppercase tracking-[0.3em] text-primary mb-6 flex items-center gap-3">
            <span>02</span>
            <span className="w-12 h-px bg-primary" />
            Selected Work
          </div>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="font-display font-bold text-4xl md:text-6xl tracking-tight max-w-3xl">
            Projects that span <span className="text-outline-primary">software</span>,{" "}
            <span className="text-primary">AI</span>, and silicon.
          </h2>
        </Reveal>

        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((p, i) => {
            const isPrimary = p.accent === "primary";
            return (
              <Reveal key={p.id} delay={(i % 3) * 80}>
                <article
                  data-cursor-hover
                  className="group relative border border-border bg-card/40 p-7 h-full flex flex-col hover:-translate-y-2 transition-all duration-500 hover:border-primary/60 hover:bg-card/70"
                  style={{
                    boxShadow: "none",
                  }}
                >
                  <div
                    className="absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                    style={{
                      background: isPrimary
                        ? "radial-gradient(circle at 50% 0%, oklch(0.68 0.20 40 / 0.25), transparent 70%)"
                        : "radial-gradient(circle at 50% 0%, oklch(0.55 0.22 260 / 0.25), transparent 70%)",
                    }}
                  />
                  <div className="relative flex items-start justify-between gap-3">
                    <span
                      className={`font-mono text-[10px] uppercase tracking-widest px-3 py-1 rounded-full border ${
                        isPrimary
                          ? "border-primary/40 text-primary bg-primary/10"
                          : "border-secondary/40 text-secondary bg-secondary/10"
                      }`}
                    >
                      {p.tag}
                    </span>
                    <span className="font-mono text-xs text-muted-foreground">
                      / {String(p.id).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="relative mt-6 font-display font-bold text-2xl leading-tight tracking-tight">
                    {p.title}
                  </h3>

                  <p className="relative mt-4 text-sm text-foreground/70 leading-relaxed flex-1">
                    {p.desc}
                  </p>

                  <div className="relative mt-5 flex flex-wrap gap-2">
                    {p.stack.map((t) => (
                      <span
                        key={t}
                        className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground border border-border px-2 py-1"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="relative mt-6 pt-5 border-t border-border/60 flex items-center justify-between gap-3">
                    <p className="font-mono text-[10px] uppercase tracking-widest text-foreground/60 leading-snug">
                      ✦ {p.highlight}
                    </p>
                    {p.link && (
                      <a
                        href={p.link}
                        target="_blank"
                        rel="noreferrer"
                        className="font-mono text-[10px] uppercase tracking-widest text-primary hover:underline whitespace-nowrap"
                      >
                        Live →
                      </a>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-12 flex justify-center">
          <button
            onClick={() => setShowAll((s) => !s)}
            className="font-mono uppercase text-xs tracking-widest border border-foreground/30 px-8 py-4 hover:border-primary hover:text-primary transition-colors"
          >
            {showAll ? "← Show Less" : `Show All ${PROJECTS.length} Projects →`}
          </button>
        </div>
      </div>
    </section>
  );
}
