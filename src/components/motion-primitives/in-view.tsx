"use client";

import { useRef } from "react";
import { motion, useInView, type Variants } from "framer-motion";

const defaultVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const tags = {
  div: motion.div,
  section: motion.section,
  p: motion.p,
  h2: motion.h2,
  h3: motion.h3,
  span: motion.span,
};

export function InView({
  children,
  variants = defaultVariants,
  transition = { duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] },
  viewOptions = { once: true, margin: "-80px" },
  className,
  as = "div",
}: {
  children: React.ReactNode;
  variants?: Variants;
  transition?: object;
  viewOptions?: { once?: boolean; margin?: string; amount?: number };
  className?: string;
  as?: keyof typeof tags;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, viewOptions as never);
  const MotionTag = tags[as];

  return (
    <MotionTag
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={variants}
      transition={transition}
      className={className}
    >
      {children}
    </MotionTag>
  );
}
