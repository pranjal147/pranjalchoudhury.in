"use client";

import { useEffect, useRef } from "react";

export function MagnetLines({
  rows = 9,
  cols = 20,
  lineWidth = "1px",
  lineHeight = "14px",
  className = "",
}: {
  rows?: number;
  cols?: number;
  lineWidth?: string;
  lineHeight?: string;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    function handlePointerMove(e: PointerEvent) {
      lineRefs.current.forEach((el) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const angle = (Math.atan2(e.clientY - cy, e.clientX - cx) * 180) / Math.PI + 90;
        el.style.transform = `rotate(${angle}deg)`;
      });
    }

    function handlePointerLeaveWindow() {
      lineRefs.current.forEach((el) => {
        if (el) el.style.transform = "rotate(0deg)";
      });
    }

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerleave", handlePointerLeaveWindow);
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeaveWindow);
    };
  }, []);

  const total = rows * cols;

  return (
    <div
      ref={containerRef}
      className={`grid h-full w-full place-items-center ${className}`}
      style={{ gridTemplateColumns: `repeat(${cols}, 1fr)`, gridTemplateRows: `repeat(${rows}, 1fr)` }}
      aria-hidden
    >
      {Array.from({ length: total }).map((_, i) => (
        <span
          key={i}
          ref={(el) => {
            lineRefs.current[i] = el;
          }}
          style={{
            width: lineWidth,
            height: lineHeight,
            background: "var(--border)",
            transition: "transform 0.4s ease-out, background-color 0.4s ease-out",
            willChange: "transform",
          }}
        />
      ))}
    </div>
  );
}
