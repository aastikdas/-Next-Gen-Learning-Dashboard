'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, useReducedMotion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { NAVIGATION_ITEMS, FRAMER_PHYSICS } from '@/constants';
import { cn } from '@/lib/utils';

export function Sidebar() {
  const pathname = usePathname();
  const reduce = useReducedMotion();

  return (
    <nav className="flex h-full w-20 flex-col items-center border-r border-surface-border bg-surface py-8 transition-all duration-300 lg:w-64 lg:items-start lg:px-4">
      <div className="mb-12 flex h-10 w-full items-center justify-center lg:justify-start lg:px-4">
        <div className="h-8 w-8 rounded-lg bg-primary shadow-[0_0_15px_rgba(139,92,246,0.3)]" />
        <span className="ml-3 hidden text-xl font-bold tracking-wide lg:block">
          Edu<span className="text-primary">Next</span>
        </span>
      </div>

      <div className="flex w-full flex-1 flex-col gap-2">
        {NAVIGATION_ITEMS.map((item) => {
          const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(`${item.href}/`));
          const Icon = (Icons[item.icon as keyof typeof Icons] ?? Icons.LayoutDashboard) as typeof Icons.LayoutDashboard;
         
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'relative flex items-center justify-center rounded-xl p-3 text-sm font-medium transition-colors lg:justify-start lg:px-4',
                isActive ? 'text-white' : 'text-gray-400 hover:text-gray-200 hover:bg-surface-hover'
              )}
            >
              {isActive && !reduce && (
                <motion.div
                  layoutId="activeNavDesktop"
                  className="absolute inset-0 rounded-xl bg-surface-hover border border-surface-border"
                  initial={false}
                  transition={FRAMER_PHYSICS.spring}
                />
              )}
              <span className="relative z-10 flex items-center">
                <Icon className="h-5 w-5" />
                <span className="ml-3 hidden lg:block">{item.name}</span>
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}