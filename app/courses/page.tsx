import { createClient } from '@/lib/supabase/server';
import { BentoGrid } from '@/components/layout/BentoGrid';
import { CourseTile } from '@/components/dashboard/CourseTile';

export const dynamic = 'force-dynamic';

export default async function CoursesPage() {
  const supabase = createClient();

  const { data: courses, error } = await supabase
    .from('courses')
    .select();

  if (error) {
    return (
      <div className="text-red-400">
        Failed to load courses
      </div>
    );
  }

  return (
    <section className="flex flex-col gap-6">
      <header>
        <h2 className="text-2xl font-bold text-white">
          Courses
        </h2>
        <p className="text-gray-400">
          Continue your learning journey.
        </p>
      </header>

      <BentoGrid>
        {courses?.map((course, index) => (
          <CourseTile
            key={course.id}
            course={course}
            delay={index}
          />
        ))}
      </BentoGrid>
    </section>
  );
}