import type {
  EliasBook,
  EliasLetter,
  EliasNavItem,
  EliasSocialLink,
} from "@/components/ui/elias-author-hero";

/**
 * Hero portrait cutout (transparent PNG/WebP cropped at the waist).
 */
export const HERO_PORTRAIT:
  | { src: string; alt: string; width: number; height: number }
  | undefined = {
  src: "/protrait.png",
  alt: "Portrait of Yeshwanth V",
  width: 1122,
  height: 1402,
};

export const HERO_PROFILE = {
  brand: { name: "YV", href: "#top" },
  navLinks: {
    left: [
      { label: "About", href: "#about" },
      { label: "Work", href: "#work" },
    ] as EliasNavItem[],
    right: [
      { label: "Stack", href: "#stack" },
      { label: "Journey", href: "#timeline" },
    ] as EliasNavItem[],
  },
  navCta: { label: "Contact", href: "#contact" },
  navStatus: { label: "Open to work", detail: "Bengaluru · SWE & AI/ML" },
  name: { first: "Yeshwanth", last: "V." },
  intro: {
    roles: ["Full-Stack", "AI/ML", "Embedded"],
    headline: ["I build systems", "that think", "and ship."],
    description:
      "CS Engineering student in Bengaluru blending ML models, full-stack apps, and hardware circuits into products that work.",
  },
  socialLinks: [
    { label: "GitHub", href: "https://github.com/The-Yesh21" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/the-yesh21" },
    { label: "Email", href: "mailto:yeshwanth9750@gmail.com" },
  ] as EliasSocialLink[],
  bookCard: {
    href: "#work",
    open: "Open",
    close: "Close and show the next project",
    folio: "01",
  },
};

export const HERO_BOOKS: EliasBook[] = [
  {
    label: "Featured Build · 01",
    title: "Cognitive Stress Detection System",
    coverLines: ["Cognitive", "Stress", "Detection"],
    topics: ["XGBoost", "React", "Healthcare"],
    art: "sunrise",
    colors: { cover: "#f8dccb", type: "#4a2518", spine: "#e0a98d" },
    chapter: "Project 01",
    chapterTitle: "Four Modalities, One Signal",
    text: "Facial landmarks, vocal intensity, cognitive puzzles, and biometric telemetry fused through ensemble models into a single real-time stress readout.",
  },
  {
    label: "Social Impact · 02",
    title: "FairLens",
    coverLines: ["Fair", "Lens"],
    topics: ["FastAPI", "AIF360", "Gemini"],
    art: "lamp",
    colors: { cover: "#d3e3d2", type: "#1e3524", spine: "#94b89c" },
    chapter: "Project 02",
    chapterTitle: "Auditing Three Layers of Bias",
    text: "Shipped under a 4-day Google Solution Challenge sprint to expose social-graph, behavioral, and ideological skew across AI outputs.",
  },
  {
    label: "Live SaaS · 03",
    title: "Alma — AI Learning Platform",
    coverLines: ["Alma", "AI Learning", "Platform"],
    topics: ["EdTech", "Node.js", "SaaS"],
    art: "path",
    colors: { cover: "#e2daf0", type: "#2c2246", spine: "#b4a6d8" },
    chapter: "Project 03",
    chapterTitle: "Built for Real Academies",
    text: "An intelligent LMS engineered for coaching centres and academies — turning classroom workflows into adaptive learning experiences in production.",
  },
  {
    label: "Simulation & RL · 04",
    title: "ARTEMIS — Planetary Rover Sim",
    coverLines: ["ARTEMIS", "Planetary", "Rover Sim"],
    topics: ["Three.js", "TF.js", "RL"],
    art: "days",
    colors: { cover: "#d3e6f1", type: "#183044", spine: "#94bdd6" },
    chapter: "Project 04",
    chapterTitle: "Navigating Lunar & Martian Terrain",
    text: "Self-learning rover simulation pairing A* pathfinding, sensor fusion, and a TensorFlow.js reinforcement-learning agent across Moon and Mars maps.",
  },
];

export const HERO_LETTER: EliasLetter = {
  eyebrow: "Builder's Note",
  greeting: "Dear tomorrow,",
  stamp: "Ship / Iterate",
  postmark: "BLR",
  seal: "YV",
  sealing: "Sealing for",
  counter: "Note",
  messages: [
    "Build AI systems that earn trust outside the notebook — measured on real latency, real edge cases, and real people.",
    "Bridge software and silicon: let models talk to APIs, browsers talk to microcontrollers, and prototypes become products.",
    "Choose clarity over noise. Every full-stack route, inference pipeline, and circuit trace should exist to solve something tangible.",
    "Stay relentless from zero to launch: ship fast, listen closely to users, and keep refining until the craft holds up in production.",
  ],
};

export const PROJECTS = [
  {
    id: 1,
    title: "Cognitive Stress Detection System",
    tag: "AI/ML · Healthcare",
    desc: "Multi-modal stress detection fusing facial analysis, voice intensity, cognitive puzzles, and biometric input into one prediction.",
    stack: ["React", "Node.js", "XGBoost", "RandomForest", "GradientBoost", "Colab"],
    highlight: "4 detection modalities fused into one prediction",
    link: "https://stress-mv6f.onrender.com/",
    accent: "primary",
  },
  {
    id: 2,
    title: "FairLens",
    tag: "AI · Social Impact · GSC",
    desc: "Detects 3 layers of AI bias — social network, behavioral profiling, and ideological/geopolitical bias.",
    stack: ["React", "Vite", "FastAPI", "AIF360", "NetworkX", "Gemini"],
    highlight: "Built under a 4-day hackathon deadline",
    link: "https://github.com/The-Yesh21/Fairness.git",
    accent: "secondary",
  },
  {
    id: 3,
    title: "Alma — AI Learning Platform",
    tag: "EdTech · Full-Stack · SaaS",
    desc: "Intelligent LMS for academies & coaching centres with AI-powered features. A live SaaS being pitched to real clients.",
    stack: ["React", "Node", "AI", "SaaS"],
    highlight: "Real-world SaaS in active sales pipeline",
    link: "https://alma-ebon-ten.vercel.app/",
    accent: "primary",
  },
  {
    id: 4,
    title: "Driver Drowsiness Detection",
    tag: "Computer Vision · Edge AI",
    desc: "Real-time drowsiness detection with MediaPipe + ONNX at the edge, FastAPI backend, React dashboard, ESP32 BLE alerts.",
    stack: ["MediaPipe", "ONNX", "FastAPI", "MongoDB", "ESP32", "BLE"],
    highlight: "Full hardware-to-cloud pipeline",
    link: "https://github.com/The-Yesh21/Drowsy",
    accent: "secondary",
  },
  {
    id: 5,
    title: "ARTEMIS — Planetary Rover Sim",
    tag: "Simulation · RL · Space",
    desc: "Self-learning rover sim with Moon & Mars terrain, A* pathfinding, sensor fusion, and a TensorFlow.js RL agent.",
    stack: ["Three.js", "Cannon.js", "TF.js", "RL", "NASA Data"],
    highlight: "Recognised at planetary surface hackathon",
    link: "https://github.com/The-Yesh21/Rover.git",
    accent: "primary",
  },
  {
    id: 6,
    title: "Anvaya — Legal AI",
    tag: "NLP · Expert Systems · LegalTech",
    desc: "AI-assisted decision support for Indian law (Constitution, IPC, CrPC) — NLP + computer vision + rule-based expert systems.",
    stack: ["NLP", "CV", "Expert Systems", "Python"],
    highlight: "Synthesised from 14+ research papers",
    accent: "secondary",
  },
  {
    id: 7,
    title: "GRC — Get Rid of CAPTCHA",
    tag: "Browser Extension · Security",
    desc: "Manifest V3 extension with a real-time CAPTCHA risk meter — 3-tier additive scoring across network, fingerprint & behaviour.",
    stack: ["Chrome", "Manifest V3", "Security", "JS"],
    highlight: "Real-time risk scoring engine",
    accent: "primary",
  },
  {
    id: 8,
    title: "Talk-to-PDF",
    tag: "RAG · LLM · Productivity",
    desc: "RAG-based PDF Q&A using Cohere embed + command-r-plus, ChromaDB, pdfplumber, LangChain, and Streamlit.",
    stack: ["Cohere", "ChromaDB", "LangChain", "Streamlit"],
    highlight: "End-to-end RAG pipeline",
    accent: "secondary",
  },
];

export const SKILLS_TICKER = [
  "React", "Node.js", "FastAPI", "Python", "XGBoost", "TensorFlow.js",
  "Three.js", "MediaPipe", "OpenCV", "ESP32", "MongoDB", "PostgreSQL",
  "ChromaDB", "LangChain", "Cohere", "Gemini API", "Unity", "C++", "Docker",
];

export const STACK_GROUPS = [
  { label: "Frontend", items: ["React", "Vite", "Tailwind", "Three.js", "HTML/CSS"] },
  { label: "Backend", items: ["Node.js", "Express", "FastAPI", "Flask"] },
  { label: "AI / ML", items: ["Python", "XGBoost", "RandomForest", "TensorFlow.js", "MediaPipe", "OpenCV", "LangChain", "Cohere", "Gemini API", "AIF360"] },
  { label: "Databases", items: ["MongoDB", "PostgreSQL", "ChromaDB", "SQLAlchemy"] },
  { label: "Hardware / Embedded", items: ["ESP32", "BLE", "GSM", "I2C", "Arduino"] },
  { label: "Tools", items: ["Git", "Google Colab", "Unity", "Cannon.js", "Docker"] },
];

export type TimelineEntry = {
  year: string;
  title: string;
  desc: string;
  /** Short category label shown as a pill on each node. */
  kind: "Internship" | "Founding" | "Competition" | "Freelance";
  /** Which accent colour to use — "primary" (orange) or "secondary" (blue). */
  accent: "primary" | "secondary";
};

export const TIMELINE: TimelineEntry[] = [
  {
    year: "2024",
    title: "Google Solution Challenge",
    desc: "Built FairLens — an AI bias detection platform — under a brutal 4-day deadline.",
    kind: "Competition",
    accent: "primary",
  },
  {
    year: "2024",
    title: "Planetary Rover Hackathon",
    desc: "Designed ARTEMIS: ResNet-50 terrain classification + PPO reinforcement learning + sensor fusion.",
    kind: "Competition",
    accent: "secondary",
  },
  {
    year: "2024 — Ongoing",
    title: "Co-Founder · Near By",
    desc: "Co-founding Near By — a hyperlocal delivery & commerce platform. Owning product, architecture, and the full-stack build from zero to launch.",
    kind: "Founding",
    accent: "primary",
  },
  {
    year: "Ongoing",
    title: "Software Engineering Intern · GreenNetSpark",
    desc: "Interning at GreenNetSpark, a fast-moving startup. Shipping production features across the stack and learning how real products scale beyond the demo.",
    kind: "Internship",
    accent: "secondary",
  },
  {
    year: "Ongoing",
    title: "Freelance Web Developer",
    desc: "Building production sites for coaching centres and academies across Bengaluru and Mysore.",
    kind: "Freelance",
    accent: "secondary",
  },
  {
    year: "Now",
    title: "Founder · Alma EdTech LMS",
    desc: "Pitching an AI-powered LMS to academy operators — building, selling, iterating.",
    kind: "Founding",
    accent: "primary",
  },
];
