'use client';

import { motion } from 'framer-motion';

export default function Marquee() {
  const text = 'ZERO SUGAR ✦ 834MG ELECTROLYTES ✦ BOLD FLAVOR ✦ ';
  // Repeat the text so there's enough content to seamlessly loop
  const repeatedText = new Array(10).fill(text).join('');

  return (
    <div className="relative w-full py-4 bg-primeBlue overflow-hidden flex whitespace-nowrap z-20 shadow-lg shadow-primeBlue/20">
      <motion.div
        className="flex space-x-12"
        initial={{ x: 0 }}
        animate={{ x: '-50%' }}
        transition={{
          repeat: Infinity,
          ease: 'linear',
          duration: 30, // Adjust speed here
        }}
      >
        <span className="font-bebas text-3xl md:text-4xl text-white tracking-widest pl-12">
          {repeatedText}
        </span>
        <span className="font-bebas text-3xl md:text-4xl text-white tracking-widest">
          {repeatedText}
        </span>
      </motion.div>
    </div>
  );
}
