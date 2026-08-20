"use client";

import { motion, useInView } from "framer-motion";
import { ReactNode, useRef, useEffect, useState } from "react";

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "right" | "none";
}

export default function AnimatedSection({
  children,
  className = "",
  delay = 0,
  direction = "up",
}: AnimatedSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "100px 0px" });
  const [forceVisible, setForceVisible] = useState(false);

  // Fallback: force visible after a timeout in case IntersectionObserver misses it
  useEffect(() => {
    const t = setTimeout(() => setForceVisible(true), (delay + 1.5) * 1000);
    return () => clearTimeout(t);
  }, [delay]);

  const visible = isInView || forceVisible;

  return (
    <motion.div
      ref={ref}
      initial={{
        opacity: 0,
        y: direction === "up" ? 36 : 0,
        x: direction === "left" ? -36 : direction === "right" ? 36 : 0,
      }}
      animate={
        visible
          ? { opacity: 1, y: 0, x: 0 }
          : {}
      }
      transition={{ duration: 0.65, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
