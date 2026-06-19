import { ActivityTile } from '@/components/dashboard/ActivityTile';
import { BentoCard } from '@/components/ui/BentoCard';
import { BentoGrid } from '@/components/layout/BentoGrid';

export default function ActivityPage() {
  return (
    <section className="flex flex-col gap-6">
      <header>
        <h2 className="text-2xl font-bold text-white">
          Activity
        </h2>
        <p className="text-gray-400">
          Learning analytics and streaks.
        </p>
      </header>

      <BentoGrid>
        <ActivityTile delay={0} />

        <BentoCard delay={1}>
          <h3 className="text-lg font-semibold text-white">
            Current Streak
          </h3>
          <p className="mt-3 text-4xl font-bold text-primary">
            17 Days
          </p>
        </BentoCard>

        <BentoCard delay={2}>
          <h3 className="text-lg font-semibold text-white">
            Hours Learned
          </h3>
          <p className="mt-3 text-4xl font-bold text-primary">
            124h
          </p>
        </BentoCard>

        <BentoCard delay={3}>
          <h3 className="text-lg font-semibold text-white">
            Courses Completed
          </h3>
          <p className="mt-3 text-4xl font-bold text-primary">
            8
          </p>
        </BentoCard>
      </BentoGrid>
    </section>
  );
}