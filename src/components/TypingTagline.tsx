import { useEffect, useState } from "react";

const ROLES = [
  "Full-Stack Developer",
  "AI/ML Engineer",
  "Embedded Systems Builder",
  "Hackathon Finalist",
];

export function TypingTagline() {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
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

  return (
    <span className="font-mono text-primary">
      {text}
      <span className="inline-block w-[10px] h-[1.1em] align-middle bg-primary ml-1 animate-blink" />
    </span>
  );
}
