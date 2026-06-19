import { Database } from './database.types';

export type Course = Database['public']['Tables']['courses']['Row'];

export interface BentoCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export interface SidebarItemType {
  name: string;
  icon: string;
  href: string;
}