"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  tx: number;
  ty: number;
  vx: number;
  vy: number;
};

export function ParticleTypography({
  text,
  className = "",
  fontSize = 64,
  particleGap = 4,
  color,
}: {
  text: string;
  className?: string;
  fontSize?: number;
  particleGap?: number;
  color?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let particles: Particle[] = [];
    let mouse = { x: -9999, y: -9999 };
    let raf = 0;
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const accentColor =
      color || getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();

    function build() {
      if (!canvas || !container) return;
      width = container.clientWidth;
      height = Math.max(fontSize * 1.6, 80);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      if (!ctx) return;
      ctx.scale(dpr, dpr);

      ctx.font = `700 ${fontSize}px var(--font-mono), monospace`;
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#fff";
      ctx.clearRect(0, 0, width, height);
      const metrics = ctx.measureText(text);
      const textX = Math.max((width - metrics.width) / 2, 0);
      ctx.fillText(text, textX, height / 2);

      const imageData = ctx.getImageData(0, 0, width, height);
      const next: Particle[] = [];
      for (let y = 0; y < height; y += particleGap) {
        for (let x = 0; x < width; x += particleGap) {
          const idx = (y * width + x) * 4;
          const alpha = imageData.data[idx + 3];
          if (alpha > 120) {
            next.push({
              x: Math.random() * width,
              y: Math.random() * height,
              tx: x,
              ty: y,
              vx: 0,
              vy: 0,
            });
          }
        }
      }
      particles = next.slice(0, 3000);
      ctx.clearRect(0, 0, width, height);
    }

    function tick() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = accentColor || "#baff29";

      for (const p of particles) {
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        const repelRadius = 60;

        if (dist < repelRadius) {
          const force = (repelRadius - dist) / repelRadius;
          p.vx += (dx / (dist || 1)) * force * 3;
          p.vy += (dy / (dist || 1)) * force * 3;
        }

        p.vx += (p.tx - p.x) * 0.02;
        p.vy += (p.ty - p.y) * 0.02;
        p.vx *= 0.85;
        p.vy *= 0.85;
        p.x += p.vx;
        p.y += p.vy;

        ctx.fillRect(p.x, p.y, 2, 2);
      }

      raf = requestAnimationFrame(tick);
    }

    function handlePointerMove(e: PointerEvent) {
      const rect = canvas!.getBoundingClientRect();
      mouse = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    }
    function handlePointerLeave() {
      mouse = { x: -9999, y: -9999 };
    }

    build();
    raf = requestAnimationFrame(tick);
    window.addEventListener("resize", build);
    canvas.addEventListener("pointermove", handlePointerMove);
    canvas.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", build);
      canvas.removeEventListener("pointermove", handlePointerMove);
      canvas.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [text, fontSize, particleGap, color]);

  return (
    <div ref={containerRef} className={className}>
      <canvas ref={canvasRef} className="block w-full" aria-label={text} />
    </div>
  );
}
