import { j as jsxRuntimeExports, r as reactExports } from "../_libs/react.mjs";
import { m as motion, A as AnimatePresence } from "../_libs/framer-motion.mjs";
import { A as ArrowRight } from "../_libs/lucide-react.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
const LINKS = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#stack", label: "Stack" },
  { href: "#timeline", label: "Journey" },
  { href: "#contact", label: "Contact" }
];
function Nav() {
  const [isOpen, setIsOpen] = reactExports.useState(false);
  reactExports.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "fixed top-0 left-0 right-0 z-[100] transition-all duration-300", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-background/60 backdrop-blur-xl border-b border-white/5" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "relative max-w-7xl mx-auto px-6 md:px-10 h-20 flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "a",
        {
          href: "#top",
          className: "group flex items-center gap-2 font-display font-black text-2xl tracking-tighter",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "relative", children: [
            "YV",
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.span,
              {
                className: "absolute -right-3 top-0 text-primary",
                animate: { opacity: [1, 0, 1] },
                transition: { duration: 1.5, repeat: Infinity, ease: "steps(2)" },
                children: "_"
              }
            )
          ] })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "hidden md:flex items-center gap-10 font-mono text-[10px] uppercase tracking-[0.2em]", children: LINKS.map((l, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { className: "overflow-hidden group", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "a",
        {
          href: l.href,
          className: "relative flex flex-col transition-transform duration-500 group-hover:-translate-y-full",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-primary/50 text-[8px]", children: [
                "0",
                i + 1
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground/70", children: l.label })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "absolute top-full flex items-center gap-2 text-primary", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-primary/50 text-[8px]", children: [
                "0",
                i + 1
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: l.label })
            ] })
          ]
        }
      ) }, l.href)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "a",
          {
            href: "mailto:yeshwanth9750@gmail.com",
            className: "hidden sm:flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-primary hover:text-foreground transition-colors group",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-8 h-px bg-primary group-hover:w-12 transition-all" }),
              "Hire Me"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            onClick: () => setIsOpen(!isOpen),
            className: "relative z-[110] md:hidden w-10 h-10 flex items-center justify-center rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors",
            "aria-label": "Toggle menu",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-5 h-4 flex flex-col justify-between overflow-hidden", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.span,
                {
                  animate: isOpen ? { rotate: 45, y: 7, width: "100%" } : { rotate: 0, y: 0, width: "100%" },
                  className: "w-full h-0.5 bg-foreground origin-left"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.span,
                {
                  animate: isOpen ? { opacity: 0, x: 20 } : { opacity: 1, x: 0 },
                  className: "w-full h-0.5 bg-foreground"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.span,
                {
                  animate: isOpen ? { rotate: -45, y: -7, width: "100%" } : { rotate: 0, y: 0, width: "100%" },
                  className: "w-full h-0.5 bg-foreground origin-left"
                }
              )
            ] })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: isOpen && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: 0.3 },
        className: "fixed inset-0 z-[100] md:hidden",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-background/98 backdrop-blur-2xl" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-full flex flex-col justify-between px-8 py-24 overflow-hidden", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-[0.4em] text-primary/60 mb-8", children: "/ navigation" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-4", children: LINKS.map((l, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.li,
                {
                  initial: { x: -20, opacity: 0 },
                  animate: { x: 0, opacity: 1 },
                  transition: { delay: 0.1 + i * 0.05 },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "a",
                    {
                      href: l.href,
                      onClick: () => setIsOpen(false),
                      className: "group flex items-end gap-4",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-xs text-primary mb-2", children: [
                          "0",
                          i + 1,
                          "."
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-black text-5xl sm:text-6xl tracking-tighter uppercase leading-none hover:text-primary transition-colors", children: l.label }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "mb-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all text-primary", size: 24 })
                      ]
                    }
                  )
                },
                l.href
              )) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { y: 20, opacity: 0 },
                animate: { y: 0, opacity: 1 },
                transition: { delay: 0.4 },
                className: "pt-12 border-t border-white/10",
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-6", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-4", children: "Let's collaborate" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "a",
                      {
                        href: "mailto:yeshwanth9750@gmail.com",
                        className: "text-xl font-display font-bold hover:text-primary transition-colors",
                        children: "yeshwanth9750@gmail.com"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-8 font-mono text-[10px] uppercase tracking-widest text-muted-foreground", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#", className: "hover:text-primary transition-colors", children: "LinkedIn" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#", className: "hover:text-primary transition-colors", children: "GitHub" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#", className: "hover:text-primary transition-colors", children: "X / Twitter" })
                  ] })
                ] })
              }
            )
          ] })
        ]
      }
    ) })
  ] });
}
function Cursor() {
  const [pos, setPos] = reactExports.useState({ x: -100, y: -100 });
  const [hover, setHover] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const move = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      const target = e.target;
      setHover(!!target.closest("a, button, [data-cursor-hover]"));
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "pointer-events-none fixed z-[100] hidden md:block rounded-full mix-blend-screen transition-[width,height] duration-200",
      style: {
        left: pos.x,
        top: pos.y,
        width: hover ? 56 : 16,
        height: hover ? 56 : 16,
        transform: "translate(-50%, -50%)",
        background: "radial-gradient(circle, oklch(0.68 0.20 40 / 0.9), oklch(0.68 0.20 40 / 0.1) 60%, transparent 70%)",
        filter: "blur(2px)"
      }
    }
  ) });
}
const ROLES = [
  "Full-Stack Developer",
  "AI/ML Engineer",
  "Embedded Systems Builder",
  "Hackathon Finalist"
];
function TypingTagline() {
  const [text, setText] = reactExports.useState("");
  const [i, setI] = reactExports.useState(0);
  const [deleting, setDeleting] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const word = ROLES[i % ROLES.length];
    const speed = deleting ? 40 : 80;
    const t = setTimeout(() => {
      if (!deleting) {
        const next = word.slice(0, text.length + 1);
        setText(next);
        if (next === word) setTimeout(() => setDeleting(true), 1400);
      } else {
        const next = word.slice(0, text.length - 1);
        setText(next);
        if (next === "") {
          setDeleting(false);
          setI((n) => n + 1);
        }
      }
    }, speed);
    return () => clearTimeout(t);
  }, [text, deleting, i]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-primary", children: [
    text,
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block w-[10px] h-[1.1em] align-middle bg-primary ml-1 animate-blink" })
  ] });
}
function Hero() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { id: "top", className: "relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden noise", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 grid-bg opacity-50" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -top-40 -right-40 w-[300px] md:w-[500px] h-[300px] md:h-[500px] rounded-full bg-primary/10 blur-3xl" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-0 -left-40 w-[250px] md:w-[400px] h-[250px] md:h-[400px] rounded-full bg-secondary/10 blur-3xl" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative max-w-7xl mx-auto px-6 md:px-10 w-full", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-mono text-xs uppercase tracking-[0.3em] text-primary mb-6 flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-8 h-px bg-primary" }),
        "Portfolio · 2026 · Bengaluru"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display font-extrabold leading-[0.85] md:leading-[0.8] tracking-tighter", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block text-[clamp(1.5rem,8vw,7.5rem)] whitespace-nowrap uppercase", children: "YESHWANTH" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block text-[clamp(1.5rem,8vw,7.5rem)] text-outline-primary uppercase", children: "V." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 md:mt-10 grid md:grid-cols-12 gap-8 items-end", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "md:col-span-7", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono text-sm md:text-base mb-4 text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground/60", children: "/> role:" }),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(TypingTagline, {})
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-base md:text-xl text-foreground/80 max-w-xl leading-relaxed", children: [
            "I build things that ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary font-semibold", children: "think" }),
            ". From AI systems that detect stress and bias, to rovers that navigate Mars — I engineer at the edge of what's possible."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 flex flex-wrap gap-3 md:gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "a",
              {
                href: "#work",
                className: "group relative inline-flex items-center gap-3 bg-primary text-primary-foreground font-mono uppercase text-[10px] md:text-xs tracking-widest px-5 md:px-6 py-3.5 md:py-4 hover:bg-primary/90 transition-all hover:-translate-y-0.5",
                children: [
                  "View My Work",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "transition-transform group-hover:translate-x-1", children: "→" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "a",
              {
                href: "#contact",
                className: "inline-flex items-center gap-3 border border-foreground/30 font-mono uppercase text-[10px] md:text-xs tracking-widest px-5 md:px-6 py-3.5 md:py-4 hover:border-primary hover:text-primary transition-colors",
                children: "Get In Touch"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "md:col-span-5 md:text-right flex flex-col md:items-end", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-3 border border-secondary/40 bg-secondary/5 px-4 py-3 rounded-full animate-float mb-4 md:mb-0 w-fit", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "relative flex h-2 w-2 shrink-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75 animate-ping" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "relative inline-flex h-2 w-2 rounded-full bg-secondary" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] md:text-xs uppercase tracking-widest text-secondary whitespace-nowrap", children: "Open to Internships & Freelance" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 hidden md:block font-mono text-xs text-muted-foreground space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: "↳ Software Intelligence" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: "↳ AI / ML Pipelines" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: "↳ Hardware Action" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-6 left-10 font-mono text-[10px] uppercase tracking-widest text-muted-foreground hidden lg:flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-px h-12 bg-foreground/30 animate-pulse" }),
        "Scroll"
      ] })
    ] })
  ] });
}
function Reveal({
  children,
  delay = 0,
  className = "",
  as: Tag = "div"
}) {
  const ref = reactExports.useRef(null);
  reactExports.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  const Component = Tag;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Component,
    {
      ref,
      className: `reveal ${className}`,
      style: { transitionDelay: `${delay}ms` },
      children
    }
  );
}
const PROJECTS = [
  {
    id: 1,
    title: "Cognitive Stress Detection System",
    tag: "AI/ML · Healthcare",
    desc: "Multi-modal stress detection fusing facial analysis, voice intensity, cognitive puzzles, and biometric input into one prediction.",
    stack: ["React", "Node.js", "XGBoost", "RandomForest", "GradientBoost", "Colab"],
    highlight: "4 detection modalities fused into one prediction",
    link: "https://stress-mv6f.onrender.com/",
    accent: "primary"
  },
  {
    id: 2,
    title: "FairLens",
    tag: "AI · Social Impact · GSC",
    desc: "Detects 3 layers of AI bias — social network, behavioral profiling, and ideological/geopolitical bias.",
    stack: ["React", "Vite", "FastAPI", "AIF360", "NetworkX", "Gemini"],
    highlight: "Built under a 4-day hackathon deadline",
    link: "https://github.com/The-Yesh21/Fairness.git",
    accent: "secondary"
  },
  {
    id: 3,
    title: "Alma — AI Learning Platform",
    tag: "EdTech · Full-Stack · SaaS",
    desc: "Intelligent LMS for academies & coaching centres with AI-powered features. A live SaaS being pitched to real clients.",
    stack: ["React", "Node", "AI", "SaaS"],
    highlight: "Real-world SaaS in active sales pipeline",
    link: "https://alma-ebon-ten.vercel.app/",
    accent: "primary"
  },
  {
    id: 4,
    title: "Driver Drowsiness Detection",
    tag: "Computer Vision · Edge AI",
    desc: "Real-time drowsiness detection with MediaPipe + ONNX at the edge, FastAPI backend, React dashboard, ESP32 BLE alerts.",
    stack: ["MediaPipe", "ONNX", "FastAPI", "MongoDB", "ESP32", "BLE"],
    highlight: "Full hardware-to-cloud pipeline",
    link: "https://github.com/The-Yesh21/Drowsy",
    accent: "secondary"
  },
  {
    id: 5,
    title: "ARTEMIS — Planetary Rover Sim",
    tag: "Simulation · RL · Space",
    desc: "Self-learning rover sim with Moon & Mars terrain, A* pathfinding, sensor fusion, and a TensorFlow.js RL agent.",
    stack: ["Three.js", "Cannon.js", "TF.js", "RL", "NASA Data"],
    highlight: "Recognised at planetary surface hackathon",
    link: "https://github.com/The-Yesh21/Rover.git",
    accent: "primary"
  },
  {
    id: 6,
    title: "Anvaya — Legal AI",
    tag: "NLP · Expert Systems · LegalTech",
    desc: "AI-assisted decision support for Indian law (Constitution, IPC, CrPC) — NLP + computer vision + rule-based expert systems.",
    stack: ["NLP", "CV", "Expert Systems", "Python"],
    highlight: "Synthesised from 14+ research papers",
    accent: "secondary"
  },
  {
    id: 7,
    title: "GRC — Get Rid of CAPTCHA",
    tag: "Browser Extension · Security",
    desc: "Manifest V3 extension with a real-time CAPTCHA risk meter — 3-tier additive scoring across network, fingerprint & behaviour.",
    stack: ["Chrome", "Manifest V3", "Security", "JS"],
    highlight: "Real-time risk scoring engine",
    accent: "primary"
  },
  {
    id: 8,
    title: "Talk-to-PDF",
    tag: "RAG · LLM · Productivity",
    desc: "RAG-based PDF Q&A using Cohere embed + command-r-plus, ChromaDB, pdfplumber, LangChain, and Streamlit.",
    stack: ["Cohere", "ChromaDB", "LangChain", "Streamlit"],
    highlight: "End-to-end RAG pipeline",
    accent: "secondary"
  }
];
const SKILLS_TICKER = [
  "React",
  "Node.js",
  "FastAPI",
  "Python",
  "XGBoost",
  "TensorFlow.js",
  "Three.js",
  "MediaPipe",
  "OpenCV",
  "ESP32",
  "MongoDB",
  "PostgreSQL",
  "ChromaDB",
  "LangChain",
  "Cohere",
  "Gemini API",
  "Unity",
  "C++",
  "Docker"
];
const STACK_GROUPS = [
  { label: "Frontend", items: ["React", "Vite", "Tailwind", "Three.js", "HTML/CSS"] },
  { label: "Backend", items: ["Node.js", "Express", "FastAPI", "Flask"] },
  { label: "AI / ML", items: ["Python", "XGBoost", "RandomForest", "TensorFlow.js", "MediaPipe", "OpenCV", "LangChain", "Cohere", "Gemini API", "AIF360"] },
  { label: "Databases", items: ["MongoDB", "PostgreSQL", "ChromaDB", "SQLAlchemy"] },
  { label: "Hardware / Embedded", items: ["ESP32", "BLE", "GSM", "I2C", "Arduino"] },
  { label: "Tools", items: ["Git", "Google Colab", "Unity", "Cannon.js", "Docker"] }
];
const TIMELINE = [
  {
    year: "2024",
    title: "Google Solution Challenge",
    desc: "Built FairLens — an AI bias detection platform — under a brutal 4-day deadline."
  },
  {
    year: "2024",
    title: "Planetary Rover Hackathon",
    desc: "Designed ARTEMIS: ResNet-50 terrain classification + PPO reinforcement learning + sensor fusion."
  },
  {
    year: "Ongoing",
    title: "Freelance Web Developer",
    desc: "Building production sites for coaching centres and academies across Bengaluru and Mysore."
  },
  {
    year: "Now",
    title: "Founder · Alma EdTech LMS",
    desc: "Pitching an AI-powered LMS to academy operators — building, selling, iterating."
  }
];
const STATS = [
  { v: "10+", l: "Projects Built" },
  { v: "4", l: "Domains · Web · AI · Embedded · Sim" },
  { v: "GSC", l: "Google Solution Challenge" },
  { v: "1", l: "Mission · Build what matters" }
];
function About() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { id: "about", className: "relative py-24 md:py-32 border-t border-border/50 overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-6 md:px-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-mono text-xs uppercase tracking-[0.3em] text-primary mb-8 md:mb-12 flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "01" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-12 h-px bg-primary" }),
        "About"
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-12 gap-10 md:gap-12 items-start", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Reveal, { className: "lg:col-span-7", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-bold text-3xl md:text-6xl leading-[1.1] tracking-tight", children: [
            "I'm a CS student who doesn't ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-outline", children: "wait" }),
            " for permission to build."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-6 md:mt-8 text-base md:text-lg text-foreground/70 max-w-2xl leading-relaxed", children: [
            "I orchestrate complex systems — blending ML models, full-stack apps, and hardware circuits into things that ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "actually work" }),
            ". Currently studying Computer Science Engineering at Dr. Ambedkar Institute of Technology, Bengaluru."
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-5 grid grid-cols-2 gap-3", children: STATS.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { delay: i * 80, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border bg-card/40 p-5 md:p-6 h-full hover:border-primary transition-colors group", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display font-bold text-3xl md:text-4xl text-primary group-hover:scale-110 transition-transform origin-left", children: s.v }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 md:mt-3 font-mono text-[9px] md:text-[10px] uppercase tracking-widest text-muted-foreground leading-relaxed", children: s.l })
        ] }) }, s.l)) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-20 md:mt-24 relative overflow-hidden border-y border-border py-4 md:py-6 bg-ink/40", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex animate-marquee whitespace-nowrap", children: [...SKILLS_TICKER, ...SKILLS_TICKER].map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "mx-4 md:mx-8 font-display text-2xl md:text-5xl font-bold text-foreground/30 hover:text-primary transition-colors", children: [
      s,
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary mx-2", children: "✦" })
    ] }, i)) }) })
  ] });
}
function Projects() {
  const [showAll, setShowAll] = reactExports.useState(false);
  const visible = showAll ? PROJECTS : PROJECTS.slice(0, 4);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "work", className: "relative py-32 border-t border-border/50", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-6 md:px-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-mono text-xs uppercase tracking-[0.3em] text-primary mb-6 flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "02" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-12 h-px bg-primary" }),
      "Selected Work"
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { delay: 80, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-bold text-4xl md:text-6xl tracking-tight max-w-3xl", children: [
      "Projects that span ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-outline-primary", children: "software" }),
      ",",
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "AI" }),
      ", and silicon."
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-6", children: visible.map((p, i) => {
      const isPrimary = p.accent === "primary";
      return /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { delay: i % 3 * 80, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "article",
        {
          "data-cursor-hover": true,
          className: "group relative border border-border bg-card/40 p-7 h-full flex flex-col hover:-translate-y-2 transition-all duration-500 hover:border-primary/60 hover:bg-card/70",
          style: {
            boxShadow: "none"
          },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none",
                style: {
                  background: isPrimary ? "radial-gradient(circle at 50% 0%, oklch(0.68 0.20 40 / 0.25), transparent 70%)" : "radial-gradient(circle at 50% 0%, oklch(0.55 0.22 260 / 0.25), transparent 70%)"
                }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex items-start justify-between gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: `font-mono text-[10px] uppercase tracking-widest px-3 py-1 rounded-full border ${isPrimary ? "border-primary/40 text-primary bg-primary/10" : "border-secondary/40 text-secondary bg-secondary/10"}`,
                  children: p.tag
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-xs text-muted-foreground", children: [
                "/ ",
                String(p.id).padStart(2, "0")
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "relative mt-6 font-display font-bold text-2xl leading-tight tracking-tight", children: p.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "relative mt-4 text-sm text-foreground/70 leading-relaxed flex-1", children: p.desc }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative mt-5 flex flex-wrap gap-2", children: p.stack.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "font-mono text-[10px] uppercase tracking-wider text-muted-foreground border border-border px-2 py-1",
                children: t
              },
              t
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mt-6 pt-5 border-t border-border/60 flex items-center justify-between gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono text-[10px] uppercase tracking-widest text-foreground/60 leading-snug", children: [
                "✦ ",
                p.highlight
              ] }),
              p.link && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "a",
                {
                  href: p.link,
                  target: "_blank",
                  rel: "noreferrer",
                  className: "font-mono text-[10px] uppercase tracking-widest text-primary hover:underline whitespace-nowrap",
                  children: "Live →"
                }
              )
            ] })
          ]
        }
      ) }, p.id);
    }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-12 flex justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        onClick: () => setShowAll((s) => !s),
        className: "font-mono uppercase text-xs tracking-widest border border-foreground/30 px-8 py-4 hover:border-primary hover:text-primary transition-colors",
        children: showAll ? "← Show Less" : `Show All ${PROJECTS.length} Projects →`
      }
    ) })
  ] }) });
}
function Stack() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "stack", className: "relative py-32 border-t border-border/50", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-6 md:px-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-mono text-xs uppercase tracking-[0.3em] text-primary mb-6 flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "03" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-12 h-px bg-primary" }),
      "Stack & Skills"
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { delay: 80, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-bold text-4xl md:text-6xl tracking-tight max-w-3xl", children: [
      "The toolkit. ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-outline", children: "End to end." })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-5", children: STACK_GROUPS.map((g, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { delay: i % 3 * 60, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border bg-card/40 p-6 h-full hover:border-primary/60 transition-colors group", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-xl", children: g.label }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-xs text-primary", children: [
          "0",
          i + 1
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "flex flex-wrap gap-2", children: g.items.map((it) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "li",
        {
          className: "font-mono text-xs text-foreground/80 border border-border px-3 py-1.5 group-hover:border-primary/30 transition-colors",
          children: it
        },
        it
      )) })
    ] }) }, g.label)) })
  ] }) });
}
function Timeline() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "timeline", className: "relative py-32 border-t border-border/50", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-6 md:px-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-mono text-xs uppercase tracking-[0.3em] text-primary mb-6 flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "04" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-12 h-px bg-primary" }),
      "Journey"
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { delay: 80, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-bold text-4xl md:text-6xl tracking-tight max-w-3xl", children: [
      "Highlights from the ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "build" }),
      " log."
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-16 md:mt-20 relative", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute left-2 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-10 md:space-y-12", children: TIMELINE.map((t, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { delay: i * 100, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `relative pl-8 md:pl-0 md:grid md:grid-cols-2 md:gap-12 items-center`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `absolute left-2 md:left-1/2 w-2.5 h-2.5 rounded-full bg-primary md:-translate-x-1/2 ring-4 ring-background z-10` }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `${i % 2 === 0 ? "md:text-right md:pr-12" : "md:col-start-2 md:pl-12"}`, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-[10px] md:text-xs uppercase tracking-widest text-primary mb-2", children: t.year }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-xl md:text-2xl mb-2 leading-tight", children: t.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm md:text-base text-foreground/70 leading-relaxed", children: t.desc })
        ] })
      ] }) }, i)) })
    ] })
  ] }) });
}
function Contact() {
  const [sent, setSent] = reactExports.useState(false);
  const onSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const subject = encodeURIComponent(`Portfolio enquiry — ${data.get("name")}`);
    const body = encodeURIComponent(
      `${data.get("message")}

— ${data.get("name")} (${data.get("email")})`
    );
    window.location.href = `mailto:yeshwanth9750@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { id: "contact", className: "relative py-32 border-t border-border/50 overflow-hidden noise", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -top-40 right-0 w-[500px] h-[500px] rounded-full bg-primary/10 blur-3xl" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-6 md:px-10 relative", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-mono text-xs uppercase tracking-[0.3em] text-primary mb-8 flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "05" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-12 h-px bg-primary" }),
        "Contact"
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-12 gap-12 items-start", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Reveal, { className: "lg:col-span-7", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-extrabold text-6xl md:text-8xl leading-[0.9] tracking-tight", children: [
            "Let's build ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-outline-primary", children: "something." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-8 text-xl text-foreground/70 max-w-xl leading-relaxed", children: "Open to internships, freelance projects, and ambitious collaborations. If you're working on something that matters — let's talk." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "a",
            {
              href: "mailto:yeshwanth9750@gmail.com",
              className: "mt-10 inline-flex items-center gap-4 bg-primary text-primary-foreground font-display font-bold text-lg md:text-2xl px-8 py-6 hover:bg-primary/90 transition-all hover:-translate-y-1 group",
              children: [
                "yeshwanth9750@gmail.com",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "transition-transform group-hover:translate-x-2", children: "→" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-10 flex flex-wrap gap-6 font-mono text-xs uppercase tracking-widest", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "https://github.com/The-Yesh21", target: "_blank", rel: "noreferrer", className: "border-b border-foreground/30 pb-1 hover:border-primary hover:text-primary transition-colors", children: "GitHub ↗" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "https://www.linkedin.com/in/the-yesh21", target: "_blank", rel: "noreferrer", className: "border-b border-foreground/30 pb-1 hover:border-primary hover:text-primary transition-colors", children: "LinkedIn ↗" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Bengaluru, India" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { className: "lg:col-span-5", delay: 120, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit, className: "border border-border bg-card/50 p-8 space-y-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-[10px] uppercase tracking-widest text-primary mb-2", children: "/ Quick message" }),
          ["name", "email"].map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-2", children: f }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                name: f,
                required: true,
                type: f === "email" ? "email" : "text",
                className: "w-full bg-transparent border-b border-border focus:border-primary outline-none py-2 font-body text-foreground transition-colors"
              }
            )
          ] }, f)),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-2", children: "Message" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "textarea",
              {
                name: "message",
                required: true,
                rows: 4,
                className: "w-full bg-transparent border-b border-border focus:border-primary outline-none py-2 font-body text-foreground resize-none transition-colors"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "submit",
              className: "w-full bg-primary text-primary-foreground font-mono uppercase text-xs tracking-widest py-4 hover:bg-primary/90 transition-colors",
              children: sent ? "✓ Opening mail…" : "Send Message →"
            }
          )
        ] }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("footer", { className: "mt-32 pt-8 border-t border-border flex flex-wrap justify-between items-center gap-4 font-mono text-xs text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          "© ",
          (/* @__PURE__ */ new Date()).getFullYear(),
          " Yeshwanth V — Built from scratch in Bengaluru."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: "Engineered with ✦ React · Tailwind · Caffeine" })
      ] })
    ] })
  ] });
}
function Index() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Cursor, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Nav, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Hero, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(About, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Projects, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stack, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Timeline, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Contact, {})
    ] })
  ] });
}
export {
  Index as component
};
