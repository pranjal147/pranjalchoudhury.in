"use client";

import { useRef } from "react";
import { motion, useInView, type Variants } from "framer-motion";

const tags = {
  p: motion.p,
  h2: motion.h2,
  h3: motion.h3,
  div: motion.div,
  span: motion.span,
};

export function TextEffect({
  children,
  per = "word",
  as = "p",
  className,
  delay = 0,
  speedReveal = 1,
}: {
  children: string;
  per?: "word" | "char";
  as?: keyof typeof tags;
  className?: string;
  delay?: number;
  speedReveal?: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const segments = per === "char" ? children.split("") : children.split(" ");
  const MotionTag = tags[as];

  const container: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: (0.03 / speedReveal) * (per === "char" ? 1 : 2.5),
        delayChildren: delay,
      },
    },
  };

  const segmentVariants: Variants = {
    hidden: { opacity: 0, y: "0.5em", filter: "blur(6px)" },
    visible: {
      opacity: 1,
      y: "0em",
      filter: "blur(0px)",
      transition: { duration: 0.4, ease: [0.21, 0.47, 0.32, 0.98] },
    },
  };

  return (
    <MotionTag
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={container}
      className={className}
    >
      {segments.map((seg, i) => (
        <motion.span
          key={i}
          variants={segmentVariants}
          style={{ display: "inline-block", whiteSpace: per === "char" ? "pre" : "normal" }}
        >
          {seg}
          {per === "word" && i < segments.length - 1 ? " " : ""}
        </motion.span>
      ))}
    </MotionTag>
  );
}
