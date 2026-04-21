'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { product } from '@/data/product';

export default function TravelingBottle() {
  const { scrollYProgress } = useScroll();

  // Bottle starts from RIGHT edge, stays right for section 1,
  // moves smoothly to LEFT for section 2, then to LEFT for final section
  // Section layout: hero(0-~0.1) → section1(~0.1-0.4) → section2(~0.4-0.7) → final(~0.7-1.0)

  const opacity = useTransform(
    scrollYProgress,
    [-0.01, 0.04, 0.12, 0.92, 0.98],
    [0, 1, 1, 1, 0]
  );

  // Starts from CENTER matching video -> RIGHT (section 1) -> LEFT (section 2) -> LEFT (final)
  const x = useTransform(
    scrollYProgress,
    [0, 0.15, 0.35, 0.42, 0.65, 0.72, 0.90],
    ['0%', '24%', '24%', '-26%', '-26%', '-24%', '-24%']
  );

  // Starts tilted matching video -> settles to gentle rotation
  const rotate = useTransform(
    scrollYProgress,
    [0, 0.15, 0.30, 0.42, 0.60, 0.72, 0.90],
    [12, 2, 2, -3, -2, 2, 0]
  );

  // Starts massively scaled matching video -> shrinks properly for text sections
  const scale = useTransform(
    scrollYProgress,
    [0, 0.15, 0.40, 0.55, 0.75, 0.90],
    [1.8, 0.88, 0.90, 0.88, 0.90, 0.92]
  );

  // Starts slightly offset -> subtle float
  const y = useTransform(
    scrollYProgress,
    [0, 0.15, 0.35, 0.50, 0.65, 0.80, 0.90],
    ['30%', '-3%', '2%', '-2%', '3%', '-2%', '0%']
  );

  return (
    <motion.div
      className="fixed inset-0 z-20 pointer-events-none flex items-center justify-center"
      style={{ opacity }}
    >
      <motion.div
        className="relative"
        style={{ x, y, rotate, scale }}
        transition={{ type: 'spring', stiffness: 50, damping: 20 }}
      >

        <img
          src={product.assets.staticBottle}
          alt="Prime Ice Pop Bottle"
          className="h-[45vh] max-h-[450px] w-auto object-contain relative z-10"
          style={{
            filter: 'drop-shadow(0 15px 40px rgba(0,0,0,0.15))',
          }}
        />
      </motion.div>
    </motion.div>
  );
}
