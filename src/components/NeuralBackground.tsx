"use client";

import { useEffect, useRef } from "react";

type Neuron = {
  x: number;
  y: number;
  layer: number;
  pulse: number;
};

type Signal = {
  fromIdx: number;
  toIdx: number;
  t: number;
  speed: number;
};

const LAYER_SIZES = [5, 8, 8, 6, 3];

export function NeuralBackground({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let neurons: Neuron[] = [];
    let edges: [number, number][] = [];
    let signals: Signal[] = [];
    const mouse = { x: -9999, y: -9999 };

    function getCssColor(name: string) {
      return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    }

    function hexToRgb(hex: string) {
      const m = hex.replace("#", "");
      const bigint = parseInt(m, 16);
      return { r: (bigint >> 16) & 255, g: (bigint >> 8) & 255, b: bigint & 255 };
    }

    function build() {
      width = container!.clientWidth;
      height = container!.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas!.width = width * dpr;
      canvas!.height = height * dpr;
      canvas!.style.width = `${width}px`;
      canvas!.style.height = `${height}px`;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

      const layerCount = LAYER_SIZES.length;
      const marginX = width * 0.08;
      const usableWidth = width - marginX * 2;

      neurons = [];
      LAYER_SIZES.forEach((count, layer) => {
        const layerX = marginX + (usableWidth * layer) / (layerCount - 1);
        const marginY = height * 0.12;
        const usableHeight = height - marginY * 2;
        for (let i = 0; i < count; i++) {
          const jitter = (Math.sin(layer * 12.9898 + i * 78.233) * 0.5 + 0.5) * 14 - 7;
          const y =
            count === 1
              ? height / 2
              : marginY + (usableHeight * i) / (count - 1) + jitter;
          neurons.push({ x: layerX, y, layer, pulse: Math.random() });
        }
      });

      edges = [];
      for (let l = 0; l < layerCount - 1; l++) {
        const currentIdx = neurons.reduce<number[]>(
          (acc, n, i) => (n.layer === l ? [...acc, i] : acc),
          []
        );
        const nextIdx = neurons.reduce<number[]>(
          (acc, n, i) => (n.layer === l + 1 ? [...acc, i] : acc),
          []
        );
        currentIdx.forEach((ci) => {
          nextIdx.forEach((ni) => {
            if (Math.random() < 0.55) edges.push([ci, ni]);
          });
        });
      }
    }

    function spawnSignal() {
      if (edges.length === 0) return;
      const layerZeroEdges = edges.filter(([from]) => neurons[from].layer === 0);
      const pool = layerZeroEdges.length ? layerZeroEdges : edges;
      const [fromIdx, toIdx] = pool[Math.floor(Math.random() * pool.length)];
      signals.push({ fromIdx, toIdx, t: 0, speed: 0.012 + Math.random() * 0.01 });
    }

    let raf = 0;
    let lastSpawn = 0;

    function draw(time: number) {
      if (!ctx) return;
      const accentHex = getCssColor("--accent") || "#baff29";
      const accent2Hex = getCssColor("--accent-2") || "#29ffd4";
      const accent = hexToRgb(accentHex.startsWith("#") ? accentHex : "#baff29");
      const accent2 = hexToRgb(accent2Hex.startsWith("#") ? accent2Hex : "#29ffd4");

      ctx.clearRect(0, 0, width, height);

      ctx.lineWidth = 1;
      edges.forEach(([fromIdx, toIdx]) => {
        const a = neurons[fromIdx];
        const b = neurons[toIdx];
        const dx = (mouse.x - (a.x + b.x) / 2) / width;
        const dy = (mouse.y - (a.y + b.y) / 2) / height;
        const dist = Math.hypot(dx, dy);
        const proximity = Math.max(0, 1 - dist * 2.2);
        ctx.strokeStyle = `rgba(${accent.r}, ${accent.g}, ${accent.b}, ${0.05 + proximity * 0.18})`;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      });

      if (!reduceMotion && time - lastSpawn > 550) {
        spawnSignal();
        lastSpawn = time;
      }

      signals = signals.filter((s) => s.t < 1);
      signals.forEach((s) => {
        s.t += s.speed;
        const a = neurons[s.fromIdx];
        const b = neurons[s.toIdx];
        const x = a.x + (b.x - a.x) * s.t;
        const y = a.y + (b.y - a.y) * s.t;
        const grad = ctx.createRadialGradient(x, y, 0, x, y, 5);
        grad.addColorStop(0, `rgba(${accent2.r}, ${accent2.g}, ${accent2.b}, 0.9)`);
        grad.addColorStop(1, `rgba(${accent2.r}, ${accent2.g}, ${accent2.b}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.fill();
      });

      neurons.forEach((n) => {
        const dx = (mouse.x - n.x) / width;
        const dy = (mouse.y - n.y) / height;
        const dist = Math.hypot(dx, dy);
        const proximity = Math.max(0, 1 - dist * 2.5);
        const flicker = reduceMotion ? 0.5 : 0.5 + 0.5 * Math.sin(time * 0.0012 + n.pulse * 10);
        const radius = 2 + proximity * 2.5;
        const alpha = 0.35 + flicker * 0.35 + proximity * 0.3;
        ctx.fillStyle = `rgba(${accent.r}, ${accent.g}, ${accent.b}, ${Math.min(alpha, 1)})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, radius, 0, Math.PI * 2);
        ctx.fill();
      });

      raf = requestAnimationFrame(draw);
    }

    function handlePointerMove(e: PointerEvent) {
      const rect = container!.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    }
    function handlePointerLeave() {
      mouse.x = -9999;
      mouse.y = -9999;
    }

    let resizeTimeout: ReturnType<typeof setTimeout>;
    function handleResize() {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(build, 150);
    }

    build();
    raf = requestAnimationFrame(draw);
    window.addEventListener("resize", handleResize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(resizeTimeout);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, []);

  return (
    <div ref={containerRef} aria-hidden className={`pointer-events-none absolute inset-0 ${className}`}>
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
