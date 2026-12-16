
import {
  EASE,
  STAGGER_CONFIG,
} from "./motionConfig";

// ==========================================
// 1. FADE UP
// ==========================================

export const fadeUp = {
  hidden: {
    opacity: 0,
    y: 40,
  },

  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: EASE,
    },
  },
};

// ==========================================
// 2. FADE DOWN
// ==========================================

export const fadeDown = {
  hidden: {
    opacity: 0,
    y: -40,
  },

  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: EASE,
    },
  },
};

// ==========================================
// 3. FADE LEFT
// ==========================================

export const fadeLeft = {
  hidden: {
    opacity: 0,
    x: -50,
  },

  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.7,
      ease: EASE,
    },
  },
};

// ==========================================
// 4. FADE RIGHT
// ==========================================

export const fadeRight = {
  hidden: {
    opacity: 0,
    x: 50,
  },

  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.7,
      ease: EASE,
    },
  },
};

// ==========================================
// 5. SCALE IN
// ==========================================

export const scaleIn = {
  hidden: {
    opacity: 0,
    scale: 0.85,
  },

  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: EASE,
    },
  },
};

// ==========================================
// 6. ZOOM IN
// ==========================================

export const zoomIn = {
  hidden: {
    opacity: 0,
    scale: 0.7,
  },

  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: EASE,
    },
  },
};

// ==========================================
// 7. STAGGER CONTAINER
// ==========================================

export const staggerContainer = {
  hidden: {
    opacity: 1,
  },

  visible: {
    opacity: 1,
    transition: {
      ...STAGGER_CONFIG,
    },
  },
};

// ==========================================
// 8. STAGGER ITEM
// ==========================================

export const staggerItem = {
  hidden: {
    opacity: 0,
    y: 30,
  },

  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: EASE,
    },
  },
};

// ==========================================
// 9. ADVANCED STAGGER CONTAINER
// ==========================================

export const advancedStaggerContainer = {
  hidden: {
    opacity: 1,
  },

  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

// ==========================================
// 10. ADVANCED STAGGER ITEM
// ==========================================

export const advancedStaggerItem = {
  hidden: {
    opacity: 0,
    y: 35,
    scale: 0.96,
  },

  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.65,
      ease: EASE,
    },
  },
};

// ==========================================
// 11. PAGE TRANSITIONS
// ==========================================

export const pageVariants = {
  initial: {
    opacity: 0,
    y: 15,
  },

  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: EASE,
    },
  },

  exit: {
    opacity: 0,
    y: -15,
    transition: {
      duration: 0.3,
      ease: EASE,
    },
  },
};
