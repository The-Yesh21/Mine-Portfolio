import { j as jsxRuntimeExports, r as reactExports } from "../_libs/react.mjs";
import { L as LazyMotion, d as domAnimation, b as useMotionValue, e as useSpring, f as useTransform, u as useMotionTemplate, m, c as useReducedMotion, a as animate, A as AnimatePresence } from "../_libs/framer-motion.mjs";
import { a as ArrowUpRight, A as ArrowRight } from "../_libs/lucide-react.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
function Cursor() {
  const [pos, setPos] = reactExports.useState({ x: -100, y: -100 });
  const [hover, setHover] = reactExports.useState(false);
  const [visible, setVisible] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const move = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      const target = e.target instanceof Element ? e.target : null;
      const inHero = !!target?.closest("#top");
      setVisible(!inHero);
      setHover(!inHero && !!target?.closest("a, button, [data-cursor-hover]"));
    };
    const leave = () => setVisible(false);
    window.addEventListener("mousemove", move);
    document.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseleave", leave);
    };
  }, []);
  if (!visible) return null;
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
const cn = (...classes) => classes.filter(Boolean).join(" ");
const EASE = [0.16, 1, 0.3, 1];
const DEFAULT_MOTION = {
  delays: { nav: 0, first: 0.1, last: 0.25, portrait: 0.4, book: 0.6, pad: 0.7, intro: 0.8, socials: 1.15 },
  letterStagger: 0.055,
  depth: { portrait: 14, first: 6, last: 9 },
  letter: { perCharacter: 0.075, pauseAfterPunctuation: 0.36, beforeSeal: 1.4, press: 0.8, sealHold: 4.8 },
  bookTilt: 14,
  bookOpen: 34,
  bookCycle: 3,
  spotlight: { radius: 145, readyAfter: 2.1 },
  cursor: { dot: 10, ring: 44, disc: 72, readLabel: "Click" }
};
const DEFAULT_SPLASH = {
  drawAt: 0.1,
  drawDuration: 0.75,
  floodAt: 0.7,
  floodDuration: 0.65,
  openAt: 1.4,
  openDuration: 0.85,
  fontTimeout: 1.2
};
const MEDIA = {
  finePointer: "(hover: hover) and (pointer: fine)",
  composition: "(min-width: 1024px) and (min-aspect-ratio: 5/4)",
  reducedMotion: "(prefers-reduced-motion: reduce)"
};
const EMPTY_LETTER = { eyebrow: "", greeting: "", stamp: "", postmark: "", seal: "", sealing: "", messages: [], counter: "" };
const EliasContext = reactExports.createContext(null);
const useElias = () => {
  const value = reactExports.useContext(EliasContext);
  if (!value) throw new Error("Elias parts must render inside <Elias>");
  return value;
};
const useReduce = () => {
  const { REDUCED } = useElias();
  const system = useReducedMotion();
  return REDUCED ?? system;
};
const IntroContext = reactExports.createContext(true);
const useIntroStarted = () => reactExports.useContext(IntroContext);
const OnScreenContext = reactExports.createContext(true);
const useHeroOnScreen = () => reactExports.useContext(OnScreenContext);
const useMediaQuery = (query) => {
  const subscribe = reactExports.useCallback(
    (onChange) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", onChange);
      return () => list.removeEventListener("change", onChange);
    },
    [query]
  );
  return reactExports.useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false
  );
};
const reveal = (reduceMotion, delay, duration = 1) => {
  return reduceMotion ? { duration: 0 } : { delay, duration, ease: EASE };
};
const AuthorInkFilters = (props) => {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { width: "0", height: "0", "aria-hidden": true, focusable: "false", className: "absolute", ...props, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("filter", { id: "ea-ink-duotone", colorInterpolationFilters: "sRGB", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "feColorMatrix",
        {
          type: "matrix",
          values: "0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0 0 0 1 0"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("feComponentTransfer", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("feFuncR", { type: "table", tableValues: "0.090 0.25 1 0.965" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("feFuncG", { type: "table", tableValues: "0.078 0.215 0.282 0.957" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("feFuncB", { type: "table", tableValues: "0.071 0.195 0.161 0.941" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("filter", { id: "ea-ink-outline", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("feMorphology", { in: "SourceAlpha", operator: "erode", radius: "2", result: "inside" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("feComposite", { in: "SourceGraphic", in2: "inside", operator: "out" })
    ] })
  ] });
};
const AuthorCoverDays = (props) => {
  const days = Array.from({ length: 20 }, (_, index) => ({
    x: 20 + index % 5 * 15,
    y: 84 + Math.floor(index / 5) * 11,
    marked: index === 12
  }));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 100 139", preserveAspectRatio: "xMidYMid slice", "aria-hidden": true, ...props, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { width: "100", height: "139", fill: "#d3e6f1" }),
    days.map((day) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "circle",
      {
        cx: day.x,
        cy: day.y,
        r: day.marked ? 5 : 3.4,
        fill: day.marked ? "#ff9f80" : "#a3c8de"
      },
      `${day.x}-${day.y}`
    ))
  ] });
};
const AuthorCoverLamp = (props) => {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 100 139", preserveAspectRatio: "xMidYMid slice", "aria-hidden": true, ...props, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { width: "100", height: "139", fill: "#d3e3d2" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "70", cy: "86", r: "30", fill: "#e6efdf" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "70", cy: "86", r: "14", fill: "#f6efd9" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "12", y: "112", width: "56", height: "10", rx: "1.5", fill: "#8fb59a" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "18", y: "102", width: "46", height: "10", rx: "1.5", fill: "#a9c8b1" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "14", y: "92", width: "40", height: "10", rx: "1.5", fill: "#f2e9d6" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "0", y: "122", width: "100", height: "17", fill: "#bcd4bd" })
  ] });
};
const AuthorCoverPath = (props) => {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 100 139", preserveAspectRatio: "xMidYMid slice", "aria-hidden": true, ...props, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { width: "100", height: "139", fill: "#e2daf0" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "84", cy: "30", r: "7", fill: "#f6f1fb" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "path",
      {
        d: "M92 139c-10-14-34-14-30-28s24-12 14-26-46-6-50-18",
        fill: "none",
        stroke: "#b4a6d8",
        strokeWidth: "8",
        strokeLinecap: "round"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { fill: "#f6f1fb", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "79", cy: "128", r: "1.6" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "65", cy: "116", r: "1.6" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "73", cy: "100", r: "1.6" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "60", cy: "88", r: "1.6" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "42", cy: "82", r: "1.6" })
    ] })
  ] });
};
const AuthorCoverSunrise = (props) => {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 100 139", preserveAspectRatio: "xMidYMid slice", "aria-hidden": true, ...props, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { width: "100", height: "139", fill: "#f8dccb" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "50", cy: "96", r: "38", fill: "#fbe7da" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M20 96a30 30 0 0 1 60 0Z", fill: "#ff9f80" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { y: "96", width: "100", height: "43", fill: "#f3c7ae" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "14", y: "104", width: "72", height: "2.4", rx: "1.2", fill: "#eab295" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "24", y: "112", width: "52", height: "2.4", rx: "1.2", fill: "#eab295" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "34", y: "120", width: "32", height: "2.4", rx: "1.2", fill: "#eab295" })
  ] });
};
const InkButton = ({ label, icon = "right", href, disabled = false, onClick, className }) => {
  const Arrow = icon === "up-right" ? ArrowUpRight : ArrowRight;
  const classes = cn("ea-cta", icon === "up-right" && "ea-cta-diagonal", className);
  const content = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ea-cta-label", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { "aria-hidden": true, className: "ea-cta-mark", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Arrow, { className: "ea-cta-arrow ea-cta-arrow-out", strokeWidth: 2 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Arrow, { className: "ea-cta-arrow ea-cta-arrow-in", strokeWidth: 2 })
    ] })
  ] });
  if (href) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href, className: classes, children: content });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: classes, disabled, onClick, children: content });
};
const measureKerning = (element, text) => {
  const context = document.createElement("canvas").getContext("2d");
  if (!context) return [];
  const style = getComputedStyle(element);
  const shown = style.textTransform === "uppercase" ? text.toUpperCase() : text;
  context.font = `${style.fontWeight} 100px ${style.fontFamily}`;
  const width = (value) => context.measureText(value).width;
  return [...shown].map((letter, index) => {
    const next = shown[index + 1];
    return next ? (width(letter + next) - width(letter) - width(next)) / 100 : 0;
  });
};
const MaskedWord = ({ text, delay, from, reverse = false }) => {
  const { MOTION } = useElias();
  const [kerning, setKerning] = reactExports.useState([]);
  const wordRef = reactExports.useRef(null);
  const reduceMotion = useReduce();
  const started = useIntroStarted();
  const letters = [...text];
  const offset = from === "below" ? "105%" : "-105%";
  reactExports.useEffect(() => {
    let active = true;
    document.fonts.ready.then(() => {
      if (active && wordRef.current) setKerning(measureKerning(wordRef.current, text));
    });
    return () => {
      active = false;
    };
  }, [text]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { ref: wordRef, "aria-hidden": true, className: "inline-block whitespace-nowrap", children: letters.map((letter, index) => {
    const order = reverse ? letters.length - 1 - index : index;
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "span",
      {
        className: "ea-letter-mask inline-block",
        style: kerning[index] ? { marginRight: `${kerning[index]}em` } : void 0,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          m.span,
          {
            className: "inline-block",
            initial: { transform: `translateY(${offset})` },
            animate: started ? { transform: "translateY(0%)" } : void 0,
            transition: reveal(reduceMotion, delay + order * MOTION.letterStagger, 1.05),
            children: letter
          }
        )
      },
      `${letter}-${index}`
    );
  }) });
};
const TRAIL_SPRING = { stiffness: 420, damping: 34, mass: 0.5 };
const modeFor = (target) => {
  if (!(target instanceof Element)) return "dot";
  if (target.closest(".ea-book-frame")) return "read";
  if (target.closest("a, button")) return "link";
  return "dot";
};
const InkCursor = () => {
  const [mode, setMode] = reactExports.useState("dot");
  const rootRef = reactExports.useRef(null);
  const modeRef = reactExports.useRef("dot");
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const visible = useMotionValue(0);
  const trailX = useSpring(x, TRAIL_SPRING);
  const trailY = useSpring(y, TRAIL_SPRING);
  const { MOTION } = useElias();
  const { dot, ring, disc, readLabel } = MOTION.cursor;
  reactExports.useEffect(() => {
    const hero = rootRef.current?.parentElement;
    if (!hero) return;
    const handleMove = (event) => {
      const rect = hero.getBoundingClientRect();
      const next = modeFor(event.target);
      x.set(event.clientX - rect.left);
      y.set(event.clientY - rect.top);
      visible.set(1);
      if (next !== modeRef.current) {
        modeRef.current = next;
        setMode(next);
      }
    };
    const handleLeave = () => visible.set(0);
    hero.addEventListener("pointermove", handleMove, { passive: true });
    hero.addEventListener("pointerleave", handleLeave);
    return () => {
      hero.removeEventListener("pointermove", handleMove);
      hero.removeEventListener("pointerleave", handleLeave);
    };
  }, [x, y, visible]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ref: rootRef, "aria-hidden": true, className: "pointer-events-none absolute inset-0 z-[60] overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(m.div, { className: "absolute top-0 left-0", style: { x: trailX, y: trailY, opacity: visible }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        m.div,
        {
          className: "border-ea-accent absolute rounded-full border-[1.5px]",
          style: { width: ring, height: ring, left: -ring / 2, top: -ring / 2 },
          initial: { transform: "scale(0.2)", opacity: 0 },
          animate: mode === "link" ? { transform: "scale(1)", opacity: 1 } : { transform: "scale(0.2)", opacity: 0 },
          transition: { duration: 0.35, ease: EASE }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        m.div,
        {
          className: "bg-ea-accent text-ea-page absolute grid place-items-center rounded-full text-[11px] font-medium tracking-[0.18em] uppercase",
          style: { width: disc, height: disc, left: -disc / 2, top: -disc / 2 },
          initial: { transform: "scale(0)", opacity: 0 },
          animate: mode === "read" ? { transform: "scale(1)", opacity: 1 } : { transform: "scale(0)", opacity: 0 },
          transition: { duration: 0.4, ease: EASE },
          children: readLabel
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(m.div, { className: "absolute top-0 left-0", style: { x, y, opacity: visible }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      m.div,
      {
        className: "bg-ea-accent ring-ea-page absolute rounded-full ring-2",
        style: { width: dot, height: dot, left: -dot / 2, top: -dot / 2 },
        animate: { transform: mode === "dot" ? "scale(1)" : mode === "link" ? "scale(0.5)" : "scale(0)" },
        transition: { duration: 0.3, ease: EASE }
      }
    ) })
  ] });
};
const SWEEP_EASE = [0.76, 0, 0.24, 1];
const FLOOD = { fromRadius: 70, toRadius: 760 };
const InkSplash = ({ onOpen }) => {
  const { INTRO, NAME, SPLASH } = useElias();
  const [tracing, setTracing] = reactExports.useState(false);
  const [done, setDone] = reactExports.useState(false);
  const openedRef = reactExports.useRef(false);
  const clipId = reactExports.useId();
  const hole = useMotionValue(0);
  const holeEdge = useTransform(hole, (value) => value - 1);
  const maskImage = useMotionTemplate`radial-gradient(circle ${hole}px at 50% 50%, transparent ${holeEdge}px, #000 ${hole}px)`;
  const wipeId = reactExports.useId();
  const open = reactExports.useCallback(() => {
    if (openedRef.current) return;
    openedRef.current = true;
    onOpen();
    const radius = Math.hypot(window.innerWidth, window.innerHeight) / 2 + 24;
    animate(hole, radius, { duration: SPLASH.openDuration, ease: SWEEP_EASE }).then(() => setDone(true));
  }, [hole, onOpen]);
  reactExports.useEffect(() => {
    let active = true;
    const timeout = new Promise((resolve) => window.setTimeout(resolve, SPLASH.fontTimeout * 1e3));
    Promise.race([document.fonts.ready, timeout]).then(() => {
      if (active) setTracing(true);
    });
    return () => {
      active = false;
    };
  }, []);
  reactExports.useEffect(() => {
    if (!tracing) return;
    const timer = window.setTimeout(open, SPLASH.openAt * 1e3);
    return () => window.clearTimeout(timer);
  }, [tracing, open]);
  reactExports.useEffect(() => {
    if (done) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    window.addEventListener("keydown", open);
    return () => {
      root.style.overflow = previous;
      window.removeEventListener("keydown", open);
    };
  }, [done, open]);
  const firstFontSize = NAME.first.length > 5 ? Math.round(300 * Math.min(1, 4.3 / NAME.first.length)) : 300;
  const lastFontSize = NAME.last.length > 6 ? Math.round(196 * Math.min(1, 6 / NAME.last.length)) : 196;
  if (done) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    m.div,
    {
      "aria-hidden": true,
      className: "ea-splash bg-ea-ink fixed top-0 left-0 z-50 flex h-svh w-full flex-col",
      style: { maskImage, WebkitMaskImage: maskImage },
      onPointerDown: open,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ea-wrap flex h-19 shrink-0 items-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          m.p,
          {
            className: "text-ea-page/70 flex gap-[0.6em] text-[11px] font-medium tracking-[0.2em] uppercase",
            initial: { opacity: 0 },
            animate: tracing ? { opacity: 1 } : void 0,
            transition: { delay: 0.2, duration: 0.8 },
            children: INTRO.roles.map((role, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs(reactExports.Fragment, { children: [
              index > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-ea-accent", children: "/" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: role })
            ] }, role))
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute inset-0 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 23 1000 414", className: "ea-splash-name font-ea-display font-black", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("defs", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("clipPath", { id: wipeId, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              m.rect,
              {
                x: 0,
                y: 0,
                width: 1e3,
                height: 440,
                style: { originX: 0 },
                initial: { scaleX: 0 },
                animate: tracing ? { scaleX: 1 } : void 0,
                transition: { delay: SPLASH.drawAt, duration: SPLASH.drawDuration, ease: EASE }
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("clipPath", { id: clipId, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              m.circle,
              {
                cx: 0,
                cy: 230,
                r: FLOOD.fromRadius,
                initial: { x: -260, scale: 1 },
                animate: tracing ? { x: 500, scale: FLOOD.toRadius / FLOOD.fromRadius } : void 0,
                transition: { delay: SPLASH.floodAt, duration: SPLASH.floodDuration, ease: SWEEP_EASE }
              }
            ) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { clipPath: `url(#${wipeId})`, filter: "url(#ea-ink-outline)", textAnchor: "middle", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("text", { x: 500, y: 255, fontSize: firstFontSize, letterSpacing: "0.02em", fill: "var(--color-ea-accent)", children: NAME.first.toUpperCase() }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("text", { x: 500, y: 424, fontSize: lastFontSize, letterSpacing: "0.02em", fill: "var(--color-ea-page)", children: NAME.last.toUpperCase() })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { clipPath: `url(#${clipId})`, textAnchor: "middle", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("text", { x: 500, y: 255, fontSize: firstFontSize, letterSpacing: "0.02em", fill: "var(--color-ea-accent)", children: NAME.first.toUpperCase() }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("text", { x: 500, y: 424, fontSize: lastFontSize, letterSpacing: "0.02em", fill: "var(--color-ea-page)", children: NAME.last.toUpperCase() })
          ] })
        ] }) })
      ]
    }
  );
};
const NavLink = ({ label, href, active = false, step }) => {
  const { MOTION } = useElias();
  const reduceMotion = useReduce();
  const started = useIntroStarted();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    m.li,
    {
      initial: { opacity: 0, transform: "translateY(8px)" },
      animate: started ? { opacity: 1, transform: "translateY(0px)" } : void 0,
      transition: reveal(reduceMotion, MOTION.delays.nav + 0.15 + step * 0.08, 0.8),
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "a",
        {
          href,
          "aria-current": active ? "page" : void 0,
          className: cn(
            "ea-nav-link inline-flex min-h-10 items-center gap-2 font-medium uppercase",
            active ? "text-ea-accent" : "text-ea-ink"
          ),
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ea-roll", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, children: label })
          ] })
        }
      )
    }
  );
};
const HeroNavbar = () => {
  const { BRAND, MOTION, NAV_CTA, NAV_LINKS, NAV_STATUS } = useElias();
  const reduceMotion = useReduce();
  const started = useIntroStarted();
  const { left, right } = NAV_LINKS;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "ea-wrap", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { "aria-label": "Main", className: "ea-nav", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "a",
      {
        href: BRAND.href,
        className: "ea-nav-logo font-ea-display text-ea-accent overflow-y-clip leading-none font-black tracking-[-0.045em] uppercase",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          m.span,
          {
            className: "block",
            initial: { transform: "translateY(105%)" },
            animate: started ? { transform: "translateY(0%)" } : void 0,
            transition: reveal(reduceMotion, MOTION.delays.nav, 0.9),
            children: BRAND.name
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      m.p,
      {
        className: "ea-nav-status",
        initial: { opacity: 0 },
        animate: started ? { opacity: 1 } : void 0,
        transition: reveal(reduceMotion, MOTION.delays.nav + 0.5, 0.8),
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, className: "ea-nav-status-dot" }),
          NAV_STATUS.label,
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, className: "text-ea-accent", children: "·" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-ea-ink", children: NAV_STATUS.detail })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "ea-nav-left", children: left.map((link, index) => /* @__PURE__ */ jsxRuntimeExports.jsx(NavLink, { ...link, step: left.length - 1 - index }, link.label)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "ea-nav-right", children: right.map((link, index) => /* @__PURE__ */ jsxRuntimeExports.jsx(NavLink, { ...link, step: index }, link.label)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      m.div,
      {
        className: "ea-nav-cta",
        initial: { opacity: 0, transform: "translateY(8px)" },
        animate: started ? { opacity: 1, transform: "translateY(0px)" } : void 0,
        transition: reveal(reduceMotion, MOTION.delays.nav + 0.15 + right.length * 0.08, 0.8),
        children: NAV_CTA && /* @__PURE__ */ jsxRuntimeExports.jsx(InkButton, { label: NAV_CTA.label, href: NAV_CTA.href, icon: "up-right" })
      }
    )
  ] }) });
};
const WRITTEN = {
  hidden: { opacity: 0, transform: "translateY(0.45em)", clipPath: "inset(0% 0% 100% 0%)" },
  shown: { opacity: 1, transform: "translateY(0em)", clipPath: "inset(-20% -5% -35% -5%)" }
};
const AuthorIntro = () => {
  const { INTRO, MOTION } = useElias();
  const reduceMotion = useReduce();
  const started = useIntroStarted();
  const start = MOTION.delays.intro;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ea-intro", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      m.p,
      {
        className: "ea-intro-roles text-ea-ink font-medium uppercase",
        initial: WRITTEN.hidden,
        animate: started ? WRITTEN.shown : void 0,
        transition: reveal(reduceMotion, start, 0.9),
        children: INTRO.roles.map((role, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs(reactExports.Fragment, { children: [
          index > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, className: "text-ea-accent", children: "/" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: role })
        ] }, role))
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "ea-intro-headline text-ea-ink font-medium", children: INTRO.headline.map((line, index) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      m.span,
      {
        className: "block",
        initial: WRITTEN.hidden,
        animate: started ? WRITTEN.shown : void 0,
        transition: reveal(reduceMotion, start + 0.1 + index * 0.09, 1),
        children: line
      },
      line
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      m.hr,
      {
        className: "ea-intro-rule bg-ea-accent origin-left border-0",
        initial: { transform: "scaleX(0)" },
        animate: started ? { transform: "scaleX(1)" } : void 0,
        transition: reveal(reduceMotion, start + 0.45, 0.9)
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      m.p,
      {
        className: "ea-intro-description text-ea-muted font-light",
        initial: { opacity: 0, transform: "translateY(10px)" },
        animate: started ? { opacity: 1, transform: "translateY(0px)" } : void 0,
        transition: reveal(reduceMotion, start + 0.55, 0.9),
        children: INTRO.description
      }
    )
  ] });
};
const SocialLinks = () => {
  const { MOTION, SOCIAL_LINKS } = useElias();
  const reduceMotion = useReduce();
  const started = useIntroStarted();
  const enter = (step) => reveal(reduceMotion, MOTION.delays.socials + step * 0.07, 0.8);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "ul",
    {
      "aria-label": "Social links",
      className: "ea-socials text-ea-ink flex items-center gap-2.5 text-[14px] lg:gap-2 lg:text-[13px]",
      children: SOCIAL_LINKS.map((link, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs(reactExports.Fragment, { children: [
        index > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
          m.li,
          {
            "aria-hidden": true,
            className: "text-ea-accent",
            initial: { opacity: 0 },
            animate: started ? { opacity: 1 } : void 0,
            transition: enter(index * 2 - 1),
            children: "/"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          m.li,
          {
            initial: { opacity: 0, transform: "translateY(8px)" },
            animate: started ? { opacity: 1, transform: "translateY(0px)" } : void 0,
            transition: enter(index * 2),
            children: /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: link.href, target: "_blank", rel: "noreferrer", className: "ea-link inline-flex min-h-10 items-center", children: link.label })
          }
        )
      ] }, link.label))
    }
  );
};
const tomorrowLabel = () => {
  const date = /* @__PURE__ */ new Date();
  date.setDate(date.getDate() + 1);
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
};
const pad = (value) => String(value).padStart(2, "0");
const Envelope = ({ date }) => {
  const { LETTER } = useElias();
  const reduceMotion = useReduce();
  const timing = (delay, duration) => reduceMotion ? { duration: 0 } : { delay, duration, ease: EASE };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { "aria-hidden": true, className: "ea-envelope", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      m.span,
      {
        className: "ea-envelope-letter",
        initial: { transform: "translateY(-78%)" },
        animate: { transform: "translateY(6%)" },
        transition: timing(0.2, 1.05)
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ea-envelope-side ea-envelope-left" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ea-envelope-side ea-envelope-right" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ea-envelope-bottom" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      m.span,
      {
        className: "ea-envelope-flap",
        initial: { transform: "rotateX(180deg)", opacity: 0 },
        animate: { transform: "rotateX(0deg)", opacity: 1 },
        transition: timing(1.2, 0.95),
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ea-envelope-flap-shape" })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      m.span,
      {
        className: "ea-wax-seal font-ea-display",
        initial: { transform: "scale(2.2)", opacity: 0 },
        animate: { transform: "scale(1)", opacity: 1 },
        transition: timing(2.25, 0.55),
        children: LETTER.seal
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      m.span,
      {
        className: "ea-postmark",
        initial: { transform: "scale(1.7) rotate(-34deg)", opacity: 0 },
        animate: { transform: "scale(1) rotate(-12deg)", opacity: 1 },
        transition: timing(2.75, 0.55),
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: LETTER.postmark }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ea-postmark-date", children: date })
        ]
      }
    )
  ] });
};
const TomorrowLetter = () => {
  const { LETTER, MOTION } = useElias();
  const [index, setIndex] = reactExports.useState(0);
  const [typed, setTyped] = reactExports.useState(0);
  const [stage, setStage] = reactExports.useState("typing");
  const waitedRef = reactExports.useRef({ step: "", ms: 0 });
  const reduceMotion = useReduce();
  const started = useIntroStarted();
  const onScreen = useHeroOnScreen();
  const timing = MOTION.letter;
  const message = LETTER.messages[index];
  const shown = reduceMotion ? message : message.slice(0, typed);
  const finished = shown.length === message.length;
  const swap = reduceMotion ? { duration: 0 } : { duration: 0.75, ease: EASE };
  reactExports.useEffect(() => {
    if (!started || reduceMotion || !onScreen) return;
    let delay;
    let step;
    if (stage === "typing" && typed < message.length) {
      const previous = message[typed - 1] ?? "";
      delay = timing.perCharacter + (/[,.]/.test(previous) ? timing.pauseAfterPunctuation : 0);
      step = () => setTyped((count) => count + 1);
    } else if (stage === "typing") {
      delay = timing.beforeSeal;
      step = () => setStage("pressing");
    } else if (stage === "pressing") {
      delay = timing.press;
      step = () => setStage("sealing");
    } else {
      delay = timing.sealHold;
      step = () => {
        setIndex((current) => (current + 1) % LETTER.messages.length);
        setTyped(0);
        setStage("typing");
      };
    }
    const key = `${index}:${stage}:${typed}`;
    const waited = waitedRef.current.step === key ? waitedRef.current.ms : 0;
    const begun = performance.now() - waited;
    const timer = window.setTimeout(step, Math.max(0, delay * 1e3 - waited));
    return () => {
      waitedRef.current = { step: key, ms: performance.now() - begun };
      window.clearTimeout(timer);
    };
  }, [started, reduceMotion, onScreen, index, stage, typed, message, timing]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    m.section,
    {
      "aria-label": LETTER.eyebrow,
      className: "ea-pad",
      initial: { clipPath: "inset(0% 0% 0% 100%)" },
      animate: started ? { clipPath: "inset(-10% -10% 0% -10%)" } : void 0,
      transition: reveal(reduceMotion, MOTION.delays.pad, 1.15),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "sr-only", children: `${LETTER.greeting} ${LETTER.messages[0]}` }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": true, className: "ea-pad-inner", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", initial: false, children: stage !== "sealing" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          m.div,
          {
            className: "ea-letter-sheet",
            initial: { opacity: 0, transform: "translateY(28px) rotate(-1.4deg)" },
            animate: { opacity: 1, transform: "translateY(0px) rotate(-1.4deg)" },
            exit: { opacity: 0, transform: "translateY(40px) scale(0.94) rotate(-1.4deg)" },
            transition: swap,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "ea-letter-eyebrow", children: LETTER.eyebrow }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: cn("ea-letter-stamp", finished && "is-ready", stage === "pressing" && "is-pressed"), children: LETTER.stamp }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "ea-letter-greeting", children: LETTER.greeting }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "ea-letter-field ea-letter-read", children: [
                shown,
                stage === "typing" && !reduceMotion && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ea-letter-caret" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "ea-letter-meta", children: [
                LETTER.counter,
                " ",
                pad(index + 1),
                " / ",
                pad(LETTER.messages.length)
              ] })
            ]
          },
          `sheet-${index}`
        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
          m.div,
          {
            className: "ea-letter-envelope-view",
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            exit: { opacity: 0, x: "70%", rotate: 8 },
            transition: reduceMotion ? { duration: 0 } : { duration: 0.9, ease: [0.6, 0, 0.35, 1] },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "ea-letter-eyebrow", children: [
                LETTER.sealing,
                " · ",
                tomorrowLabel()
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Envelope, { date: tomorrowLabel() })
            ]
          },
          `envelope-${index}`
        ) }) })
      ]
    }
  );
};
const COVER_ART = { sunrise: AuthorCoverSunrise, lamp: AuthorCoverLamp, path: AuthorCoverPath, days: AuthorCoverDays };
const TURN_SPRING = { stiffness: 160, damping: 20, mass: 0.7 };
const OPEN_SPRING = { stiffness: 90, damping: 17, mass: 0.9 };
const REST = { rotateY: -24, rotateX: 6 };
const FeaturedBook = () => {
  const { BOOK_CARD, BOOKS, MOTION, NAME } = useElias();
  const [index, setIndex] = reactExports.useState(0);
  const [open, setOpen] = reactExports.useState(false);
  const [cycled, setCycled] = reactExports.useState(false);
  const [hovered, setHovered] = reactExports.useState(false);
  const swapRef = reactExports.useRef(null);
  const shownRef = reactExports.useRef(null);
  const reduceMotion = useReduce();
  const started = useIntroStarted();
  const onScreen = useHeroOnScreen();
  const finePointer = useMediaQuery(MEDIA.finePointer);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const peek = useMotionValue(0);
  const openness = useMotionValue(0);
  const springX = useSpring(pointerX, TURN_SPRING);
  const springY = useSpring(pointerY, TURN_SPRING);
  const springPeek = useSpring(peek, TURN_SPRING);
  const springOpen = useSpring(openness, OPEN_SPRING);
  const rotateY = useTransform(
    [springX, springOpen],
    ([x, o]) => (REST.rotateY + x * MOTION.bookTilt) * (1 - o) + x * 3 * o
  );
  const rotateX = useTransform(
    [springY, springOpen],
    ([y, o]) => (REST.rotateX - y * MOTION.bookTilt * 0.5) * (1 - o) - y * 2 * o
  );
  const shiftX = useTransform(springOpen, (value) => `${value * 50}%`);
  const scale = useTransform(springOpen, (value) => 1 + value * 0.2);
  const shadowScale = useTransform(springOpen, (value) => 1 + value * 1.1);
  const coverRotate = useTransform(
    [springPeek, springOpen],
    ([p, o]) => -Math.max(p * MOTION.bookOpen, o * 178)
  );
  const turnActive = finePointer && !reduceMotion;
  const { delays } = MOTION;
  const book = BOOKS[index];
  const CoverArt = COVER_ART[book.art];
  const coverStyle = {
    rotateY,
    rotateX,
    x: shiftX,
    scale,
    "--ea-cover": book.colors.cover,
    "--ea-cover-type": book.colors.type,
    "--ea-spine": book.colors.spine
  };
  const closeBook = () => {
    setOpen(false);
    openness.set(0);
  };
  reactExports.useEffect(() => {
    if (!open) return;
    const handleKey = (event) => {
      if (event.key === "Escape") closeBook();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  });
  reactExports.useEffect(() => {
    return () => {
      if (swapRef.current) window.clearTimeout(swapRef.current);
    };
  }, []);
  const handleClick = () => {
    peek.set(0);
    if (!open) {
      setOpen(true);
      if (reduceMotion) springOpen.jump(1);
      openness.set(1);
      return;
    }
    closeBook();
    if (reduceMotion) springOpen.jump(0);
    swapRef.current = window.setTimeout(
      () => {
        setCycled(true);
        setIndex((current) => (current + 1) % BOOKS.length);
      },
      reduceMotion ? 0 : 650
    );
  };
  reactExports.useEffect(() => {
    if (!started || hovered || open || reduceMotion || !onScreen) return;
    const shown = shownRef.current?.index === index ? shownRef.current.ms : 0;
    const begun = performance.now() - shown;
    const timer = window.setTimeout(
      () => {
        setCycled(true);
        setIndex((current) => (current + 1) % BOOKS.length);
      },
      Math.max(0, MOTION.bookCycle * 1e3 - shown)
    );
    return () => {
      shownRef.current = { index, ms: performance.now() - begun };
      window.clearTimeout(timer);
    };
  }, [started, hovered, open, reduceMotion, onScreen, index]);
  reactExports.useEffect(() => {
    shownRef.current = null;
  }, [hovered, open]);
  const handlePointerEnter = () => {
    setHovered(true);
    if (turnActive && !open) peek.set(1);
  };
  const handlePointerMove = (event) => {
    if (!turnActive) return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width * 2 - 1);
    pointerY.set((event.clientY - rect.top) / rect.height * 2 - 1);
  };
  const handlePointerLeave = () => {
    setHovered(false);
    pointerX.set(0);
    pointerY.set(0);
    peek.set(0);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("figure", { className: "ea-book", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      m.button,
      {
        type: "button",
        "aria-expanded": open,
        "aria-label": `${open ? BOOK_CARD.close : BOOK_CARD.open} ${book.title}`,
        className: "ea-book-frame block w-full overflow-hidden",
        initial: { clipPath: "inset(0% 0% 100% 0%)" },
        animate: started ? { clipPath: "inset(0% 0% 0% 0%)" } : void 0,
        transition: reveal(reduceMotion, delays.book, 1.05),
        onPointerEnter: handlePointerEnter,
        onPointerMove: handlePointerMove,
        onPointerLeave: handlePointerLeave,
        onClick: handleClick,
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { "aria-hidden": true, className: "ea-book-stage", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(m.span, { className: "ea-book-shadow", style: { scaleX: shadowScale } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { initial: false, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            m.span,
            {
              className: "ea-book-slot",
              initial: { transform: "translateX(100%)" },
              animate: { transform: "translateX(0%)" },
              exit: { transform: "translateX(-100%)" },
              transition: reduceMotion ? { duration: 0 } : { duration: 0.9, ease: [0.65, 0, 0.35, 1] },
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                m.span,
                {
                  className: "ea-book-3d",
                  style: coverStyle,
                  initial: cycled ? false : { y: "18%", opacity: 0 },
                  animate: started ? { y: "0%", opacity: 1 } : void 0,
                  transition: reveal(reduceMotion, delays.book + 0.35, 1.1),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ea-book-back" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ea-book-edge" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ea-book-spine", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: book.title }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ea-book-page", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ea-book-page-text", children: book.text }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ea-book-folio", children: BOOK_CARD.folio })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ea-book-hinge", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(m.span, { className: "ea-book-cover", style: { rotateY: coverRotate }, children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ea-book-cover-front", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(CoverArt, { className: "ea-book-art" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ea-book-title font-ea-display", children: book.coverLines.map((line) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block", children: line }, line)) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ea-book-byline", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: `${NAME.first} ${NAME.last}`.trim() }) })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ea-book-cover-inside", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ea-book-page-chapter", children: book.chapter }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ea-book-inside-title font-ea-display", children: book.chapterTitle })
                      ] })
                    ] }) })
                  ]
                }
              )
            },
            index
          ) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "sr-only", "aria-live": "polite", children: open ? `${book.title}. ${book.chapter}: ${book.chapterTitle}. ${book.text}` : "" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("figcaption", { className: "ea-book-caption flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        m.span,
        {
          className: "ea-book-label text-ea-ink mr-auto text-[15px] font-medium whitespace-nowrap",
          initial: { opacity: 0, transform: "translateX(-12px)" },
          animate: started ? { opacity: 1, transform: "translateX(0px)" } : void 0,
          transition: reveal(reduceMotion, delays.book + 0.45, 0.8),
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            m.span,
            {
              className: "block",
              initial: { opacity: 0, transform: "translateY(6px)" },
              animate: { opacity: 1, transform: "translateY(0px)" },
              children: book.label
            },
            index
          )
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        m.span,
        {
          className: "ea-book-topics text-ea-muted text-[13px] whitespace-nowrap",
          initial: { opacity: 0 },
          animate: started ? { opacity: 1 } : void 0,
          transition: reveal(reduceMotion, delays.book + 0.6, 0.8),
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            m.span,
            {
              className: "block",
              initial: { opacity: 0, transform: "translateY(6px)" },
              animate: { opacity: 1, transform: "translateY(0px)" },
              children: book.topics.map((topic, position) => /* @__PURE__ */ jsxRuntimeExports.jsxs(reactExports.Fragment, { children: [
                position > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, className: "text-ea-accent", children: " / " }),
                topic
              ] }, topic))
            },
            index
          )
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        m.a,
        {
          href: BOOK_CARD.href,
          "aria-label": `Read about ${book.title}`,
          className: "ea-book-arrow relative shrink-0 rounded-full after:absolute after:-inset-2",
          initial: { transform: "scale(0) rotate(-90deg)" },
          animate: started ? { transform: "scale(1) rotate(0deg)" } : void 0,
          transition: reveal(reduceMotion, delays.book + 0.7, 0.7),
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ea-cta-mark ea-cta-diagonal", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpRight, { "aria-hidden": true, className: "ea-cta-arrow ea-cta-arrow-out", strokeWidth: 2 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpRight, { "aria-hidden": true, className: "ea-cta-arrow ea-cta-arrow-in", strokeWidth: 2 })
          ] })
        }
      )
    ] })
  ] });
};
const DEPTH_SPRING = { stiffness: 50, damping: 18, mass: 0.9 };
const SPOT_SPRING = { stiffness: 380, damping: 36, mass: 0.6 };
const HeroSection = () => {
  const { BOOKS, IMAGES, LETTER: letter, MOTION, NAME, REDUCED } = useElias();
  const [opened, setOpened] = reactExports.useState(false);
  const [spotReady, setSpotReady] = reactExports.useState(false);
  const [onScreen, setOnScreen] = reactExports.useState(true);
  const sectionRef = reactExports.useRef(null);
  const canvasRef = reactExports.useRef(null);
  const spotOpenRef = reactExports.useRef(false);
  const reduceMotion = useReduce();
  const finePointer = useMediaQuery(MEDIA.finePointer);
  const composition = useMediaQuery(MEDIA.composition);
  const mediaReduced = useMediaQuery(MEDIA.reducedMotion);
  const prefersReduced = REDUCED ?? mediaReduced;
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const depthX = useSpring(pointerX, DEPTH_SPRING);
  const depthY = useSpring(pointerY, DEPTH_SPRING);
  const firstX = useTransform(depthX, (value) => value * -MOTION.depth.first);
  const firstY = useTransform(depthY, (value) => value * -MOTION.depth.first * 0.4);
  const lastX = useTransform(depthX, (value) => value * -MOTION.depth.last);
  const lastY = useTransform(depthY, (value) => value * -MOTION.depth.last * 0.3);
  const portraitX = useTransform(depthX, (value) => value * MOTION.depth.portrait);
  const spotX = useMotionValue(0);
  const spotY = useMotionValue(0);
  const spotRadius = useMotionValue(0);
  const spotCentreX = useSpring(spotX, SPOT_SPRING);
  const spotCentreY = useSpring(spotY, SPOT_SPRING);
  const spotXVar = useMotionTemplate`${spotCentreX}px`;
  const spotYVar = useMotionTemplate`${spotCentreY}px`;
  const spotRadiusVar = useMotionTemplate`${spotRadius}px`;
  const { delays, spotlight } = MOTION;
  const depthActive = finePointer && !reduceMotion;
  const spotActive = depthActive && composition && spotReady;
  const started = opened || prefersReduced;
  const cursorActive = finePointer && !prefersReduced;
  const firstScale = NAME.first.length > 5 ? Math.min(1, 4.1 / NAME.first.length) : 1;
  const lastScale = NAME.last.length > 6 ? Math.min(1, 6 / NAME.last.length) : 1;
  const spotStyle = {
    "--ea-spot-x": spotXVar,
    "--ea-spot-y": spotYVar,
    "--ea-spot-r": spotRadiusVar,
    "--ea-first-scale": firstScale,
    "--ea-last-scale": lastScale
  };
  reactExports.useEffect(() => {
    if (!started) return;
    const timer = window.setTimeout(() => setSpotReady(true), spotlight.readyAfter * 1e3);
    return () => window.clearTimeout(timer);
  }, [started, spotlight.readyAfter]);
  reactExports.useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    let visible = true;
    const update = () => setOnScreen(visible && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(section);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);
  const handleSplashOpen = reactExports.useCallback(() => setOpened(true), []);
  const handlePointerMove = (event) => {
    if (!depthActive) return;
    pointerX.set(event.clientX / window.innerWidth * 2 - 1);
    pointerY.set(event.clientY / window.innerHeight * 2 - 1);
    if (!spotActive || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    if (!spotOpenRef.current) {
      spotOpenRef.current = true;
      if (spotRadius.get() < 1) {
        spotCentreX.jump(x);
        spotCentreY.jump(y);
      }
      animate(spotRadius, spotlight.radius, { duration: 0.6, ease: EASE });
    }
    spotX.set(x);
    spotY.set(y);
  };
  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
    spotOpenRef.current = false;
    animate(spotRadius, 0, { duration: 0.45, ease: EASE });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "section",
    {
      ref: sectionRef,
      id: "top",
      "aria-label": `${NAME.first} ${NAME.last}`,
      className: cn("ea-hero bg-ea-page text-ea-ink font-ea-sans relative", cursorActive && "ea-has-cursor"),
      onPointerMove: handlePointerMove,
      onPointerLeave: handlePointerLeave,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(AuthorInkFilters, {}),
        cursorActive && /* @__PURE__ */ jsxRuntimeExports.jsx(InkCursor, {}),
        !prefersReduced && /* @__PURE__ */ jsxRuntimeExports.jsx(InkSplash, { onOpen: handleSplashOpen }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(IntroContext.Provider, { value: started, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(HeroNavbar, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ea-wrap ea-stage", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(m.div, { ref: canvasRef, className: "ea-canvas", style: spotStyle, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: cn("ea-figure", !IMAGES.portrait && "ea-figure--no-portrait"), children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ea-layer ea-layer-name ea-layer-base", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "ea-name font-ea-display font-black uppercase", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sr-only", children: `${NAME.first} ${NAME.last}` }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(m.span, { className: "ea-name-first text-ea-accent", style: { x: firstX, y: firstY }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(MaskedWord, { text: NAME.first, delay: delays.first, from: "below" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(m.span, { className: "ea-name-last text-ea-ink", style: { x: lastX, y: lastY }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(MaskedWord, { text: NAME.last, delay: delays.last, from: "above", reverse: true }) })
              ] }) }),
              spotActive && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": true, className: "ea-layer ea-layer-name ea-layer-ink", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ea-name font-ea-display font-black uppercase", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(m.span, { className: "ea-name-first ea-ink-first", style: { x: firstX, y: firstY }, children: NAME.first }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(m.span, { className: "ea-name-last ea-ink-last", style: { x: lastX, y: lastY }, children: NAME.last })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ea-layer ea-layer-portrait ea-layer-base", children: IMAGES.portrait && /* @__PURE__ */ jsxRuntimeExports.jsx(
                m.img,
                {
                  src: IMAGES.portrait.src,
                  alt: IMAGES.portrait.alt,
                  width: IMAGES.portrait.width,
                  height: IMAGES.portrait.height,
                  fetchPriority: "high",
                  decoding: "async",
                  className: "ea-portrait origin-bottom",
                  style: { x: portraitX },
                  initial: { clipPath: "inset(100% 0% 0% 0%)", scale: 1.06 },
                  animate: started ? { clipPath: "inset(0% 0% 0% 0%)", scale: 1 } : void 0,
                  transition: reveal(reduceMotion, delays.portrait, 1.3)
                }
              ) }),
              spotActive && IMAGES.portrait && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": true, className: "ea-layer ea-layer-portrait ea-layer-ink", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                m.img,
                {
                  src: IMAGES.portrait.src,
                  alt: "",
                  width: IMAGES.portrait.width,
                  height: IMAGES.portrait.height,
                  decoding: "async",
                  className: "ea-portrait ea-ink-portrait",
                  style: { x: portraitX }
                }
              ) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(AuthorIntro, {}),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(OnScreenContext.Provider, { value: onScreen, children: [
              letter.messages.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(TomorrowLetter, {}),
              BOOKS.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(FeaturedBook, {})
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SocialLinks, {})
          ] }) })
        ] })
      ]
    }
  );
};
const FILL = { width: "100%" };
const BLOCK_CSS = `/* Theme tokens of the block (its @theme), scoped to the component */
[data-slot='elias'],
.ea-hero {
  --color-ea-page: #f6f4f0;
  --color-ea-accent: #ff4829;
  --color-ea-ink: #171412;
  --color-ea-muted: #77716e;
  --color-ea-paper: #efe9df;

  --font-ea-display: 'Inter', ui-sans-serif, system-ui, sans-serif;
  --font-ea-sans: 'Figtree', ui-sans-serif, system-ui, sans-serif;
  --font-ea-mono: 'IBM Plex Mono', ui-monospace, 'Courier New', monospace;
}

/* The utilities the block's @theme generated (bg-ea-page, text-ea-ink, font-ea-display, ...), defined here because the host's Tailwind does not know these tokens */
@layer utilities {
  .bg-ea-page {
    background-color: var(--color-ea-page);
  }
  .bg-ea-ink {
    background-color: var(--color-ea-ink);
  }
  .bg-ea-accent {
    background-color: var(--color-ea-accent);
  }
  .text-ea-page {
    color: var(--color-ea-page);
  }
  .text-ea-page\\/70 {
    color: color-mix(in oklab, var(--color-ea-page) 70%, transparent);
  }
  .text-ea-ink {
    color: var(--color-ea-ink);
  }
  .text-ea-accent {
    color: var(--color-ea-accent);
  }
  .text-ea-muted {
    color: var(--color-ea-muted);
  }
  .border-ea-accent {
    border-color: var(--color-ea-accent);
  }
  .ring-ea-page {
    --tw-ring-color: var(--color-ea-page);
  }
  .font-ea-display {
    font-family: var(--font-ea-display);
  }
  .font-ea-sans {
    font-family: var(--font-ea-sans);
  }
  .font-ea-mono {
    font-family: var(--font-ea-mono);
  }
}

/**
 * The navbar and the composition share one centred container with a 16, 24 then 40px gutter; the hero is the
 * size container they measure it from. On the wide composition the container fills the screen's width up to
 * 1440px (--ea-w) and the design scales with it; past that nothing grows and the extra space goes to the sides.
 */
.ea-hero {
  --ea-gutter: 16px;
  --ea-nav-h: 84px;
  --ea-w: min(100cqw - 2 * var(--ea-gutter), 1440px);
  container-type: inline-size;
  min-height: 100svh;
  overflow: clip;
}

@media (min-width: 640px) {
  .ea-hero {
    --ea-gutter: 24px;
  }
}

@media (min-width: 1024px) {
  .ea-hero {
    --ea-gutter: 40px;
  }
}

.ea-wrap {
  width: var(--ea-w);
  margin-inline: auto;
}

/**
 * Navbar below 1024px: the logo centred on the first row with the contact button at its right end, and the four
 * links spread across the second row with equal space between them (the two link lists dissolve into the grid,
 * which spaces its four columns evenly). From 1024px it becomes a single row.
 */
.ea-nav {
  container-type: inline-size;
  display: grid;
  grid-template-columns: repeat(4, auto);
  justify-content: space-between;
  align-items: center;
  row-gap: 6px;
  padding-block: 14px 6px;
}

.ea-nav-logo {
  grid-row: 1;
  grid-column: 1 / -1;
  justify-self: center;
}

.ea-nav-cta {
  grid-row: 1;
  grid-column: 1 / -1;
  justify-self: end;
}

.ea-nav-left,
.ea-nav-right {
  display: contents;
  white-space: nowrap;
}

.ea-nav-left > li,
.ea-nav-right > li {
  grid-row: 2;
}

/**
 * Below 1024px (phones and tablets) the contact button is its arrow disc alone; its label stays for screen
 * readers. On a desktop it shows the label beside the disc.
 */
@media (max-width: 1023px) {
  .ea-nav-cta .ea-cta {
    gap: 0;
    padding: 4px;
  }

  .ea-nav-cta .ea-cta-label {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
}

/* The note at the navbar's left edge: shown from 1024px, where it balances the contact button */
.ea-nav-status {
  display: none;
}

/* Rolling labels: the visible copy slides up and out as its twin slides up into place */
.ea-roll {
  position: relative;
  display: inline-block;
  overflow: hidden;
  line-height: 1.25;
}

.ea-roll > span {
  display: block;
  transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}

.ea-roll > span + span {
  position: absolute;
  inset: 0;
  transform: translateY(100%);
}

@media (hover: hover) {
  .ea-nav-link:hover .ea-roll > span:first-child {
    transform: translateY(-100%);
  }

  .ea-nav-link:hover .ea-roll > span + span {
    transform: translateY(0);
  }
}

/* Menu type: medium capitals with open tracking; the current page is marked with a small orange dot */
.ea-nav-link {
  font-size: clamp(12px, 3.4vw, 13px);
  letter-spacing: 0.06em;
}

.ea-nav-link[aria-current='page']::before {
  content: '';
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
}

.ea-nav-logo {
  font-size: 28px;
}

/**
 * From 640px the navbar is one row: the wordmark in the exact centre and the four links mirroring each other
 * around it with one equal gap (--ea-nav-gap); the contact button ends on the right edge. Type and spacing
 * follow the screen only within set limits, tighter on a tablet so everything fits on the row.
 */
@media (min-width: 640px) {
  .ea-nav {
    --ea-nav-u: calc(100cqw / 1280);
    --ea-nav-gap: clamp(16px, 2.6vw, 28px);
    grid-template-columns: 1fr auto 1fr;
    grid-template-areas: 'left logo right';
    justify-content: normal;
    height: var(--ea-nav-h);
    padding-block: 0;
  }

  .ea-nav-logo {
    grid-area: logo;
  }

  .ea-nav-left,
  .ea-nav-right {
    display: flex;
  }

  .ea-nav-left {
    grid-area: left;
    justify-self: end;
    gap: var(--ea-nav-gap);
    margin-right: var(--ea-nav-gap);
  }

  .ea-nav-right {
    grid-area: right;
    justify-self: start;
    gap: var(--ea-nav-gap);
    margin-left: var(--ea-nav-gap);
  }

  .ea-nav-cta {
    grid-area: right;
  }

  .ea-nav-link {
    font-size: clamp(13px, 14 * var(--ea-nav-u), 15px);
  }

  .ea-nav-logo {
    font-size: clamp(26px, 29 * var(--ea-nav-u), 32px);
  }
}

@media (min-width: 1024px) {
  .ea-nav {
    --ea-nav-gap: clamp(36px, 64 * var(--ea-nav-u), 80px);
  }
}

/* The navbar's status note needs the room a wider screen gives, so it appears from 1280px */
@media (min-width: 1280px) {
  .ea-nav-status {
    grid-area: left;
    justify-self: start;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    color: var(--color-ea-muted);
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    white-space: nowrap;
  }

  /* A live dot: a soft ring breathes out from it, slowly, so it reads as present without pulling focus */
  .ea-nav-status-dot {
    position: relative;
    width: 7px;
    height: 7px;
    margin-right: 2px;
    border-radius: 50%;
    background: var(--color-ea-accent);
  }

  .ea-nav-status-dot::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 50%;
    background: var(--color-ea-accent);
    animation: ea-breathe 2.4s cubic-bezier(0.16, 1, 0.3, 1) infinite;
  }
}

/**
 * The ink button (CONTACT and the letter's actions): an outlined pill with an orange arrow disc at its end. On
 * hover or keyboard focus a circle of ink grows out of the disc until it fills the pill, the label turns to
 * the page colour, and the arrow leaves its disc as a fresh one arrives from the other side.
 */
.ea-cta {
  --ea-cta-mark: 34px;
  position: relative;
  isolation: isolate;
  display: inline-flex;
  align-items: center;
  gap: 14px;
  height: 44px;
  padding-inline: 20px 5px;
  overflow: hidden;
  border: 1px solid rgb(23 20 18 / 0.4);
  border-radius: 999px;
  color: var(--color-ea-ink);
  font-size: 12.5px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  white-space: nowrap;
  transition:
    color 0.4s cubic-bezier(0.16, 1, 0.3, 1),
    border-color 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

/* The ink starts as a dot at the disc's centre; scaled up 14 times it covers any of these pills */
.ea-cta::before {
  content: '';
  position: absolute;
  z-index: -1;
  top: 50%;
  right: calc(5px + var(--ea-cta-mark) / 2);
  width: var(--ea-cta-mark);
  height: var(--ea-cta-mark);
  margin: calc(var(--ea-cta-mark) / -2) calc(var(--ea-cta-mark) / -2) 0 0;
  border-radius: 50%;
  background: var(--color-ea-ink);
  transform: scale(0);
  transition: transform 0.65s cubic-bezier(0.16, 1, 0.3, 1);
}

.ea-cta-mark {
  position: relative;
  display: grid;
  place-items: center;
  width: var(--ea-cta-mark);
  height: var(--ea-cta-mark);
  overflow: hidden;
  border-radius: 50%;
  background: var(--color-ea-accent);
  color: var(--color-ea-page);
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.ea-cta-arrow {
  position: absolute;
  width: 44%;
  height: 44%;
  transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}

.ea-cta-arrow-in {
  transform: translateX(-160%);
}

.ea-cta-diagonal .ea-cta-arrow-in {
  transform: translate(-160%, 160%);
}

.ea-cta:disabled {
  opacity: 0.4;
}

@media (hover: hover) {
  .ea-cta:not(:disabled):hover {
    border-color: var(--color-ea-ink);
    color: var(--color-ea-page);
  }

  .ea-cta:not(:disabled):hover::before {
    transform: scale(14);
  }

  .ea-cta:not(:disabled):hover .ea-cta-mark {
    transform: scale(1.06);
  }

  .ea-cta:not(:disabled):hover .ea-cta-arrow-out {
    transform: translateX(160%);
  }

  .ea-cta-diagonal:not(:disabled):hover .ea-cta-arrow-out {
    transform: translate(160%, -160%);
  }

  .ea-cta:not(:disabled):hover .ea-cta-arrow-in {
    transform: translate(0, 0);
  }
}

.ea-cta:focus-visible {
  border-color: var(--color-ea-ink);
  color: var(--color-ea-page);
  outline: 2px solid var(--color-ea-accent);
  outline-offset: 3px;
}

.ea-cta:focus-visible::before {
  transform: scale(14);
}

/**
 * Phones and tablets: the name and portrait form one framed figure, the portrait standing on a sheet of paper;
 * the introduction, the writing pad, the book and the social links follow it
 */
.ea-stage {
  padding-block: 12px 40px;
}

.ea-canvas {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-areas:
    'figure'
    'intro'
    'pad'
    'book'
    'socials';
  row-gap: 40px;
}

.ea-figure {
  grid-area: figure;
  position: relative;
  container-type: inline-size;
}

/* The name and portrait layers only matter on the wide composition; on smaller screens they leave no box */
.ea-layer {
  display: contents;
}

/* The ink spotlight's twins: the name as outlined type, the portrait through the ink duotone filter */
.ea-ink-first,
.ea-ink-last {
  color: var(--color-ea-accent);
  filter: url(#ea-ink-outline);
}

.ea-ink-last {
  color: var(--color-ea-ink);
}

.ea-ink-portrait {
  filter: url(#ea-ink-duotone);
}

.ea-name {
  position: relative;
  display: flex;
  flex-direction: column;
  line-height: 0.8;
}

/* Set on each line, not the heading, so the em resolves against the giant size rather than 16px */
.ea-name-first,
.ea-name-last {
  letter-spacing: 0.02em;
}

/**
 * Each letter of the name is revealed inside a mask that hugs the capitals (overshoot included) rather than the
 * line box, so a letter in motion only ever shows within its own line and never crosses the other one
 */
.ea-name {
  --ea-mask-top: 0.015em;
  --ea-mask-bottom: 0.015em;
}

.ea-letter-mask {
  clip-path: inset(var(--ea-mask-top) -0.25em var(--ea-mask-bottom) -0.25em);
}

/**
 * Inter's capitals start 0.039em inside their box and MONROE's box ends 0.05em past its last stroke (its
 * trailing letter-spacing included), so the margins put the ink itself on the container edges
 */

.ea-name-first {
  font-size: calc(27.4cqw * var(--ea-first-scale, 1));
  margin-left: -0.039em;
}

.ea-name-last {
  align-self: flex-end;
  font-size: calc(22.3cqw * var(--ea-last-scale, 1));
  margin-right: -0.05em;
}

/* The paper the portrait stands on, where the composition's desk sits on a wide screen */
.ea-figure::after {
  content: '';
  display: block;
  width: 64cqw;
  height: 60cqw;
  margin: 3cqw 0 0 auto;
  border-radius: 10px 10px 0 0;
  background: var(--color-ea-paper);
}

.ea-figure.ea-figure--no-portrait::after {
  display: none;
}

.ea-portrait {
  position: absolute;
  z-index: 1;
  top: 9cqw;
  left: -3cqw;
  height: calc(100% - 9cqw);
  width: auto;
  max-width: none;
}

.ea-intro {
  grid-area: intro;
}

.ea-intro-roles {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75em;
  font-size: 11px;
  letter-spacing: 0.2em;
  margin-bottom: 14px;
}

.ea-intro-headline {
  font-size: 24px;
  line-height: 1.14;
  letter-spacing: -0.01em;
  margin-bottom: 22px;
}

.ea-intro-rule {
  width: 52px;
  height: 2px;
  margin-bottom: 22px;
}

.ea-intro-description {
  max-width: 260px;
  font-size: 15px;
  line-height: 1.55;
}

.ea-book {
  grid-area: book;
}

.ea-book-frame {
  position: relative;
  aspect-ratio: 324 / 207;
  border-radius: 10px;
  background: var(--color-ea-paper);
  container-type: size;
}

.ea-book-caption {
  margin-top: 12px;
}

.ea-socials {
  grid-area: socials;
}

@media (min-width: 640px) {
  .ea-canvas {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    grid-template-areas:
      'figure figure'
      'intro book'
      'pad pad'
      'socials socials';
    column-gap: 32px;
  }

  .ea-figure::after {
    height: 48cqw;
  }
}

/**
 * The letter to tomorrow. The area holds one view at a time: the letter sheet, the sealed envelope, the sent note,
 * the waiting envelope, or the opened letter. The sheet is the paper, tipped slightly as if just set down.
 */
.ea-pad {
  grid-area: pad;
  position: relative;
}

.ea-pad-inner {
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 380px;
}

.ea-letter-sheet,
.ea-letter-envelope-view {
  position: relative;
  display: flex;
  flex: 1;
  flex-direction: column;
}

.ea-letter-sheet {
  padding: 24px 22px 18px;
  border-radius: 4px;
  background: #fbf9f5;
  box-shadow: 0 18px 40px -18px rgb(23 20 18 / 0.45);
}

.ea-letter-eyebrow {
  padding-right: 64px;
  color: var(--color-ea-muted);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.24em;
  text-transform: uppercase;
}

.ea-letter-stamp {
  position: absolute;
  top: 14px;
  right: 14px;
  display: grid;
  place-items: center;
  width: 76px;
  height: 76px;
  padding: 0 0 0 0.16em;
  border: 2px solid var(--color-ea-accent);
  border-radius: 50%;
  color: var(--color-ea-accent);
  font-size: 10.5px;
  font-weight: 700;
  line-height: 1.3;
  text-align: center;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  transform: rotate(12deg);
  transition:
    transform 0.45s cubic-bezier(0.16, 1, 0.3, 1),
    background-color 0.3s,
    color 0.3s,
    opacity 0.4s;
}

/* Dim while the letter is being typed, full once it is finished, and pressed flat in orange as it seals */
.ea-letter-stamp {
  opacity: 0.35;
}

.ea-letter-stamp.is-ready {
  opacity: 1;
}

.ea-letter-stamp.is-pressed {
  background: var(--color-ea-accent);
  color: var(--color-ea-page);
  transform: rotate(0deg) scale(0.86);
}

.ea-letter-greeting {
  display: block;
  margin-top: 20px;
  color: var(--color-ea-ink);
  font-family: var(--font-ea-mono);
  font-size: 17px;
}

.ea-letter-field {
  flex: 1;
  width: 100%;
  min-height: 84px;
  margin-top: 4px;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--color-ea-ink);
  caret-color: var(--color-ea-accent);
  font-family: var(--font-ea-mono);
  font-size: 17px;
  line-height: 1.65;
  resize: none;
  outline: none;
}

.ea-letter-read {
  white-space: pre-wrap;
}

/* The typewriter's caret: an orange block that blinks after the last typed character */
.ea-letter-caret {
  display: inline-block;
  width: 0.55em;
  height: 1.1em;
  margin-left: 2px;
  background: var(--color-ea-accent);
  vertical-align: -0.2em;
  animation: ea-caret 1s steps(2, jump-none) infinite;
}

@keyframes ea-caret {
  50% {
    opacity: 0;
  }
}

.ea-letter-meta {
  margin-top: auto;
  color: var(--color-ea-muted);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

.ea-letter-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 16px;
  margin-top: auto;
}

.ea-letter-row .ea-letter-meta {
  margin-top: 0;
}

/* The sealing view: its label above the envelope, both centred in the letter's space at every width */
.ea-letter-envelope-view {
  align-items: center;
  justify-content: center;
  gap: 18px;
  text-align: center;
}

/* The label here has no stamp to clear, so it drops the sheet's right inset and stays truly centred */
.ea-letter-envelope-view .ea-letter-eyebrow {
  padding-right: 0;
}

/**
 * The envelope from the back: paper body, two side folds and a bottom fold meeting under a top flap that is
 * hinged at the top edge. Sized in its own width (cqw) so the seal and postmark keep their proportions.
 */
.ea-envelope {
  position: relative;
  display: block;
  width: min(100%, 320px);
  aspect-ratio: 1.62;
  border-radius: 6px;
  background: #e6dccb;
  box-shadow:
    0 22px 40px -22px rgb(23 20 18 / 0.55),
    0 2px 6px -2px rgb(23 20 18 / 0.18);
  container-type: inline-size;
  perspective: 900px;
}

.ea-envelope > span {
  position: absolute;
}

/* The letter being packed: a folded sheet with a few typed lines, slid down behind the folds */
.ea-envelope-letter {
  inset: 6% 7% auto;
  height: 86%;
  border-radius: 3px;
  background:
    repeating-linear-gradient(to bottom, transparent 0 9cqw, rgb(23 20 18 / 0.22) 9cqw 9.6cqw) 12% 22% / 62% 40%
      no-repeat,
    #fbf9f5;
  box-shadow: 0 2px 6px rgb(23 20 18 / 0.15);
}

.ea-envelope-side {
  inset: 0;
  border-radius: 6px;
  background: #ece3d4;
}

.ea-envelope-left {
  clip-path: polygon(0 0, 52% 56%, 0 100%);
}

.ea-envelope-right {
  clip-path: polygon(100% 0, 48% 56%, 100% 100%);
}

.ea-envelope-bottom {
  inset: 0;
  border-radius: 6px;
  background: #f4eee4;
  clip-path: polygon(0 100%, 50% 47%, 100% 100%);
}

/* The flap's soft shadow comes from a filter on its wrapper, since a clip-path would cut a box-shadow off */
.ea-envelope-flap {
  inset: 0 0 auto;
  height: 60%;
  filter: drop-shadow(0 3px 3px rgb(23 20 18 / 0.18));
  transform-origin: top center;
}

.ea-envelope-flap-shape {
  position: absolute;
  inset: 0;
  border-radius: 6px 6px 0 0;
  background: linear-gradient(to bottom, #ddd0bb, #e3d7c4);
  clip-path: polygon(0 0, 100% 0, 50% 100%);
}

/* The wax seal, pressed where the flap's tip meets the folds: a slightly domed disc with a raised rim */
.ea-wax-seal {
  top: 60%;
  left: 50%;
  display: grid;
  place-items: center;
  width: 17cqw;
  aspect-ratio: 1;
  margin: -8.5cqw 0 0 -8.5cqw;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 30%, #ff7457, var(--color-ea-accent) 55%, #c9361c);
  box-shadow:
    0 3px 6px rgb(23 20 18 / 0.3),
    inset 0 0 0 0.9cqw rgb(255 255 255 / 0.16);
  color: rgb(246 244 240 / 0.9);
  font-size: 7.5cqw;
  font-weight: 900;
  line-height: 1;
}

/* A round postmark on the bottom fold, with cancellation bars running off to its left */
.ea-postmark {
  right: 7%;
  bottom: 9%;
  display: grid;
  place-items: center;
  align-content: center;
  width: 23cqw;
  aspect-ratio: 1;
  border: 0.5cqw solid var(--color-ea-accent);
  border-radius: 50%;
  color: var(--color-ea-accent);
  font-size: 2.6cqw;
  font-weight: 700;
  line-height: 1.35;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  opacity: 0.88;
}

.ea-postmark::before {
  content: '';
  position: absolute;
  inset: 7%;
  border: 0.25cqw solid currentColor;
  border-radius: 50%;
}

.ea-postmark::after {
  content: '';
  position: absolute;
  top: 30%;
  right: 100%;
  width: 26cqw;
  height: 40%;
  background: repeating-linear-gradient(to bottom, currentColor 0 0.4cqw, transparent 0.4cqw 2.2cqw);
  opacity: 0.7;
}

.ea-postmark-date {
  font-family: var(--font-ea-mono);
  font-weight: 400;
  letter-spacing: 0.04em;
}

/**
 * Landscape screens from 1024px: the design's composition, measured on a 1280px grid in units of --ea-u, so
 * it scales with the container (1.0625px at 1440, never more). The canvas fills the hero below the navbar.
 */
@media (min-width: 1024px) and (min-aspect-ratio: 5/4) {
  .ea-hero {
    display: grid;
    grid-template-rows: auto 1fr;
  }

  /**
   * Never shorter than the name, the introduction and the social links need at their smallest scale, so nothing
   * can collide; only a very short window scrolls
   */
  .ea-stage {
    position: relative;
    min-height: calc(var(--ea-w) * 621 / 1600 + 40px);
    padding: 0;
  }

  /**
   * --ea-slack is the height beyond the composition's minimum. A small share opens above the name and the rest
   * lengthens the portrait and the writing pad, which both run to the bottom edge. The portrait stops at
   * 738 units (784px at 1440, never under 640px); past that the name moves down so the head stays over ELIAS.
   */
  /**
   * --ea-u follows the width, but on a wide, short window it follows the height instead (the name, introduction
   * and social links need 621 units plus 40px), so the design still fits one screen while staying anchored to
   * both edges; it never drops below 80% of the width's unit
   */
  .ea-canvas {
    --ea-u: max(min(100cqw / 1280, (100cqh - 40px) / 621), 100cqw / 1600);
    --ea-slack: max(0px, 100cqh - 685 * var(--ea-u));
    --ea-head: calc(55 * var(--ea-u));
    --ea-portrait-max: max(738 * var(--ea-u), 640px);

    /* The portrait keeps its place against MONROE (which is set from the right edge), never nearer than 221px */
    --ea-portrait-left: max(100cqw - 1070 * var(--ea-u), 221px);
    --ea-top: max(10 * var(--ea-u) + var(--ea-slack) * 0.15, 100cqh - var(--ea-portrait-max) - var(--ea-head));
    --ea-portrait-h: min(100cqh - var(--ea-top) - var(--ea-head), var(--ea-portrait-max));
    /* The name's two lines: ELIAS's cap top, then MONROE's, then MONROE's baseline */
    --ea-last-top: calc(var(--ea-top) + 242 * var(--ea-u));
    --ea-last-base: calc(var(--ea-top) + 406 * var(--ea-u));
    position: absolute;
    inset: 0;
    display: block;
    container-type: size;
  }

  .ea-figure {
    display: contents;
  }

  /**
   * Each layer covers the composition exactly, so the twins inside it land on the same pixels as the originals.
   * The originals are masked to everything outside the spotlight and the twins to the inside. The twins reach
   * 1px past the originals' soft edge, so no seam of page shows between them; at a radius of 0 the originals
   * show whole and the twins not at all.
   */
  .ea-layer {
    position: absolute;
    inset: 0;
    display: block;
    pointer-events: none;
  }

  .ea-layer-name {
    z-index: 0;
  }

  .ea-layer-portrait {
    z-index: 2;
  }

  .ea-layer-base {
    --ea-spot: radial-gradient(
      circle var(--ea-spot-r, 0px) at var(--ea-spot-x, 0px) var(--ea-spot-y, 0px),
      transparent calc(var(--ea-spot-r, 0px) - 1px),
      #000 calc(var(--ea-spot-r, 0px) + 1px)
    );
    mask-image: var(--ea-spot);
    -webkit-mask-image: var(--ea-spot);
  }

  .ea-layer-ink {
    --ea-spot: radial-gradient(
      circle var(--ea-spot-r, 0px) at var(--ea-spot-x, 0px) var(--ea-spot-y, 0px),
      #000 calc(var(--ea-spot-r, 0px) + 1px),
      transparent calc(var(--ea-spot-r, 0px) + 2px)
    );
    mask-image: var(--ea-spot);
    -webkit-mask-image: var(--ea-spot);
  }

  /* At a line height of 1 the capitals sit 0.124em below the box top and end 0.124em above its bottom */
  .ea-name {
    --ea-mask-top: 0.115em;
    --ea-mask-bottom: 0.115em;
    position: static;
    display: block;
    line-height: 1;
  }

  /**
   * Placed by their cap tops (0.136em is the gap Inter leaves above a capital at a line height of 1): ELIAS
   * 220px tall and 881px wide, MONROE 164px tall and 1008px wide, with the ink on the container edges
   */
  .ea-name-first,
  .ea-name-last {
    position: absolute;
    white-space: nowrap;
  }

  .ea-name-first {
    top: calc(var(--ea-top) - 0.136em);
    left: -0.039em;
    margin: 0;
    font-size: calc(302 * var(--ea-u) * var(--ea-first-scale, 1));
  }

  .ea-name-last {
    top: calc(var(--ea-last-top) - 0.136em);
    right: -0.05em;
    margin: 0;
    font-size: calc(225 * var(--ea-u) * var(--ea-last-scale, 1));
  }

  .ea-figure::after {
    display: none;
  }

  /* Fills the space under MONROE, sharing the book's right edge; the letter inside runs off the bottom edge */
  .ea-pad {
    position: absolute;
    z-index: 1;
    top: calc(var(--ea-last-base) + 16 * var(--ea-u));
    left: calc(620 * var(--ea-u));
    width: calc(100% - 620 * var(--ea-u));
    height: calc(100% - var(--ea-last-base) - 16 * var(--ea-u));
  }

  /**
   * The letter starts clear of the portrait's coat, which reaches the full width of the cut-out (1072 of its
   * 1336px height) and drifts up to 14px with the cursor; the inset is measured from the portrait's real size
   */
  .ea-pad-inner {
    min-height: 0;
    padding: calc(14 * var(--ea-u)) calc(18 * var(--ea-u)) 0
      max(
        120 * var(--ea-u),
        var(--ea-portrait-left) + var(--ea-portrait-h) * 1072 / 1336 - 620 * var(--ea-u) + 14px + 24 * var(--ea-u)
      );
  }

  .ea-letter-sheet {
    padding: calc(24 * var(--ea-u)) calc(26 * var(--ea-u)) calc(18 * var(--ea-u));
    border-radius: 4px 4px 0 0;
  }

  .ea-letter-eyebrow,
  .ea-letter-meta {
    font-size: max(10px, 11 * var(--ea-u));
  }

  .ea-letter-stamp {
    top: calc(16 * var(--ea-u));
    right: calc(18 * var(--ea-u));
    width: max(64px, 78 * var(--ea-u));
    height: max(64px, 78 * var(--ea-u));
    font-size: max(9px, 10.5 * var(--ea-u));
  }

  .ea-letter-greeting {
    margin-top: calc(22 * var(--ea-u));
    font-size: max(14px, 18 * var(--ea-u));
  }

  .ea-letter-field {
    min-height: 0;
    font-size: max(14px, 18 * var(--ea-u));
  }

  .ea-envelope {
    width: min(100%, 330 * var(--ea-u));
  }

  /**
   * Stands on the bottom edge with the top of its head 55px under the top of ELIAS. Its left edge stays put as
   * it grows, never nearer than 221px, so the coat clears the social links and leaves MONROE's M readable
   */
  .ea-portrait {
    z-index: 2;
    top: calc(100% - var(--ea-portrait-h));
    left: var(--ea-portrait-left);
    height: var(--ea-portrait-h);
  }

  .ea-intro {
    position: absolute;
    z-index: 3;
    top: calc(var(--ea-last-top) + 44 * var(--ea-u));
    left: 0;
    width: calc(250 * var(--ea-u));
  }

  /* Spacing grows down the stack: label to heading, then heading to rule and rule to description */
  .ea-intro-roles {
    gap: 0.4em 0.55em;
    font-size: max(10px, 11 * var(--ea-u));
    letter-spacing: 0.15em;
    margin-bottom: calc(18 * var(--ea-u));
  }

  .ea-intro-headline {
    font-size: max(19px, 26 * var(--ea-u));
    line-height: 1.12;
    margin-bottom: calc(26 * var(--ea-u));
  }

  .ea-intro-rule {
    width: calc(52 * var(--ea-u));
    margin-bottom: calc(26 * var(--ea-u));
  }

  .ea-intro-description {
    max-width: calc(240 * var(--ea-u));
    font-size: max(14px, 15.5 * var(--ea-u));
    line-height: 1.6;
    text-wrap: pretty;
  }

  /* Its image spans ELIAS's upper 200px and its caption ends just above MONROE */
  .ea-book {
    position: absolute;
    z-index: 1;
    top: var(--ea-top);
    right: 0;
    width: calc(344 * var(--ea-u));
  }

  .ea-book-frame {
    border-radius: calc(12 * var(--ea-u));
  }

  .ea-book-frame {
    height: calc(200 * var(--ea-u));
    aspect-ratio: auto;
  }

  .ea-book-caption {
    gap: calc(10 * var(--ea-u));
    margin-top: calc(8 * var(--ea-u));
  }

  .ea-book-label {
    font-size: max(12px, 14 * var(--ea-u));
  }

  .ea-book-topics {
    font-size: max(11px, 12.5 * var(--ea-u));
  }

  .ea-socials {
    position: absolute;
    z-index: 3;
    font-size: max(13px, 13 * var(--ea-u));

    /* Near the bottom edge, or just under the introduction when the screen is too short for that */
    top: max(var(--ea-last-top) + 44 * var(--ea-u) + max(305 * var(--ea-u), 280px), 100% - 78 * var(--ea-u) - 40px);
    left: 0;
  }
}

/**
 * Hover feedback, only where the device can hover: a hairline drawn in from the left and wiped out to the
 * right, the contact button filling with ink from below, and the book's arrow swapping for a fresh one
 */
.ea-link {
  position: relative;
}

/**
 * The book's arrow is the CONTACT disc at a smaller size, shrinking with the composition on a smaller desktop
 * so the caption always clears the top of MONROE (--ea-u exists only there; elsewhere it stays 28px)
 */
.ea-book-arrow .ea-cta-mark {
  --ea-cta-mark: clamp(22px, 28 * var(--ea-u, 1px), 28px);
}

@media (hover: hover) {
  .ea-link::after {
    content: '';
    position: absolute;
    inset-inline: 0;
    bottom: calc(50% - 0.95em);
    height: 1px;
    background: currentColor;
    transform: scaleX(0);
    transform-origin: right;
    transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .ea-link:hover::after {
    transform: scaleX(1);
    transform-origin: left;
  }

  .ea-book:hover .ea-book-arrow .ea-cta-arrow-out {
    transform: translate(160%, -160%);
  }

  .ea-book:hover .ea-book-arrow .ea-cta-arrow-in {
    transform: translate(0, 0);
  }
}

/* The splash's name fills most of the width but never grows past its 1440 size, and keeps clear of the edges */
.ea-splash-name {
  width: min(88vw, 130svh);
  max-height: 70%;
  height: auto;
  overflow: visible;
}

/* With reduced motion the splash never shows, even for the moment before the script decides to skip it */
@media (prefers-reduced-motion: reduce) {
  .ea-splash {
    display: none;
  }
}

/* The custom cursor stands in for the system one everywhere in the hero, links and the splash included */
.ea-has-cursor,
.ea-has-cursor * {
  cursor: none;
}

/**
 * The code-built hardcover, sized from its frame (cqh) so it keeps its proportion at every width. It is a box:
 * back, page edges, orange spine, the first page, and a cover hinged on its left edge so it can swing open.
 */
/**
 * Holds one book while it slides in or out, so the book's own turning and opening stay independent of the swap.
 * Each fills the card, so the leaving and arriving books share the same place as they pass.
 */
.ea-book-slot {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  transform-style: preserve-3d;
}

/* Left-aligned like a printed page, rather than centred like the button the book sits in */
.ea-book-stage {
  position: absolute;
  inset: 0;
  text-align: left;
  display: grid;
  place-items: center;
  perspective: 900px;
}

.ea-book-shadow {
  position: absolute;
  bottom: 9cqh;
  width: 46cqh;
  height: 7cqh;
  border-radius: 50%;
  background: radial-gradient(closest-side, rgb(23 20 18 / 0.35), transparent);
  filter: blur(4px);
}

.ea-book-3d {
  --ea-book-depth: 9cqh;
  position: relative;
  display: block;
  height: 74cqh;
  aspect-ratio: 0.72;
  transform-style: preserve-3d;
}

.ea-book-3d > span {
  position: absolute;
}

.ea-book-back {
  display: block;
  inset: 0;
  border-radius: 2px 5px 5px 2px;
  background: color-mix(in srgb, var(--ea-cover, #171412) 78%, black);
  transform: translateZ(calc(var(--ea-book-depth) / -2));
}

/* The page block's fore-edge, finely ruled like stacked leaves */
.ea-book-edge {
  display: block;
  top: 2%;
  right: 0;
  width: var(--ea-book-depth);
  height: 96%;
  background: repeating-linear-gradient(to right, #f3eee6 0 1.5px, #ddd5c8 1.5px 2.5px);
  transform: translateX(50%) rotateY(90deg);
}

.ea-book-spine {
  top: 0;
  left: 0;
  width: var(--ea-book-depth);
  height: 100%;
  display: grid;
  place-items: center;
  overflow: hidden;
  background: var(--ea-spine, var(--color-ea-accent));
  transform: translateX(-50%) rotateY(-90deg);
}

.ea-book-spine > span {
  color: var(--ea-cover-type, var(--color-ea-ink));
  font-size: 3.4cqh;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  white-space: nowrap;
  transform: rotate(90deg);
}

.ea-book-page {
  inset: 2% 3% 2% 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 2.5cqh;
  padding: 0 10% 0 14%;
  background: linear-gradient(to right, rgb(23 20 18 / 0.12), transparent 14%), #fbf9f5;
  transform: translateZ(calc(var(--ea-book-depth) / 2 - 2px));
}

.ea-book-page-chapter {
  color: var(--color-ea-accent);
  font-size: 3cqh;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.ea-book-page-text {
  color: #2a2522;
  font-size: 3.8cqh;
  line-height: 1.5;
}

.ea-book-folio {
  position: absolute;
  bottom: 6%;
  left: 0;
  right: 0;
  color: var(--color-ea-muted);
  font-size: 3cqh;
  text-align: center;
}

/* Motion writes the cover's whole transform as it swings, so the front-face depth lives on this wrapper */
.ea-book-hinge {
  inset: 0;
  transform: translateZ(calc(var(--ea-book-depth) / 2));
  transform-style: preserve-3d;
}

.ea-book-cover {
  position: absolute;
  inset: 0;
  transform-origin: left center;
  transform-style: preserve-3d;
}

/* The cover's two faces: the dark front, and the inside that faces the reader once the cover has swung over */
.ea-book-cover-front,
.ea-book-cover-inside {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  backface-visibility: hidden;
}

.ea-book-cover-front {
  justify-content: space-between;
  padding: 11% 10% 9%;
  border-radius: 2px 5px 5px 2px;
  overflow: hidden;
  background: var(--ea-cover, var(--color-ea-ink));
  color: var(--ea-cover-type, var(--color-ea-page));
  box-shadow: inset 3px 0 0 rgb(255 255 255 / 0.25);
}

.ea-book-cover-inside {
  justify-content: center;
  gap: 2.5cqh;
  padding: 0 12%;
  border-radius: 5px 2px 2px 5px;
  background: linear-gradient(to left, rgb(23 20 18 / 0.12), transparent 14%), #fbf9f5;
  transform: rotateY(180deg);
}

.ea-book-inside-title {
  color: var(--color-ea-ink);
  font-size: 8cqh;
  font-weight: 900;
  line-height: 0.95;
  letter-spacing: -0.02em;
  text-transform: uppercase;
}

.ea-book-title {
  font-size: 9.6cqh;
  font-weight: 900;
  line-height: 0.92;
  letter-spacing: -0.02em;
  text-transform: uppercase;
}

.ea-book-byline {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  font-size: 2.8cqh;
  font-weight: 600;
  letter-spacing: 0.22em;
  text-transform: uppercase;
}

/* The cover's pastel illustration fills the board behind the title and byline */
.ea-book-art {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border-radius: inherit;
}

.ea-book-title,
.ea-book-byline {
  position: relative;
}

@keyframes ea-breathe {
  0% {
    opacity: 0.55;
    transform: scale(1);
  }

  70%,
  100% {
    opacity: 0;
    transform: scale(3);
  }
}

@media (prefers-reduced-motion: reduce) {
  .ea-nav-status-dot::after,
  .ea-letter-caret {
    animation: none;
  }
}
`;
const Elias = ({
  brand = { name: "", href: "#" },
  navLinks = { left: [], right: [] },
  navCta,
  navStatus = { label: "", detail: "" },
  name = { first: "", last: "" },
  intro = { roles: [], headline: [], description: "" },
  portrait,
  books = [],
  bookCard = { href: "#", open: "Open", close: "Close and show the next book", folio: "1" },
  letter,
  socialLinks = [],
  motion,
  splash,
  reducedMotion,
  className
}) => {
  const value = {
    BRAND: brand,
    NAV_LINKS: navLinks,
    NAV_CTA: navCta,
    NAV_STATUS: navStatus,
    NAME: name,
    INTRO: intro,
    IMAGES: { portrait },
    BOOKS: books,
    BOOK_CARD: bookCard,
    LETTER: letter ?? EMPTY_LETTER,
    SOCIAL_LINKS: socialLinks,
    MOTION: {
      ...DEFAULT_MOTION,
      ...motion,
      delays: { ...DEFAULT_MOTION.delays, ...motion?.delays },
      depth: { ...DEFAULT_MOTION.depth, ...motion?.depth },
      letter: { ...DEFAULT_MOTION.letter, ...motion?.letter },
      spotlight: { ...DEFAULT_MOTION.spotlight, ...motion?.spotlight },
      cursor: { ...DEFAULT_MOTION.cursor, ...motion?.cursor }
    },
    SPLASH: { ...DEFAULT_SPLASH, ...splash },
    REDUCED: reducedMotion
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(EliasContext.Provider, { value, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(LazyMotion, { features: domAnimation, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("style", { children: BLOCK_CSS }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-slot": "elias", className: cn("bg-ea-page", className), style: FILL, children: /* @__PURE__ */ jsxRuntimeExports.jsx(HeroSection, {}) })
  ] }) });
};
const HERO_PORTRAIT = {
  src: "/protrait.png",
  alt: "Portrait of Yeshwanth V",
  width: 1122,
  height: 1402
};
const HERO_PROFILE = {
  brand: { name: "YV", href: "#top" },
  navLinks: {
    left: [
      { label: "About", href: "#about" },
      { label: "Work", href: "#work" }
    ],
    right: [
      { label: "Stack", href: "#stack" },
      { label: "Journey", href: "#timeline" }
    ]
  },
  navCta: { label: "Contact", href: "#contact" },
  navStatus: { label: "Open to work", detail: "Bengaluru · SWE & AI/ML" },
  name: { first: "Yeshwanth", last: "V." },
  intro: {
    roles: ["Full-Stack", "AI/ML", "Embedded"],
    headline: ["I build systems", "that think", "and ship."],
    description: "CS Engineering student in Bengaluru blending ML models, full-stack apps, and hardware circuits into products that work."
  },
  socialLinks: [
    { label: "GitHub", href: "https://github.com/The-Yesh21" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/the-yesh21" },
    { label: "Email", href: "mailto:yeshwanth9750@gmail.com" }
  ],
  bookCard: {
    href: "#work",
    open: "Open",
    close: "Close and show the next project",
    folio: "01"
  }
};
const HERO_BOOKS = [
  {
    label: "Featured Build · 01",
    title: "Cognitive Stress Detection System",
    coverLines: ["Cognitive", "Stress", "Detection"],
    topics: ["XGBoost", "React", "Healthcare"],
    art: "sunrise",
    colors: { cover: "#f8dccb", type: "#4a2518", spine: "#e0a98d" },
    chapter: "Project 01",
    chapterTitle: "Four Modalities, One Signal",
    text: "Facial landmarks, vocal intensity, cognitive puzzles, and biometric telemetry fused through ensemble models into a single real-time stress readout."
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
    text: "Shipped under a 4-day Google Solution Challenge sprint to expose social-graph, behavioral, and ideological skew across AI outputs."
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
    text: "An intelligent LMS engineered for coaching centres and academies — turning classroom workflows into adaptive learning experiences in production."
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
    text: "Self-learning rover simulation pairing A* pathfinding, sensor fusion, and a TensorFlow.js reinforcement-learning agent across Moon and Mars maps."
  }
];
const HERO_LETTER = {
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
    "Stay relentless from zero to launch: ship fast, listen closely to users, and keep refining until the craft holds up in production."
  ]
};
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
    desc: "Built FairLens — an AI bias detection platform — under a brutal 4-day deadline.",
    kind: "Competition",
    accent: "primary"
  },
  {
    year: "2024",
    title: "Planetary Rover Hackathon",
    desc: "Designed ARTEMIS: ResNet-50 terrain classification + PPO reinforcement learning + sensor fusion.",
    kind: "Competition",
    accent: "secondary"
  },
  {
    year: "2024 — Ongoing",
    title: "Co-Founder · Near By",
    desc: "Co-founding Near By — a hyperlocal delivery & commerce platform. Owning product, architecture, and the full-stack build from zero to launch.",
    kind: "Founding",
    accent: "primary"
  },
  {
    year: "Ongoing",
    title: "Software Engineering Intern · GreenNetSpark",
    desc: "Interning at GreenNetSpark, a fast-moving startup. Shipping production features across the stack and learning how real products scale beyond the demo.",
    kind: "Internship",
    accent: "secondary"
  },
  {
    year: "Ongoing",
    title: "Freelance Web Developer",
    desc: "Building production sites for coaching centres and academies across Bengaluru and Mysore.",
    kind: "Freelance",
    accent: "secondary"
  },
  {
    year: "Now",
    title: "Founder · Alma EdTech LMS",
    desc: "Pitching an AI-powered LMS to academy operators — building, selling, iterating.",
    kind: "Founding",
    accent: "primary"
  }
];
function Hero() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Elias,
    {
      brand: HERO_PROFILE.brand,
      navLinks: HERO_PROFILE.navLinks,
      navCta: HERO_PROFILE.navCta,
      navStatus: HERO_PROFILE.navStatus,
      name: HERO_PROFILE.name,
      intro: HERO_PROFILE.intro,
      socialLinks: HERO_PROFILE.socialLinks,
      bookCard: HERO_PROFILE.bookCard,
      books: HERO_BOOKS,
      letter: HERO_LETTER,
      portrait: HERO_PORTRAIT
    }
  );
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
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-10 md:space-y-12", children: TIMELINE.map((t, i) => {
        const isPrimary = t.accent === "primary";
        const dotColor = isPrimary ? "bg-primary" : "bg-secondary";
        const yearColor = isPrimary ? "text-primary" : "text-secondary";
        return /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { delay: i * 100, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative pl-8 md:pl-0 md:grid md:grid-cols-2 md:gap-12 items-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `absolute left-2 md:left-1/2 w-2.5 h-2.5 rounded-full ${dotColor} md:-translate-x-1/2 ring-4 ring-background z-10` }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `${i % 2 === 0 ? "md:text-right md:pr-12" : "md:col-start-2 md:pl-12"}`, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `flex items-center gap-3 mb-2 ${i % 2 === 0 ? "md:justify-end" : ""}`, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `font-mono text-[10px] md:text-xs uppercase tracking-widest ${yearColor}`, children: t.year }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: `font-mono text-[9px] uppercase tracking-widest px-2 py-0.5 rounded-full border ${isPrimary ? "border-primary/40 text-primary bg-primary/10" : "border-secondary/40 text-secondary bg-secondary/10"}`,
                  children: t.kind
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-xl md:text-2xl mb-2 leading-tight", children: t.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm md:text-base text-foreground/70 leading-relaxed", children: t.desc })
          ] })
        ] }) }, i);
      }) })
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
