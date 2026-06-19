import { createClient } from '@/lib/supabase/server';
import { BentoGrid } from '@/components/layout/BentoGrid';
import { HeroTile } from '@/components/dashboard/HeroTile';
import { CourseTile } from '@/components/dashboard/CourseTile';
import { ActivityTile } from '@/components/dashboard/ActivityTile';
import { cookies } from 'next/headers'; 

// Ensure this page is dynamically rendered to fetch fresh data
export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  const cookieStore = await cookies()
  const supabase = createClient(cookieStore)

  // Fetch data securely on the server
  const { data:courses, error } = await supabase
  .from('courses')
  .select();

  if (error) {
  console.error('Supabase Error:', error);

  return (
    <div className="flex items-center justify-center h-screen text-red-500">
      Failed to load courses: {error.message}
    </div>
  );
}

  return (
    <section className="flex flex-col gap-6">
      <header className="mb-4">
        <h2 className="text-2xl font-bold text-white">Overview</h2>
        <p className="text-sm text-gray-400">Track your progress and activity.</p>
      </header>

      <BentoGrid>
        {/* Delay 0 */}
        <HeroTile delay={0} />

        {/* Dynamic Course Tiles - Staggered Delays starting at 1 */}
        {courses?.length ? (
          courses.map((course, index) => (
            <CourseTile key={course.id} course={course} delay={index + 1} />
          ))
        ) : (
          <div className="col-span-1 flex h-48 items-center justify-center rounded-3xl border border-dashed border-surface-border bg-surface/50 text-gray-500 md:col-span-2">
            No active courses found.
          </div>
        )}

        {/* Delay after courses */}
        <ActivityTile delay={(courses?.length || 0) + 1} />
      </BentoGrid>
    </section>
  );
}