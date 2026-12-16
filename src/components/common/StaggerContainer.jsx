
import { motion } from "motion/react";

import {
  advancedStaggerContainer,
  advancedStaggerItem,
} from "../../animations/variants";

function StaggerContainer({
  children,
  className = "",
  stagger = 0.15,
  delay = 0.2,
  once = true,
}) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.15 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
}) {
  return (
    <motion.div
      variants={advancedStaggerItem}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default StaggerContainer;
