'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { progressBarVariants } from '@/lib/animations';

interface ProgressBarProps {
  progress: number;
}

export function ProgressBar({ progress }: ProgressBarProps) {
  const reduce = useReducedMotion();

  return (
    <div className="relative h-2 w-full overflow-hidden rounded-full bg-surface-border" aria-hidden="true">
      {reduce ? (
        <div className="absolute bottom-0 left-0 top-0 rounded-full bg-primary" style={{ width: `${progress}%` }} />
      ) : (
        <motion.div
          className="absolute bottom-0 left-0 top-0 rounded-full bg-primary"
          initial="hidden"
          animate="visible"
          custom={progress}
          variants={progressBarVariants}
          aria-hidden="true"
        />
      )}
    </div>
  );
}