'use client';

import { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { AlertCircle, RefreshCcw } from 'lucide-react';
import { FRAMER_PHYSICS } from '@/constants';

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Dashboard Error Boundary caught:', error);
  }, [error]);

  const reduce = useReducedMotion();

  const content = (
    <div className="flex max-w-md flex-col items-center justify-center rounded-3xl border border-surface-border bg-surface p-8 shadow-xl transform-gpu">
      <div className="mb-4 rounded-full bg-red-500/10 p-4 text-red-500">
        <AlertCircle className="h-8 w-8" aria-hidden="true" />
      </div>
      <h2 className="mb-2 text-xl font-bold text-white">Dashboard Unavailable</h2>
      <p className="mb-6 text-sm text-gray-400">We encountered a connection issue while loading your progress.</p>
      <button
        onClick={() => reset()}
        className="flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-medium text-white transition-all hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 focus:ring-offset-background active:scale-95"
        aria-label="Retry loading dashboard"
      >
        <RefreshCcw className="h-4 w-4" aria-hidden="true" />
        Retry Connection
      </button>
    </div>
  );

  return (
    <div className="flex h-[50vh] w-full flex-col items-center justify-center p-4 text-center" role="alert" aria-live="assertive">
      {reduce ? (
        content
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={FRAMER_PHYSICS.spring}
          className="flex"
          style={{ willChange: 'transform, opacity' }}
        >
          {content}
        </motion.div>
      )}
    </div>
  );
}