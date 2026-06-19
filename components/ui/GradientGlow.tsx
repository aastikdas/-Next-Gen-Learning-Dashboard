'use client';

import { motion, useReducedMotion } from 'framer-motion';

export function GradientGlow() {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className="absolute inset-0 z-10 rounded-3xl bg-gradient-to-br from-primary/10 via-transparent to-primary/5 pointer-events-none transform-gpu"
      initial={{ opacity: 0 }}
      {...(!reduce ? { whileHover: { opacity: 1 }, transition: { duration: 0.3, ease: 'easeOut' } } : {})}
      style={{ willChange: 'opacity' }}
      aria-hidden="true"
    />
  );
}