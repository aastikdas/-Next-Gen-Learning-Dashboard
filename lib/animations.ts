import { FRAMER_PHYSICS } from '@/constants';

export const bentoCardVariants = {
  hidden: { 
    opacity: 0, 
    y: 20 
  },
  visible: (customDelay: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: customDelay * 0.1,
      ...FRAMER_PHYSICS.spring
    }
  }),
  hover: {
    scale: 1.02,
    transition: FRAMER_PHYSICS.spring
  }
};

export const progressBarVariants = {
  hidden: { width: 0 },
  visible: (progress: number) => ({
    width: `${progress}%`,
    transition: {
      duration: 1,
      ease: "easeOut"
    }
  })
};