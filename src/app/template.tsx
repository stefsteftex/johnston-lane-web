"use client";

import { motion, useReducedMotion } from "motion/react";

/** Each page settles in rather than snapping. */
export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.div initial={reduce ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.22, 0.8, 0.2, 1] }}>
      {children}
    </motion.div>
  );
}
