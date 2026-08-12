"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useAnimationControls, useMotionValue, useTransform } from "framer-motion";

export function EvilEyeCharm({ size = 20 }: { size?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [pupil, setPupil] = useState({ x: 0, y: 0 });

  useEffect(() => {
    function handleMove(e: PointerEvent) {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy) || 1;
      const maxOffset = size * 0.12;
      const clamped = Math.min(dist, 260);
      setPupil({
        x: (dx / dist) * maxOffset * (clamped / 260),
        y: (dy / dist) * maxOffset * (clamped / 260),
      });
    }
    window.addEventListener("pointermove", handleMove);
    return () => window.removeEventListener("pointermove", handleMove);
  }, [size]);

  return (
    <div
      ref={ref}
      className="relative shrink-0 rounded-full"
      style={{
        width: size,
        height: size,
        background: "radial-gradient(circle at 35% 30%, #4d8ff0, #16327a 70%)",
        border: "2px solid #0d1b40",
        boxShadow: "0 2px 6px rgba(0,0,0,0.35)",
      }}
      aria-hidden
      title="evil eye — for good luck"
    >
      <div
        className="absolute rounded-full bg-white"
        style={{
          width: size * 0.55,
          height: size * 0.55,
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
        }}
      />
      <div
        className="absolute rounded-full"
        style={{
          width: size * 0.26,
          height: size * 0.26,
          left: "50%",
          top: "50%",
          background: "#0d1b40",
          transform: `translate(calc(-50% + ${pupil.x}px), calc(-50% + ${pupil.y}px))`,
          transition: "transform 0.05s linear",
        }}
      />
    </div>
  );
}

export function Lanyard({
  label = "PC",
  role = "Open to work",
  className = "",
}: {
  label?: string;
  role?: string;
  className?: string;
}) {
  const controls = useAnimationControls();
  const badgeX = useMotionValue(0);
  const rotate = useTransform(badgeX, [-50, 50], [-12, 12]);
  const draggingRef = useRef(false);

  useEffect(() => {
    controls.start({
      rotate: [-3, 3, -3],
      transition: { duration: 5, repeat: Infinity, ease: "easeInOut" },
    });
  }, [controls]);

  return (
    <motion.div
      animate={controls}
      style={{ transformOrigin: "top center" }}
      className={`pointer-events-auto flex select-none flex-col items-center ${className}`}
    >
      <div className="h-12 w-px bg-gradient-to-b from-border to-muted/60 sm:h-16" />
      <div className="-mt-1 mb-1">
        <EvilEyeCharm size={16} />
      </div>
      <div className="h-6 w-px bg-gradient-to-b from-muted/60 to-border sm:h-8" />

      <motion.div
        drag
        dragElastic={0.5}
        dragConstraints={{ top: -6, bottom: 24, left: -36, right: 36 }}
        dragTransition={{ bounceStiffness: 300, bounceDamping: 14 }}
        onDragStart={() => {
          draggingRef.current = true;
          controls.stop();
        }}
        onDragEnd={() => {
          draggingRef.current = false;
          controls.start({
            rotate: [-3, 3, -3],
            transition: { duration: 5, repeat: Infinity, ease: "easeInOut" },
          });
        }}
        style={{ x: badgeX, rotate }}
        whileHover={{ scale: 1.03 }}
        className="flex w-32 cursor-grab flex-col items-center gap-1.5 rounded-xl border border-border bg-surface px-4 py-4 text-center shadow-xl backdrop-blur-sm active:cursor-grabbing sm:w-36"
      >
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent font-mono text-xs font-bold text-background sm:h-10 sm:w-10">
          {label}
        </div>
        <span className="font-mono text-[9px] uppercase tracking-wider text-muted sm:text-[10px]">
          {role}
        </span>
      </motion.div>
    </motion.div>
  );
}
