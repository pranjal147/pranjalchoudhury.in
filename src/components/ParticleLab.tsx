"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import * as THREE from "three";
import { NeuralBackground } from "./NeuralBackground";
import { simulations } from "./particle-lab/simulations";
import type { ParticleContext, SimulationDef } from "./particle-lab/types";

const DESKTOP_COUNT = 20000;
const MOBILE_COUNT = 8000;

type ControlState = { id: string; label: string; min: number; max: number; value: number };
type AnnotationState = { id: string; label: string };

function ControlSlider({
  control,
  onChange,
}: {
  control: ControlState;
  onChange: (value: number) => void;
}) {
  const [value, setValue] = useState(control.value);
  return (
    <label className="flex flex-col gap-1 font-mono text-[10px] uppercase tracking-widest text-muted">
      <span className="flex items-center justify-between">
        <span>{control.label}</span>
        <span className="text-foreground">{value.toFixed(2)}</span>
      </span>
      <input
        type="range"
        min={control.min}
        max={control.max}
        step={(control.max - control.min) / 200}
        defaultValue={control.value}
        onChange={(e) => {
          const v = parseFloat(e.target.value);
          setValue(v);
          onChange(v);
        }}
        className="h-1 w-full cursor-pointer appearance-none rounded-full bg-border accent-accent"
      />
    </label>
  );
}

function ParticleScene({
  simulation,
  containerRef,
  onUnsupported,
}: {
  simulation: SimulationDef;
  containerRef: RefObject<HTMLDivElement | null>;
  onUnsupported: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const labelElsRef = useRef<Map<string, HTMLDivElement>>(new Map());
  const controlValuesRef = useRef<Map<string, number>>(new Map());
  const requestedAnnotationsRef = useRef<Set<string>>(new Set());

  const [controls, setControls] = useState<ControlState[]>([]);
  const [info, setInfo] = useState({ title: "", description: "" });
  const [annotations, setAnnotations] = useState<AnnotationState[]>([]);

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
      queueMicrotask(onUnsupported);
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
      size: 0.06,
      vertexColors: true,
      transparent: true,
      opacity: 0.45,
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
    const projected = new THREE.Vector3();
    const clock = new THREE.Clock();

    const pointer = { x: 0, y: 0 };
    function handlePointerMove(e: PointerEvent) {
      const rect = container!.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    }

    let pendingControls: ControlState[] = [];
    let pendingAnnotations: AnnotationState[] = [];
    let infoTitle = "";
    let infoDesc = "";

    const addControl = (id: string, label: string, min: number, max: number, initial: number) => {
      let value = controlValuesRef.current.get(id);
      if (value === undefined) {
        value = initial;
        controlValuesRef.current.set(id, value);
        pendingControls.push({ id, label, min, max, value });
      }
      return value;
    };

    const setInfoHelper = (title: string, description: string) => {
      infoTitle = title;
      infoDesc = description;
    };

    const annotate = (id: string, position: THREE.Vector3, label: string) => {
      const el = labelElsRef.current.get(id);
      if (!el) {
        if (!requestedAnnotationsRef.current.has(id)) {
          requestedAnnotationsRef.current.add(id);
          pendingAnnotations.push({ id, label });
        }
        return;
      }
      projected.copy(position).project(camera);
      const visible = projected.z < 1;
      const x = (projected.x * 0.5 + 0.5) * container!.clientWidth;
      const y = (-projected.y * 0.5 + 0.5) * container!.clientHeight;
      el.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px)`;
      el.style.opacity = visible ? "1" : "0";
    };

    let raf = 0;
    function tick() {
      const time = clock.getElapsedTime();

      points.rotation.y += (pointer.x * 0.15 - points.rotation.y) * 0.02;
      points.rotation.x += (pointer.y * 0.1 - points.rotation.x) * 0.02;

      pendingControls = [];
      pendingAnnotations = [];

      for (let i = 0; i < count; i++) {
        simulation.simulate({
          i,
          count,
          target,
          color,
          time,
          THREE,
          addControl,
          setInfo: setInfoHelper,
          annotate,
        } as ParticleContext);

        positions[i * 3] = target.x;
        positions[i * 3 + 1] = target.y;
        positions[i * 3 + 2] = target.z;
        colors[i * 3] = color.r;
        colors[i * 3 + 1] = color.g;
        colors[i * 3 + 2] = color.b;
      }

      geometry.attributes.position.needsUpdate = true;
      geometry.attributes.color.needsUpdate = true;

      if (pendingControls.length) {
        const added = pendingControls;
        setControls((prev) => [...prev, ...added]);
      }
      if (pendingAnnotations.length) {
        const added = pendingAnnotations;
        setAnnotations((prev) => [...prev, ...added]);
      }
      setInfo((prev) => (prev.title === infoTitle && prev.description === infoDesc ? prev : { title: infoTitle, description: infoDesc }));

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
  }, [simulation, containerRef, onUnsupported]);

  return (
    <>
      <canvas ref={canvasRef} className="pointer-events-none block h-full w-full" />

      <div className="pointer-events-none absolute inset-0">
        {annotations.map((a) => (
          <div
            key={a.id}
            ref={(el) => {
              if (el) labelElsRef.current.set(a.id, el);
              else labelElsRef.current.delete(a.id);
            }}
            className="absolute left-0 top-0 flex items-center gap-1.5 whitespace-nowrap font-mono text-[10px] uppercase tracking-widest text-accent-2 opacity-0 transition-opacity duration-300"
          >
            <span className="h-1 w-1 rounded-full bg-accent-2" />
            {a.label}
          </div>
        ))}
      </div>

      <div className="pointer-events-none absolute bottom-6 left-6 z-10 hidden max-w-[220px] flex-col gap-1 sm:flex">
        {info.title && (
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {info.title}
          </div>
        )}
        {info.description && <p className="text-[11px] leading-relaxed text-muted">{info.description}</p>}
      </div>

      {controls.length > 0 && (
        <div className="pointer-events-auto absolute bottom-20 right-6 z-10 hidden w-48 flex-col gap-2 rounded-xl border border-border bg-surface/70 p-3 backdrop-blur sm:flex">
          {controls.map((c) => (
            <ControlSlider key={c.id} control={c} onChange={(v) => controlValuesRef.current.set(c.id, v)} />
          ))}
        </div>
      )}
    </>
  );
}

export function ParticleLab({ className = "" }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [modeIndex, setModeIndex] = useState(0);
  const [supported, setSupported] = useState(true);

  if (!supported) {
    return <NeuralBackground className={className} />;
  }

  const activeSimulation = simulations[modeIndex];

  return (
    <div ref={containerRef} aria-hidden className={`absolute inset-0 overflow-hidden ${className}`}>
      <ParticleScene
        key={activeSimulation.id}
        simulation={activeSimulation}
        containerRef={containerRef}
        onUnsupported={() => setSupported(false)}
      />

      <div className="pointer-events-none absolute bottom-6 right-6 z-10 flex flex-col items-end gap-3">
        <div className="pointer-events-auto flex gap-1 rounded-full border border-border bg-surface/70 p-1 backdrop-blur">
          {simulations.map((sim, idx) => (
            <button
              key={sim.id}
              type="button"
              onClick={() => setModeIndex(idx)}
              className={`rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-widest transition-colors ${
                idx === modeIndex ? "bg-accent text-background" : "text-muted hover:text-foreground"
              }`}
            >
              {sim.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
