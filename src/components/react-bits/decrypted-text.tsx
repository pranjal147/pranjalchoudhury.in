"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

const GLYPHS = "!<>-_\\/[]{}—=+*^?#________";

export function DecryptedText({
  text,
  as: Tag = "span",
  className,
  speed = 30,
  iterations = 10,
}: {
  text: string;
  as?: React.ElementType;
  className?: string;
  speed?: number;
  iterations?: number;
}) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref as never, { once: false, amount: 0.6 });
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    if (!inView) return;

    let frame = 0;
    const totalFrames = iterations;
    const interval = setInterval(() => {
      frame++;
      const revealCount = Math.floor((frame / totalFrames) * text.length);

      setDisplay(
        text
          .split("")
          .map((char, i) => {
            if (char === " ") return " ";
            if (i < revealCount) return text[i];
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join("")
      );

      if (frame >= totalFrames) {
        clearInterval(interval);
        setDisplay(text);
      }
    }, speed);

    return () => clearInterval(interval);
  }, [inView, text, speed, iterations]);

  return (
    <Tag className={className} {...({ ref } as Record<string, unknown>)}>
      {display}
    </Tag>
  );
}
