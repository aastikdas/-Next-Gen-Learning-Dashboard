'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';

export function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      className={cn('relative overflow-hidden rounded-md bg-surface-hover/50', className)}
      aria-hidden="true"
      {...props}
    >
      {!shouldReduceMotion && (
        <motion.div
          className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/5 to-transparent transform-gpu"
          animate={{ x: ['-100%', '200%'] }}
          transition={{
            repeat: Infinity,
            duration: 1.5,
            ease: 'linear',
          }}
          style={{ willChange: 'transform' }}
        />
      )}
    </div>
  );
}