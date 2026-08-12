"use client";

import { useRef } from "react";
import { motion, useSpring, useTransform, type MotionValue } from "framer-motion";

export function Magnetic({
  children,
  strength = 0.4,
  range = 80,
  className,
}: {
  children: React.ReactNode;
  strength?: number;
  range?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(0, { stiffness: 200, damping: 15, mass: 0.2 });
  const y = useSpring(0, { stiffness: 200, damping: 15, mass: 0.2 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    const dist = Math.hypot(relX, relY);
    if (dist < range) {
      x.set(relX * strength);
      y.set(relY * strength);
    }
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: x as MotionValue<number>, y: y as MotionValue<number> }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function useMagneticTransform(value: MotionValue<number>, range: number) {
  return useTransform(value, [-range, range], [-range * 0.4, range * 0.4]);
}
