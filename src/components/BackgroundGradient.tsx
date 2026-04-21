'use client';

import { useScroll, useTransform, motion } from 'framer-motion';

export default function BackgroundGradient() {
  const { scrollYProgress } = useScroll();

  // Transition from black (hero) to light (#FBF6F6) for content sections
  const bg = useTransform(
    scrollYProgress,
    [0, 0.08, 0.15, 1],
    ['#000000', '#000000', '#FBF6F6', '#FBF6F6']
  );

  return (
    <motion.div
      className="fixed inset-0 z-0"
      style={{ backgroundColor: bg }}
    />
  );
}
