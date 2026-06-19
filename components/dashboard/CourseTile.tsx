import Link from 'next/link';
import * as Icons from 'lucide-react';
import { BentoCard } from '@/components/ui/BentoCard';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Course } from '@/types';

interface CourseTileProps {
  course: Course;
  delay: number;
}

export function CourseTile({ course, delay }: CourseTileProps) {
  const Icon = (Icons[course.icon_name as keyof typeof Icons] ?? Icons.LayoutDashboard) as typeof Icons.LayoutDashboard;

  return (
    <BentoCard delay={delay} className="justify-between">
      <Link href={`/courses/${course.id}`} aria-label={`Open course ${course.title}`} className="group block w-full text-left">
        <div className="flex items-start justify-between">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-surface-hover text-gray-300 transition-colors group-hover:bg-primary/20 group-hover:text-primary">
            <Icon className="h-5 w-5" />
          </div>
          <span className="text-sm font-medium text-gray-500">{course.progress}%</span>
        </div>

        <div className="mt-6">
          <h3 className="mb-4 text-lg font-semibold text-white line-clamp-2">{course.title}</h3>
          <ProgressBar progress={course.progress} />
        </div>
      </Link>
    </BentoCard>
  );
}