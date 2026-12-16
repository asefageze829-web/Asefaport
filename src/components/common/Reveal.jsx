
import { motion, useReducedMotion } from "motion/react";

import {
  fadeUp,
  fadeDown,
  fadeLeft,
  fadeRight,
  scaleIn,
} from "../../animations/variants";

import { VIEWPORT_CONFIG } from "../../animations/motionConfig";

// ==========================================
// REUSABLE PROFESSIONAL REVEAL COMPONENT
// ==========================================

function Reveal({
  children,
  direction = "up",
  delay = 0,
  duration,
  once = true,
  amount = 0.2,
  className = "",
  distance,
}) {
  // Respect the user's reduced-motion preference
  const shouldReduceMotion = useReducedMotion();

  // Available animation directions
  const animations = {
    up: fadeUp,
    down: fadeDown,
    left: fadeLeft,
    right: fadeRight,
    scale: scaleIn,
  };

  // Select animation
  const selectedAnimation =
    animations[direction] || fadeUp;

  // Customize animation variants
  const customVariants = shouldReduceMotion
    ? {
        hidden: {
          opacity: 1,
        },
        visible: {
          opacity: 1,
          transition: {
            duration: 0,
          },
        },
      }
    : {
        hidden: {
          ...selectedAnimation.hidden,
          ...(distance !== undefined &&
          direction !== "scale"
            ? {
                x:
                  direction === "left"
                    ? distance
                    : direction === "right"
                      ? -distance
                      : 0,
                y:
                  direction === "up"
                    ? distance
                    : direction === "down"
                      ? -distance
                      : 0,
              }
            : {}),
        },

        visible: {
          ...selectedAnimation.visible,

          transition: {
            ...selectedAnimation.visible.transition,
            delay,
            ...(duration !== undefined
              ? { duration }
              : {}),
          },
        },
      };

  return (
    <motion.div
      variants={customVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{
        ...VIEWPORT_CONFIG,
        once,
        amount,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default Reveal;
