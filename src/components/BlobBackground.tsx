"use client";

import { motion } from "framer-motion";

export function BlobBackground({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      <motion.svg
        className="absolute -top-1/4 -left-1/4 h-[80%] w-[80%] animate-hue-drift opacity-[0.16]"
        viewBox="0 0 800 800"
        animate={{
          x: [0, 30, -10, 0],
          y: [0, -20, 15, 0],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      >
        <defs>
          <linearGradient id="blob-a" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--accent)" />
            <stop offset="100%" stopColor="var(--accent-2)" />
          </linearGradient>
        </defs>
        <path
          fill="url(#blob-a)"
          d="M451,320Q437,390,384,436Q331,482,262,470Q193,458,143,410Q93,362,101,293Q109,224,159,175Q209,126,278,120Q347,114,398,159Q449,204,459,262Q469,320,451,320Z"
        />
      </motion.svg>

      <motion.svg
        className="absolute -right-1/4 top-1/3 h-[70%] w-[70%] animate-hue-drift opacity-[0.12]"
        viewBox="0 0 800 800"
        animate={{
          x: [0, -25, 15, 0],
          y: [0, 25, -15, 0],
        }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      >
        <defs>
          <linearGradient id="blob-b" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--accent-2)" />
            <stop offset="100%" stopColor="var(--accent)" />
          </linearGradient>
        </defs>
        <path
          fill="url(#blob-b)"
          d="M441,300Q430,400,354,438Q278,476,206,432Q134,388,124,300Q114,212,182,159Q250,106,332,124Q414,142,437,221Q460,300,441,300Z"
        />
      </motion.svg>
    </div>
  );
}
