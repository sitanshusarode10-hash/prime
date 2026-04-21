'use client';

import { motion, useScroll, useTransform } from 'framer-motion';

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const background = useTransform(
    scrollYProgress,
    [0, 1],
    ['#0072BC', '#E31C23'] // Shifts from Prime Blue to Prime Red as you scroll down
  );

  return (
    <div className="fixed top-0 right-0 bottom-0 w-1.5 z-[999] bg-white/10 overflow-hidden mix-blend-exclusion">
      <motion.div
        className="w-full origin-top"
        style={{
          scaleY: scrollYProgress,
          background,
          boxShadow: '0 0 10px rgba(255,255,255,0.5)',
        }}
      />
    </div>
  );
}
