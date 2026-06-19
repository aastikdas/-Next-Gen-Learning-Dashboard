'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, useReducedMotion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { NAVIGATION_ITEMS, FRAMER_PHYSICS } from '@/constants';
import { cn } from '@/lib/utils';

export function MobileNav() {
  const pathname = usePathname();
  const reduce = useReducedMotion();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 flex h-20 items-center justify-around border-t border-surface-border bg-surface/80 px-2 backdrop-blur-md pb-safe">
      {NAVIGATION_ITEMS.map((item) => {
        const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(`${item.href}/`));
        const Icon = (Icons[item.icon as keyof typeof Icons] ?? Icons.LayoutDashboard) as typeof Icons.LayoutDashboard;
      
      

        return (
          <Link
            key={item.name}
            href={item.href}
            className={cn(
              'relative flex flex-col items-center justify-center w-16 h-14 rounded-2xl transition-colors',
              isActive ? 'text-primary' : 'text-gray-400'
            )}
          >
            {isActive && !reduce && (
              <motion.div
                layoutId="activeNavMobile"
                className="absolute inset-0 rounded-2xl bg-primary/10"
                initial={false}
                transition={FRAMER_PHYSICS.spring}
              />
            )}
            <span className="relative z-10 flex flex-col items-center gap-1">
              <Icon className="h-5 w-5" />
              <span className="text-[10px] font-medium">{item.name}</span>
            </span>
          </Link>
        );
      })}
    </nav>
  );
}