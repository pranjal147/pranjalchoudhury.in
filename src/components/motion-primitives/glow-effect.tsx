"use client";

import { motion } from "framer-motion";

export function GlowEffect({
  className = "",
  colors = ["var(--accent)", "var(--accent-2)", "var(--accent)"],
  duration = 6,
}: {
  className?: string;
  colors?: string[];
  duration?: number;
}) {
  return (
    <motion.div
      aria-hidden
      className={`pointer-events-none absolute rounded-[inherit] blur-2xl ${className}`}
      style={{
        background: `conic-gradient(from 0deg, ${colors.join(", ")})`,
      }}
      animate={{ rotate: 360 }}
      transition={{ duration, repeat: Infinity, ease: "linear" }}
    />
  );
}
