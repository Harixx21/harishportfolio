import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * Minimal top scroll progress indicator with purple-to-electric-blue gradient.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 right-0 left-0 z-50 h-[2px] origin-left bg-gradient-to-r from-violet-500 via-blue-500 to-sky-400"
    />
  );
}
