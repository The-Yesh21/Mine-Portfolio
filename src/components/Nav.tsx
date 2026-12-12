import { useState, useEffect } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { motion, AnimatePresence, steps } from "framer-motion";

const LINKS = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#stack", label: "Stack" },
  { href: "#timeline", label: "Journey" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const [isOpen, setIsOpen] = useState(false);

  // Prevent scrolling when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <header className="fixed top-0 left-0 right-0 z-[100] transition-all duration-300">
      <div className="absolute inset-0 bg-background/60 backdrop-blur-xl border-b border-white/5" />
      
      <nav className="relative max-w-7xl mx-auto px-6 md:px-10 h-20 flex items-center justify-between">
        <a 
          href="#top" 
          className="group flex items-center gap-2 font-display font-black text-2xl tracking-tighter"
        >
          <span className="relative">
            YV
            <motion.span 
              className="absolute -right-3 top-0 text-primary"
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: steps(2) }}
            >
              _
            </motion.span>
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-10 font-mono text-[10px] uppercase tracking-[0.2em]">
          {LINKS.map((l, i) => (
            <li key={l.href} className="overflow-hidden group">
              <a 
                href={l.href} 
                className="relative flex flex-col transition-transform duration-500 group-hover:-translate-y-full"
              >
                <span className="flex items-center gap-2">
                  <span className="text-primary/50 text-[8px]">0{i + 1}</span>
                  <span className="text-foreground/70">{l.label}</span>
                </span>
                <span className="absolute top-full flex items-center gap-2 text-primary">
                  <span className="text-primary/50 text-[8px]">0{i + 1}</span>
                  <span>{l.label}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-6">
          <a
            href="mailto:yeshwanth9750@gmail.com"
            className="hidden sm:flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-primary hover:text-foreground transition-colors group"
          >
            <span className="w-8 h-px bg-primary group-hover:w-12 transition-all" />
            Hire Me
          </a>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="relative z-[110] md:hidden w-10 h-10 flex items-center justify-center rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
            aria-label="Toggle menu"
          >
            <div className="relative w-5 h-4 flex flex-col justify-between overflow-hidden">
              <motion.span 
                animate={isOpen ? { rotate: 45, y: 7, width: "100%" } : { rotate: 0, y: 0, width: "100%" }}
                className="w-full h-0.5 bg-foreground origin-left"
              />
              <motion.span 
                animate={isOpen ? { opacity: 0, x: 20 } : { opacity: 1, x: 0 }}
                className="w-full h-0.5 bg-foreground"
              />
              <motion.span 
                animate={isOpen ? { rotate: -45, y: -7, width: "100%" } : { rotate: 0, y: 0, width: "100%" }}
                className="w-full h-0.5 bg-foreground origin-left"
              />
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] md:hidden"
          >
            {/* Dark Backdrop */}
            <div className="absolute inset-0 bg-background/98 backdrop-blur-2xl" />
            
            {/* Content Container */}
            <div className="relative h-full flex flex-col justify-between px-8 py-24 overflow-hidden">
              {/* Decorative elements */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2" />

              <div className="space-y-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-primary/60 mb-8">
                  / navigation
                </p>
                <ul className="space-y-4">
                  {LINKS.map((l, i) => (
                    <motion.li 
                      key={l.href}
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.1 + i * 0.05 }}
                    >
                      <a
                        href={l.href}
                        onClick={() => setIsOpen(false)}
                        className="group flex items-end gap-4"
                      >
                        <span className="font-mono text-xs text-primary mb-2">0{i + 1}.</span>
                        <span className="font-display font-black text-5xl sm:text-6xl tracking-tighter uppercase leading-none hover:text-primary transition-colors">
                          {l.label}
                        </span>
                        <ArrowRight className="mb-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all text-primary" size={24} />
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </div>

              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="pt-12 border-t border-white/10"
              >
                <div className="flex flex-col gap-6">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-4">
                      Let's collaborate
                    </p>
                    <a
                      href="mailto:yeshwanth9750@gmail.com"
                      className="text-xl font-display font-bold hover:text-primary transition-colors"
                    >
                      yeshwanth9750@gmail.com
                    </a>
                  </div>
                  <div className="flex gap-8 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                    <a href="#" className="hover:text-primary transition-colors">LinkedIn</a>
                    <a href="#" className="hover:text-primary transition-colors">GitHub</a>
                    <a href="#" className="hover:text-primary transition-colors">X / Twitter</a>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
