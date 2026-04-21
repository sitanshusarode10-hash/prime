'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { product } from '@/data/product';

import MagneticButton from '@/components/MagneticButton';

export default function FinalCTA() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      ref={ref}
      className="relative z-10 min-h-screen flex items-center py-24 px-6 md:px-16"
      style={{ background: '#FBF6F6' }}
    >
      <div className="max-w-6xl mx-auto w-full">
        {/* Text + button on RIGHT side (bottle is on LEFT) */}
        <div className="flex flex-col md:items-end md:ml-auto md:max-w-[55%]">
          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-primeRed font-inter text-xs font-semibold tracking-[0.3em] uppercase mb-3"
          >
            THE ULTIMATE FREEZE
          </motion.p>

          {/* Title */}
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="font-bebas text-4xl md:text-6xl lg:text-7xl text-gray-900 uppercase tracking-wider mb-4 text-right"
          >
            {product.assets.finalTagline}
          </motion.h2>

          {/* Accent divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-16 h-[2px] mb-5 origin-right self-end"
            style={{ background: 'linear-gradient(90deg, #0072BC, #E31C23)' }}
          />

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="text-gray-600 text-base md:text-lg max-w-md leading-relaxed mb-8 text-right"
          >
            Fuel your performance with 834mg electrolytes, 250mg BCAAs, and 10% coconut water. Zero sugar. Maximum hydration.
          </motion.p>

          {/* Buy Now Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="self-end"
          >
            <MagneticButton>
              <button className="bg-gray-900 text-white font-bebas text-xl tracking-[0.15em] px-12 py-4 rounded-full hover:bg-black hover:scale-105 active:scale-95 transition-all duration-200 shadow-lg shadow-gray-900/20">
                BUY NOW — {product.price}
              </button>
            </MagneticButton>
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-6 left-0 right-0 text-center">
        <p className="text-gray-400 text-[10px] tracking-[0.3em] uppercase font-medium">
          © 2024 Prime Hydration — All Rights Reserved
        </p>
      </div>
    </section>
  );
}
