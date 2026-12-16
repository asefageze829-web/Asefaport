
import { motion, useReducedMotion } from "motion/react";

function AnimatedBackground() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-0 overflow-hidden"
    >
      {/* TOP LEFT GLOW */}
      <motion.div
        animate={
          shouldReduceMotion
            ? {}
            : {
                x: [0, 40, 0],
                y: [0, 30, 0],
                scale: [1, 1.15, 1],
              }
        }
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]"
      />

      {/* CENTER RIGHT GLOW */}
      <motion.div
        animate={
          shouldReduceMotion
            ? {}
            : {
                x: [0, -50, 0],
                y: [0, 40, 0],
                scale: [1, 1.2, 1],
              }
        }
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute right-0 top-1/3 h-96 w-96 rounded-full bg-blue-500/10 blur-[130px]"
      />

      {/* BOTTOM GLOW */}
      <motion.div
        animate={
          shouldReduceMotion
            ? {}
            : {
                x: [0, 35, 0],
                y: [0, -35, 0],
              }
        }
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -bottom-40 left-1/3 h-96 w-96 rounded-full bg-cyan-400/10 blur-[130px]"
      />
    </div>
  );
}

export default AnimatedBackground;
