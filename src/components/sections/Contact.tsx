import { useState, type FormEvent } from "react";
import { Reveal } from "../Reveal";

export function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const subject = encodeURIComponent(`Portfolio enquiry — ${data.get("name")}`);
    const body = encodeURIComponent(
      `${data.get("message")}\n\n— ${data.get("name")} (${data.get("email")})`
    );
    window.location.href = `mailto:yeshwanth9750@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section id="contact" className="relative py-32 border-t border-border/50 overflow-hidden noise">
      <div className="absolute -top-40 right-0 w-[500px] h-[500px] rounded-full bg-primary/10 blur-3xl" />
      <div className="max-w-7xl mx-auto px-6 md:px-10 relative">
        <Reveal>
          <div className="font-mono text-xs uppercase tracking-[0.3em] text-primary mb-8 flex items-center gap-3">
            <span>05</span>
            <span className="w-12 h-px bg-primary" />
            Contact
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <Reveal className="lg:col-span-7">
            <h2 className="font-display font-extrabold text-6xl md:text-8xl leading-[0.9] tracking-tight">
              Let's build <span className="text-outline-primary">something.</span>
            </h2>
            <p className="mt-8 text-xl text-foreground/70 max-w-xl leading-relaxed">
              Open to internships, freelance projects, and ambitious collaborations.
              If you're working on something that matters — let's talk.
            </p>

            <a
              href="mailto:yeshwanth9750@gmail.com"
              className="mt-10 inline-flex items-center gap-4 bg-primary text-primary-foreground font-display font-bold text-lg md:text-2xl px-8 py-6 hover:bg-primary/90 transition-all hover:-translate-y-1 group"
            >
              yeshwanth9750@gmail.com
              <span className="transition-transform group-hover:translate-x-2">→</span>
            </a>

            <div className="mt-10 flex flex-wrap gap-6 font-mono text-xs uppercase tracking-widest">
              <a href="https://github.com/The-Yesh21" target="_blank" rel="noreferrer" className="border-b border-foreground/30 pb-1 hover:border-primary hover:text-primary transition-colors">
                GitHub ↗
              </a>
              <a href="https://www.linkedin.com/in/the-yesh21" target="_blank" rel="noreferrer" className="border-b border-foreground/30 pb-1 hover:border-primary hover:text-primary transition-colors">
                LinkedIn ↗
              </a>
              <span className="text-muted-foreground">Bengaluru, India</span>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-5" delay={120}>
            <form onSubmit={onSubmit} className="border border-border bg-card/50 p-8 space-y-5">
              <div className="font-mono text-[10px] uppercase tracking-widest text-primary mb-2">
                / Quick message
              </div>
              {(["name", "email"] as const).map((f) => (
                <div key={f}>
                  <label className="block font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-2">
                    {f}
                  </label>
                  <input
                    name={f}
                    required
                    type={f === "email" ? "email" : "text"}
                    className="w-full bg-transparent border-b border-border focus:border-primary outline-none py-2 font-body text-foreground transition-colors"
                  />
                </div>
              ))}
              <div>
                <label className="block font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-2">
                  Message
                </label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  className="w-full bg-transparent border-b border-border focus:border-primary outline-none py-2 font-body text-foreground resize-none transition-colors"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-primary text-primary-foreground font-mono uppercase text-xs tracking-widest py-4 hover:bg-primary/90 transition-colors"
              >
                {sent ? "✓ Opening mail…" : "Send Message →"}
              </button>
            </form>
          </Reveal>
        </div>

        <footer className="mt-32 pt-8 border-t border-border flex flex-wrap justify-between items-center gap-4 font-mono text-xs text-muted-foreground">
          <div>© {new Date().getFullYear()} Yeshwanth V — Built from scratch in Bengaluru.</div>
          <div>Engineered with ✦ React · Tailwind · Caffeine</div>
        </footer>
      </div>
    </section>
  );
}
