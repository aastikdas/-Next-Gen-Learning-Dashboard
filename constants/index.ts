export const FRAMER_PHYSICS = {
  spring: {
    type: 'spring',
    stiffness: 300,
    damping: 20,
  },
} as const;

export const NAVIGATION_ITEMS = [
  { name: 'Dashboard', icon: 'Home', href: '/' },
  { name: 'Courses', icon: 'BookOpen', href: '/courses' },
  { name: 'Activity', icon: 'Activity', href: '/activity' },
  { name: 'Settings', icon: 'Settings', href: '/settings' },
];