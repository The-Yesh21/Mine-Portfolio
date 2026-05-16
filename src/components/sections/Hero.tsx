import { TypingTagline } from "../TypingTagline";

export function Hero() {
  return (
    <section id="top" className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden noise">
      <div className="absolute inset-0 grid-bg opacity-50" />
      <div className="absolute -top-40 -right-40 w-[300px] md:w-[500px] h-[300px] md:h-[500px] rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute bottom-0 -left-40 w-[250px] md:w-[400px] h-[250px] md:h-[400px] rounded-full bg-secondary/10 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10 w-full">
        <div className="font-mono text-xs uppercase tracking-[0.3em] text-primary mb-6 flex items-center gap-3">
          <span className="w-8 h-px bg-primary" />
          Portfolio · 2026 · Bengaluru
        </div>

        <h1 className="font-display font-extrabold leading-[0.85] md:leading-[0.8] tracking-tighter">
          <span className="block text-[clamp(1.5rem,8vw,7.5rem)] whitespace-nowrap uppercase">YESHWANTH</span>
          <span className="block text-[clamp(1.5rem,8vw,7.5rem)] text-outline-primary uppercase">V.</span>
        </h1>

        <div className="mt-8 md:mt-10 grid md:grid-cols-12 gap-8 items-end">
          <div className="md:col-span-7">
            <p className="font-mono text-sm md:text-base mb-4 text-muted-foreground">
              <span className="text-foreground/60">/&gt; role:</span>{" "}
              <TypingTagline />
            </p>
            <p className="text-base md:text-xl text-foreground/80 max-w-xl leading-relaxed">
              I build things that <span className="text-primary font-semibold">think</span>.
              From AI systems that detect stress and bias, to rovers that navigate Mars —
              I engineer at the edge of what's possible.
            </p>

            <div className="mt-8 flex flex-wrap gap-3 md:gap-4">
              <a
                href="#work"
                className="group relative inline-flex items-center gap-3 bg-primary text-primary-foreground font-mono uppercase text-[10px] md:text-xs tracking-widest px-5 md:px-6 py-3.5 md:py-4 hover:bg-primary/90 transition-all hover:-translate-y-0.5"
              >
                View My Work
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-3 border border-foreground/30 font-mono uppercase text-[10px] md:text-xs tracking-widest px-5 md:px-6 py-3.5 md:py-4 hover:border-primary hover:text-primary transition-colors"
              >
                Get In Touch
              </a>
            </div>
          </div>

          <div className="md:col-span-5 md:text-right flex flex-col md:items-end">
            <div className="inline-flex items-center gap-3 border border-secondary/40 bg-secondary/5 px-4 py-3 rounded-full animate-float mb-4 md:mb-0 w-fit">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75 animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-secondary" />
              </span>
              <span className="font-mono text-[10px] md:text-xs uppercase tracking-widest text-secondary whitespace-nowrap">
                Open to Internships & Freelance
              </span>
            </div>
            <div className="mt-8 hidden md:block font-mono text-xs text-muted-foreground space-y-1">
              <div>↳ Software Intelligence</div>
              <div>↳ AI / ML Pipelines</div>
              <div>↳ Hardware Action</div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-6 left-10 font-mono text-[10px] uppercase tracking-widest text-muted-foreground hidden lg:flex items-center gap-3">
          <span className="w-px h-12 bg-foreground/30 animate-pulse" />
          Scroll
        </div>
      </div>
    </section>
  );
}
