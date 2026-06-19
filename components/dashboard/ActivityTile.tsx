import { BentoCard } from '@/components/ui/BentoCard';
import React from 'react';

function deterministicIntensity(index: number) {
  // Simple LCG for deterministic pseudo-random between 0 and 1
  const a = 1664525;
  const c = 1013904223;
  let seed = index + 1;
  seed = (a * seed + c) % 4294967296;
  return (seed % 1000) / 1000;
}

export function ActivityTile({ delay = 0 }: { delay?: number }) {
  const cols = 14;
  const rows = 7;
  const totalSquares = cols * rows;

  return (
    <BentoCard delay={delay} className="col-span-1 md:col-span-2 lg:col-span-2">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white">Learning Activity</h3>
        <span className="text-sm text-gray-400">Last 90 days</span>
      </div>

      <div className="flex flex-1 flex-col justify-center">
        <div
          className="grid gap-1.5"
          style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
        >
          {Array.from({ length: totalSquares }).map((_, i) => {
            const intensity = deterministicIntensity(i);
            let bgClass = 'bg-surface-border';
            if (intensity > 0.8) bgClass = 'bg-primary';
            else if (intensity > 0.5) bgClass = 'bg-primary/60';
            else if (intensity > 0.3) bgClass = 'bg-primary/30';

            return (
              <div
                key={i}
                className={`aspect-square rounded-sm ${bgClass} transition-colors hover:border hover:border-white/20`}
              />
            );
          })}
        </div>
      </div>
    </BentoCard>
  );
}