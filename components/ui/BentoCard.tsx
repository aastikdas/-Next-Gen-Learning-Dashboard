'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { bentoCardVariants } from '@/lib/animations';
import { cn } from '@/lib/utils';
import { BentoCardProps } from '@/types';
import { MeshBackground } from './MeshBackground';
import { GradientGlow } from './GradientGlow';

export function BentoCard({ children, className, delay = 0 }: BentoCardProps) {
  const reduce = useReducedMotion();

  const motionProps = reduce
    ? { as: 'article' }
    : {
        custom: delay,
        initial: 'hidden',
        animate: 'visible',
        whileHover: 'hover',
        variants: bentoCardVariants,
      };

  return (
    // @ts-ignore - motion props vary depending on reduced motion
    <motion.article
      {...(motionProps as any)}
      className={cn(
        'relative flex flex-col rounded-3xl border border-surface-border bg-surface p-6 shadow-sm overflow-hidden',
        'transition-shadow duration-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.4)]',
        'will-change-transform',
        className
      )}
    >
      <MeshBackground />
      <GradientGlow />
      <div className="relative z-10 flex h-full flex-col">{children}</div>
    </motion.article>
  );
}