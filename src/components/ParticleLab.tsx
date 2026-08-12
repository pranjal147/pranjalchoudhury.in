"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { NeuralBackground } from "./NeuralBackground";
import { simulateInterferenceLattice } from "./particle-lab/simulations";
import type { ParticleContext } from "./particle-lab/types";

const DESKTOP_COUNT = 20000;
const MOBILE_COUNT = 8000;

export function ParticleLab({ className = "" }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer | null = null;
    if (!reduceMotion) {
      try {
        renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
      } catch {
        renderer = null;
      }
    }

    if (!renderer) {
      queueMicrotask(() => setSupported(false));
      return;
    }

    const count = window.innerWidth < 768 ? MOBILE_COUNT : DESKTOP_COUNT;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 200);
    camera.position.set(0, 0, 26);

    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 0.075,
      vertexColors: true,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
      sizeAttenuation: true,
      blending: THREE.AdditiveBlending,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    function resize() {
      const w = container!.clientWidth;
      const h = container!.clientHeight;
      renderer!.setSize(w, h, false);
      camera.aspect = w / Math.max(h, 1);
      camera.updateProjectionMatrix();
    }
    resize();

    const target = new THREE.Vector3();
    const color = new THREE.Color();
    const clock = new THREE.Clock();

    const pointer = { x: 0, y: 0 };
    function handlePointerMove(e: PointerEvent) {
      const rect = container!.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    }

    let raf = 0;
    function tick() {
      const time = clock.getElapsedTime();

      points.rotation.y += (pointer.x * 0.15 - points.rotation.y) * 0.02;
      points.rotation.x += (pointer.y * 0.1 - points.rotation.x) * 0.02;

      for (let i = 0; i < count; i++) {
        simulateInterferenceLattice({ i, count, target, color, time } as ParticleContext);

        positions[i * 3] = target.x;
        positions[i * 3 + 1] = target.y;
        positions[i * 3 + 2] = target.z;
        colors[i * 3] = color.r;
        colors[i * 3 + 1] = color.g;
        colors[i * 3 + 2] = color.b;
      }

      geometry.attributes.position.needsUpdate = true;
      geometry.attributes.color.needsUpdate = true;

      renderer!.render(scene, camera);
      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);

    const ro = new ResizeObserver(resize);
    ro.observe(container);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      geometry.dispose();
      material.dispose();
      renderer!.dispose();
    };
  }, []);

  if (!supported) {
    return <NeuralBackground className={className} />;
  }

  return (
    <div ref={containerRef} aria-hidden className={`absolute inset-0 overflow-hidden ${className}`}>
      <canvas ref={canvasRef} className="pointer-events-none block h-full w-full" />
    </div>
  );
}
