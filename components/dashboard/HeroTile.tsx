import { Flame } from 'lucide-react';
import { BentoCard } from '@/components/ui/BentoCard';

export function HeroTile({ delay = 0 }: { delay?: number }) {
  return (
    <BentoCard delay={delay} className="col-span-1 md:col-span-2 lg:col-span-2 justify-between">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
          Welcome back, Aastik!
        </h1>
        <p className="mt-2 text-gray-400">
          You have completed 3 modules this week. Keep up the momentum.
        </p>
      </div>
      
      <div className="mt-6 flex items-center gap-3">
        <div className="flex items-center gap-2 rounded-xl border border-orange-500/20 bg-orange-500/10 px-4 py-2 text-orange-500">
          <Flame className="h-5 w-5" />
          <span className="font-bold">14 Day Streak</span>
        </div>
      </div>
    </BentoCard>
  );
}