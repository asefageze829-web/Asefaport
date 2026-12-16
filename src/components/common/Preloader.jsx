
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const duration = shouldReduceMotion ? 100 : 1400;
    const intervalTime = 20;
    const increment = 100 / (duration / intervalTime);

    const timer = setInterval(() => {
      setProgress((previous) => {
        const next = Math.min(previous + increment, 100);

        if (next >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 200);
        }

        return next;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [onComplete, shouldReduceMotion]);

  return (
    <AnimatePresence>
      {progress < 100 && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#080e1b]"
        >
          <div className="w-full max-w-sm px-8 text-center">

            {/* LOGO */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8"
            >
              <h1 className="heading-font text-4xl font-extrabold text-white">
                Asefa <span className="text-brand">Geze</span>
              </h1>

              <p className="mt-3 text-sm tracking-[0.25em] text-slate-400">
                FRONTEND DEVELOPER
              </p>
            </motion.div>

            {/* LOADING CIRCLE */}
            <div className="relative mx-auto mb-8 flex h-20 w-20 items-center justify-center">

              <motion.div
                animate={
                  shouldReduceMotion ? {} : { rotate: 360 }
                }
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute inset-0 rounded-full border-2 border-white/10 border-t-brand"
              />

              <span className="text-lg font-bold text-brand">
                {Math.round(progress)}%
              </span>
            </div>

            {/* PROGRESS BAR */}
            <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full bg-brand shadow-lg shadow-cyan-500/40"
                style={{ width: `${progress}%` }}
              />
            </div>

            <p className="mt-5 text-xs tracking-widest text-slate-500">
              PREPARING YOUR EXPERIENCE...
            </p>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default Preloader;
