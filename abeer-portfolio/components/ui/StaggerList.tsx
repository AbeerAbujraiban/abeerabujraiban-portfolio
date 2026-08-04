"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

const makeContainerVariants = (stagger: number, reduced: boolean) => ({
  hidden: {},
  show: reduced
    ? {}
    : {
        transition: { staggerChildren: stagger, delayChildren: 0.05 },
      },
});

const itemVariants = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.21, 0.47, 0.32, 0.98] as const },
  },
};

export function StaggerList({
  children,
  stagger = 0.06,
  className = "",
}: {
  children: React.ReactNode;
  stagger?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const reduced = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      variants={makeContainerVariants(stagger, !!reduced)}
      initial="hidden"
      animate={isInView ? "show" : "hidden"}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div variants={itemVariants} className={className}>
      {children}
    </motion.div>
  );
}
