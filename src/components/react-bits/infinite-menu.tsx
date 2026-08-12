"use client";

import { useEffect, useRef } from "react";
import { motion, useAnimationControls } from "framer-motion";

export function InfiniteMenu({
  items,
  speed = 40,
  className = "",
  itemClassName = "",
}: {
  items: { id: string; content: React.ReactNode }[];
  speed?: number;
  className?: string;
  itemClassName?: string;
}) {
  const controls = useAnimationControls();
  const trackRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const pausedRef = useRef(false);

  const loop = [...items, ...items];

  function startLoop() {
    const width = trackRef.current ? trackRef.current.scrollWidth / 2 : 1000;
    controls.start({
      x: [0, -width],
      transition: { duration: width / speed, ease: "linear", repeat: Infinity },
    });
  }

  useEffect(() => {
    startLoop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      onMouseEnter={() => {
        pausedRef.current = true;
        controls.stop();
      }}
      onMouseLeave={() => {
        pausedRef.current = false;
        if (!draggingRef.current) startLoop();
      }}
    >
      <motion.div
        ref={trackRef}
        className="flex w-max gap-4"
        drag="x"
        dragConstraints={{ left: -100000, right: 100000 }}
        onDragStart={() => {
          draggingRef.current = true;
          controls.stop();
        }}
        onDragEnd={() => {
          draggingRef.current = false;
          if (!pausedRef.current) startLoop();
        }}
        animate={controls}
        initial={{ x: 0 }}
      >
        {loop.map((item, i) => (
          <div key={`${item.id}-${i}`} className={itemClassName}>
            {item.content}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
