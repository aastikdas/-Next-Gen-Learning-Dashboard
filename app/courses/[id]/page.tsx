import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Atom, Database, Layers, Sparkles } from 'lucide-react';
import { BentoCard } from '@/components/ui/BentoCard';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { createClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

const ICONS = {
  Atom,
  Sparkles,
  Database,
  Layers,
} as const;

export default async function CourseDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const supabase = createClient();

  const { data: course, error } = await supabase
    .from('courses')
    .select('id,title,progress,icon_name,created_at')
    .eq('id', params.id)
    .maybeSingle();

  if (error) {
    throw new Error('Failed to fetch course details from Supabase');
  }

  if (!course) {
    notFound();
  }

  const Icon = ICONS[course.icon_name as keyof typeof ICONS] ?? Database;

  return (
    <section className="flex flex-col gap-6">
      <div>
        <Link href="/courses" className="mb-3 inline-flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-white">
          <ArrowLeft className="h-4 w-4" />
          Back to courses
        </Link>
        <h1 className="text-3xl font-bold tracking-tight text-white">{course.title}</h1>
        <p className="mt-2 text-sm text-gray-400">Course details and progress overview.</p>
      </div>

      <BentoCard className="gap-8 lg:flex-row lg:items-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/15 text-primary ring-1 ring-primary/20">
          <Icon className="h-8 w-8" />
        </div>

        <div className="flex-1 space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm text-gray-400">Progress</p>
              <p className="text-2xl font-semibold text-white">{course.progress}%</p>
            </div>
            <p className="text-sm text-gray-500">
              {course.created_at ? new Date(course.created_at).toLocaleDateString() : 'No date available'}
            </p>
          </div>

          <ProgressBar progress={course.progress} />

          <p className="max-w-2xl text-sm leading-6 text-gray-300">
            This detail page is wired to the live Supabase row for the course, so the tile now has a real destination instead of a dead button.
          </p>
        </div>
      </BentoCard>
    </section>
  );
}