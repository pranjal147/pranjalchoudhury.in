"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function TextPressure({
  text,
  className = "",
  minWeight = 400,
  maxWeight = 900,
  minWidth = 80,
  maxWidth = 125,
  range = 220,
}: {
  text: string;
  className?: string;
  minWeight?: number;
  maxWeight?: number;
  minWidth?: number;
  maxWidth?: number;
  range?: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const mouse = useRef({ x: -9999, y: -9999 });

  useEffect(() => {
    function handlePointerMove(e: PointerEvent) {
      mouse.current = { x: e.clientX, y: e.clientY };
    }

    let frame: number;
    function tick() {
      letterRefs.current.forEach((el) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dist = Math.hypot(mouse.current.x - cx, mouse.current.y - cy);
        const proximity = Math.max(0, 1 - dist / range);
        const weight = Math.round(minWeight + (maxWeight - minWeight) * proximity);
        const width = Math.round(minWidth + (maxWidth - minWidth) * proximity);
        el.style.fontVariationSettings = `"wght" ${weight}, "wdth" ${width}`;
      });
      frame = requestAnimationFrame(tick);
    }

    window.addEventListener("pointermove", handlePointerMove);
    frame = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      cancelAnimationFrame(frame);
    };
  }, [maxWeight, maxWidth, minWeight, minWidth, range]);

  const words = text.split(" ");
  const nodes: ReactNode[] = [];
  let letterIndex = 0;

  words.forEach((word, wordIdx) => {
    if (wordIdx > 0) nodes.push(" ");
    nodes.push(
      <span key={wordIdx} style={{ display: "inline-block", whiteSpace: "nowrap" }}>
        {word.split("").map((char) => {
          const i = letterIndex++;
          return (
            <span
              key={i}
              ref={(el) => {
                letterRefs.current[i] = el;
              }}
              style={{
                display: "inline-block",
                fontVariationSettings: `"wght" ${minWeight}`,
                transition: "font-variation-settings 0.05s linear",
              }}
            >
              {char}
            </span>
          );
        })}
      </span>
    );
  });

  return (
    <div ref={containerRef} className={className} aria-label={text}>
      {nodes}
    </div>
  );
}
