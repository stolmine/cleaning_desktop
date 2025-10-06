import { Variants } from 'framer-motion';

export const EASINGS = {
  fast: [0.4, 0.0, 0.2, 1] as const,
  standard: [0.4, 0.0, 0.2, 1] as const,
  emphasized: [0.0, 0.0, 0.2, 1] as const,
  spring: [0.34, 1.56, 0.64, 1] as const,
  smooth: [0.4, 0.0, 0.6, 1] as const,
};

export const DURATIONS = {
  fast: 0.15,
  standard: 0.25,
  emphasized: 0.3,
  spring: 0.4,
  smooth: 0.2,
};

export const taskCardVariants: Variants = {
  initial: { scale: 1, opacity: 1 },
  hover: {
    scale: 1.0,
    y: -2,
    transition: { duration: DURATIONS.fast, ease: EASINGS.fast }
  },
  tap: {
    scale: 0.98,
    transition: { duration: 0.1 }
  },
  completing: {
    scale: 0.95,
    transition: { duration: 0.1 }
  },
  completed: {
    scale: 1,
    opacity: 0.8,
    transition: { duration: DURATIONS.standard, ease: EASINGS.spring }
  }
};

export const modalVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.95,
    y: -10,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: DURATIONS.standard,
      ease: EASINGS.emphasized,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    y: -10,
    transition: {
      duration: DURATIONS.fast,
      ease: EASINGS.fast,
    },
  },
};

export const backdropVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: DURATIONS.smooth },
  },
  exit: {
    opacity: 0,
    transition: { duration: DURATIONS.smooth },
  },
};

export const pageTransitionVariants: Variants = {
  initial: {
    opacity: 0,
    x: 20,
  },
  animate: {
    opacity: 1,
    x: 0,
    transition: {
      duration: DURATIONS.emphasized,
      ease: EASINGS.emphasized,
    },
  },
  exit: {
    opacity: 0,
    x: -20,
    transition: {
      duration: DURATIONS.emphasized,
      ease: EASINGS.emphasized,
    },
  },
};

export const viewSwitchVariants: Variants = {
  initial: {
    opacity: 0,
    scale: 0.98,
  },
  animate: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: DURATIONS.standard,
      ease: EASINGS.standard,
    },
  },
  exit: {
    opacity: 0,
    scale: 1.02,
    transition: {
      duration: DURATIONS.standard,
      ease: EASINGS.standard,
    },
  },
};

export const listItemVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.05,
      duration: DURATIONS.fast,
      ease: EASINGS.fast,
    },
  }),
};

export const progressBarVariants: Variants = {
  initial: { width: 0 },
  animate: (percentage: number) => ({
    width: `${percentage}%`,
    transition: {
      duration: DURATIONS.smooth,
      ease: EASINGS.smooth,
    },
  }),
};

export const confettiParticleConfig = {
  colors: ['#3b82f6', '#8b5cf6', '#059669', '#f59e0b', '#ef4444'],
  particleCount: 50,
  spread: 60,
  startVelocity: 45,
  decay: 0.9,
  gravity: 1,
};

export function animatePointsIncrement(
  from: number,
  to: number,
  duration: number,
  callback: (value: number) => void
): void {
  const start = performance.now();
  const delta = to - from;

  const animate = (currentTime: number) => {
    const elapsed = currentTime - start;
    const progress = Math.min(elapsed / duration, 1);

    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(from + (delta * eased));

    callback(current);

    if (progress < 1) {
      requestAnimationFrame(animate);
    }
  };

  requestAnimationFrame(animate);
}
