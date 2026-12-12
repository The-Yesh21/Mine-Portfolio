import { useEffect, useState } from "react";

export function Cursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hover, setHover] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const move = (e: MouseEvent) => {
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

  return (
    <>
      <div
        className="pointer-events-none fixed z-[100] hidden md:block rounded-full mix-blend-screen transition-[width,height] duration-200"
        style={{
          left: pos.x,
          top: pos.y,
          width: hover ? 56 : 16,
          height: hover ? 56 : 16,
          transform: "translate(-50%, -50%)",
          background: "radial-gradient(circle, oklch(0.68 0.20 40 / 0.9), oklch(0.68 0.20 40 / 0.1) 60%, transparent 70%)",
          filter: "blur(2px)",
        }}
      />
    </>
  );
}
