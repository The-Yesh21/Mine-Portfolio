export const PROJECTS = [
  {
    id: 1,
    title: "Cognitive Stress Detection System",
    tag: "AI/ML Â· Healthcare",
    desc: "Multi-modal stress detection fusing facial analysis, voice intensity, cognitive puzzles, and biometric input into one prediction.",
    stack: ["React", "Node.js", "XGBoost", "RandomForest", "GradientBoost", "Colab"],
    highlight: "4 detection modalities fused into one prediction",
    link: "https://stress-mv6f.onrender.com/",
    accent: "primary",
  },
  {
    id: 2,
    title: "FairLens",
    tag: "AI Â· Social Impact Â· GSC",
    desc: "Detects 3 layers of AI bias â€” social network, behavioral profiling, and ideological/geopolitical bias.",
    stack: ["React", "Vite", "FastAPI", "AIF360", "NetworkX", "Gemini"],
    highlight: "Built under a 4-day hackathon deadline",
    link: "https://github.com/The-Yesh21/Fairness.git",
    accent: "secondary",
  },
  {
    id: 3,
    title: "Alma â€” AI Learning Platform",
    tag: "EdTech Â· Full-Stack Â· SaaS",
    desc: "Intelligent LMS for academies & coaching centres with AI-powered features. A live SaaS being pitched to real clients.",
    stack: ["React", "Node", "AI", "SaaS"],
    highlight: "Real-world SaaS in active sales pipeline",
    link: "https://alma-ebon-ten.vercel.app/",
    accent: "primary",
  },
  {
    id: 4,
    title: "Driver Drowsiness Detection",
    tag: "Computer Vision Â· Edge AI",
    desc: "Real-time drowsiness detection with MediaPipe + ONNX at the edge, FastAPI backend, React dashboard, ESP32 BLE alerts.",
    stack: ["MediaPipe", "ONNX", "FastAPI", "MongoDB", "ESP32", "BLE"],
    highlight: "Full hardware-to-cloud pipeline",
    link: "https://github.com/The-Yesh21/Drowsy",
    accent: "secondary",
  },
  {
    id: 5,
    title: "ARTEMIS â€” Planetary Rover Sim",
    tag: "Simulation Â· RL Â· Space",
    desc: "Self-learning rover sim with Moon & Mars terrain, A* pathfinding, sensor fusion, and a TensorFlow.js RL agent.",
    stack: ["Three.js", "Cannon.js", "TF.js", "RL", "NASA Data"],
    highlight: "Recognised at planetary surface hackathon",
    link: "https://github.com/The-Yesh21/Rover.git",
    accent: "primary",
  },
  {
    id: 6,
    title: "Anvaya â€” Legal AI",
    tag: "NLP Â· Expert Systems Â· LegalTech",
    desc: "AI-assisted decision support for Indian law (Constitution, IPC, CrPC) â€” NLP + computer vision + rule-based expert systems.",
    stack: ["NLP", "CV", "Expert Systems", "Python"],
    highlight: "Synthesised from 14+ research papers",
    accent: "secondary",
  },
  {
    id: 7,
    title: "GRC â€” Get Rid of CAPTCHA",
    tag: "Browser Extension Â· Security",
    desc: "Manifest V3 extension with a real-time CAPTCHA risk meter â€” 3-tier additive scoring across network, fingerprint & behaviour.",
    stack: ["Chrome", "Manifest V3", "Security", "JS"],
    highlight: "Real-time risk scoring engine",
    accent: "primary",
  },
  {
    id: 8,
    title: "Talk-to-PDF",
    tag: "RAG Â· LLM Â· Productivity",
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
  /** Which accent colour to use â€” "primary" (orange) or "secondary" (blue). */
  accent: "primary" | "secondary";
};

export const TIMELINE: TimelineEntry[] = [
  {
    year: "2024",
    title: "Google Solution Challenge",
    desc: "Built FairLens â€” an AI bias detection platform â€” under a brutal 4-day deadline.",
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
    year: "2024 â€” Ongoing",
    title: "Co-Founder Â· Near By",
    desc: "Co-founding Near By â€” a hyperlocal delivery & commerce platform. Owning product, architecture, and the full-stack build from zero to launch.",
    kind: "Founding",
    accent: "primary",
  },
  {
    year: "Ongoing",
    title: "Software Engineering Intern Â· GreenNetSpark",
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
    title: "Founder Â· Alma EdTech LMS",
    desc: "Pitching an AI-powered LMS to academy operators â€” building, selling, iterating.",
    kind: "Founding",
    accent: "primary",
  },
];
