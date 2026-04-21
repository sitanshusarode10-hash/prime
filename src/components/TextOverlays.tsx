'use client';

import { useEffect, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { product } from '@/data/product';

export default function TextOverlays() {
  // These now appear over the POST-SEQUENCE content sections
  // during scroll, not during the hero auto-play
  const { scrollYProgress } = useScroll();

  const sections = product.storySections;

  // Timings mapped to scroll through the page content
  const timings = [
    { fadeIn: 0.0, hold: 0.04, fadeOut: 0.10 },
    { fadeIn: 0.12, hold: 0.16, fadeOut: 0.22 },
    { fadeIn: 0.24, hold: 0.28, fadeOut: 0.34 },
    { fadeIn: 0.36, hold: 0.40, fadeOut: 0.48 },
  ];

  return (
    <>
      {sections.map((text, i) => (
        <TextSection
          key={i}
          text={text}
          index={i}
          scrollYProgress={scrollYProgress}
          timing={timings[i]}
        />
      ))}
    </>
  );
}

function TextSection({
  text,
  index,
  scrollYProgress,
  timing,
}: {
  text: string;
  index: number;
  scrollYProgress: ReturnType<typeof useScroll>['scrollYProgress'];
  timing: { fadeIn: number; hold: number; fadeOut: number };
}) {
  const opacity = useTransform(
    scrollYProgress,
    [timing.fadeIn, timing.hold, timing.hold + 0.015, timing.fadeOut],
    [0, 1, 1, 0]
  );

  const y = useTransform(
    scrollYProgress,
    [timing.fadeIn, timing.hold, timing.fadeOut],
    [60, 0, -40]
  );

  const scale = useTransform(
    scrollYProgress,
    [timing.fadeIn, timing.hold, timing.fadeOut],
    [0.88, 1, 1.06]
  );

  const accentColors = ['#0072BC', '#E31C23', '#0072BC', '#E31C23'];

  return (
    <motion.div
      className="fixed inset-0 z-10 flex items-center justify-center text-center px-6 pointer-events-none"
      style={{ opacity, y, scale }}
    >
      <div className="flex flex-col items-center gap-5">
        <motion.div
          className="w-10 h-[2px] rounded-full"
          style={{
            background: accentColors[index],
            opacity,
            boxShadow: `0 0 25px ${accentColors[index]}`,
          }}
        />

        <h2
          className="font-bebas text-6xl sm:text-7xl md:text-[9rem] lg:text-[11rem] font-black uppercase text-white tracking-wider leading-[0.85] max-w-[90vw]"
          style={{
            textShadow:
              '0 0 80px rgba(0,0,0,0.9), 0 4px 30px rgba(0,0,0,0.6), 0 0 150px rgba(0,114,188,0.15)',
          }}
        >
          {text}
        </h2>

        <motion.div
          className="w-20 h-[1px] rounded-full"
          style={{
            background: `linear-gradient(90deg, transparent, ${accentColors[index]}, transparent)`,
            opacity,
          }}
        />
      </div>
    </motion.div>
  );
}
