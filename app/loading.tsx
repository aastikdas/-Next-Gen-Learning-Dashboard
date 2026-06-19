import { BentoGrid } from '@/components/layout/BentoGrid';
import { Skeleton } from '@/components/ui/Skeleton';
import { StaggerContainer, StaggerItem } from '@/components/motion/Stagger';

export default function Loading() {
  return (
    <section aria-label="Loading dashboard content" aria-busy="true" aria-live="polite">
      {/* Screen reader only text */}
      <span className="sr-only">Loading your learning dashboard...</span>
      
      <StaggerContainer className="w-full">
        <BentoGrid>
          {/* Hero Tile Skeleton */}
          <StaggerItem className="col-span-1 flex h-48 flex-col rounded-3xl border border-surface-border bg-surface p-6 md:col-span-2 lg:col-span-2 relative z-10">
            <Skeleton className="mb-4 h-8 w-1/3 rounded-lg" />
            <Skeleton className="h-4 w-1/4 rounded-md" />
            <div className="mt-auto flex items-center gap-4">
              <Skeleton className="h-12 w-24 rounded-xl" />
              <Skeleton className="h-12 w-32 rounded-xl" />
            </div>
          </StaggerItem>

          {/* Course Tile Skeletons */}
          {[1, 2, 3].map((i) => (
            <StaggerItem key={i} className="flex h-48 flex-col rounded-3xl border border-surface-border bg-surface p-6 relative z-10">
              <Skeleton className="mb-4 h-10 w-10 rounded-xl" />
              <Skeleton className="mb-2 h-6 w-3/4 rounded-md" />
              <Skeleton className="mb-4 h-4 w-1/2 rounded-md" />
              <Skeleton className="mt-auto h-2 w-full rounded-full" />
            </StaggerItem>
          ))}
        </BentoGrid>
      </StaggerContainer>
    </section>
  );
}