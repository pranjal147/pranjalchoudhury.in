"use client";

import { motion } from "framer-motion";

export function BorderTrail({
  className = "",
  size = 60,
  duration = 6,
}: {
  className?: string;
  size?: number;
  duration?: number;
}) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
      <motion.div
        aria-hidden
        className={`absolute rounded-full bg-accent blur-md ${className}`}
        style={{ width: size, height: size, marginLeft: -size / 2, marginTop: -size / 2 }}
        animate={{
          top: ["0%", "0%", "100%", "100%", "0%"],
          left: ["0%", "100%", "100%", "0%", "0%"],
        }}
        transition={{ duration, repeat: Infinity, ease: "linear", times: [0, 0.25, 0.5, 0.75, 1] }}
      />
    </div>
  );
}
