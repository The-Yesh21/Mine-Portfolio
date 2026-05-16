import { useEffect, useState } from "react";

export function Cursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hover, setHover] = useState(false);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      const target = e.target as HTMLElement;
      setHover(!!target.closest("a, button, [data-cursor-hover]"));
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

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
