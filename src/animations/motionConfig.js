
// ==========================================
// GLOBAL MOTION CONFIGURATION
// ==========================================

// Professional easing curve
export const EASE = [0.22, 1, 0.36, 1];

// Default animation transition
export const DEFAULT_TRANSITION = {
  duration: 0.7,
  ease: EASE,
};

// Fast animation transition
export const FAST_TRANSITION = {
  duration: 0.35,
  ease: EASE,
};

// Slow animation transition
export const SLOW_TRANSITION = {
  duration: 1,
  ease: EASE,
};

// Scroll animation configuration
export const VIEWPORT_CONFIG = {
  once: true,
  amount: 0.2,
};

// Stagger animation configuration
export const STAGGER_CONFIG = {
  staggerChildren: 0.12,
  delayChildren: 0.1,
};

// Page transition configuration
export const PAGE_TRANSITION = {
  duration: 0.5,
  ease: EASE,
};
