"use client";

import React from 'react';
import { cn } from '@/lib/utils';

interface MeshBackgroundProps {
  className?: string;
}

export function MeshBackground({ className }: MeshBackgroundProps) {
  const id = React.useId();
  const filterId = `noise-${id}`;

  return (
    <div
      className={cn(
        'absolute inset-0 z-0 overflow-hidden rounded-3xl opacity-[0.03] pointer-events-none',
        className
      )}
      aria-hidden="true"
    >
      <div className="absolute -top-[50%] -left-[50%] h-[200%] w-[200%] transform-gpu bg-[radial-gradient(circle_at_center,theme('colors.primary.DEFAULT')_0%,transparent_50%)] mix-blend-screen" />
      <div className="absolute -bottom-[50%] -right-[50%] h-[200%] w-[200%] transform-gpu bg-[radial-gradient(circle_at_center,theme('colors.blue.500')_0%,transparent_50%)] mix-blend-screen" />

      <svg className="absolute inset-0 h-full w-full opacity-50 mix-blend-overlay" aria-hidden="true">
        <filter id={filterId}>
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#${filterId})`} />
      </svg>
    </div>
  );
}