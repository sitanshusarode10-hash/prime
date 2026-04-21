'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';
import { product } from '@/data/product';

import MagneticButton from '@/components/MagneticButton';

export default function Navbar() {
  const { scrollYProgress } = useScroll();
  const bgOpacity = useTransform(scrollYProgress, [0, 0.05], [0, 1]);
  const [visible, setVisible] = useState(false);

  // Navbar slides in after the hero starts playing
  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  const navLinks = ['Hydration', 'Performance', 'Athletes'];

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="fixed top-0 left-0 right-0 z-[100] px-6 md:px-10 py-4 flex items-center justify-between pointer-events-none"
        >
          {/* pointer-events-none on nav wrapper so custom cursor works on the background, pointer-events-auto on elements */}
          <motion.div
            className="absolute inset-0 border-b border-white/[0.06] pointer-events-auto"
            style={{
              opacity: bgOpacity,
              background: 'linear-gradient(180deg, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.2) 100%)',
              backdropFilter: 'blur(24px)',
              WebkitBackdropFilter: 'blur(24px)',
            }}
          />

          {/* Logo linking to home */}
          <Link href="/" className="relative z-10 flex items-center gap-3 cursor-pointer pointer-events-auto">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primeBlue via-blue-400 to-primeRed flex items-center justify-center shadow-lg shadow-primeBlue/20">
              <span className="text-white font-bebas text-base tracking-wider">P</span>
            </div>
            <div className="flex flex-col">
              <span className="font-bebas text-white text-xl tracking-[0.2em] uppercase leading-none">
                Prime
              </span>
              <span className="text-[9px] text-white/40 tracking-[0.4em] uppercase font-medium">
                Ice Pop
              </span>
            </div>
          </Link>

          {/* Nav Links */}
          <div className="relative z-10 hidden md:flex items-center gap-1 pointer-events-auto">
            {navLinks.map((link) => (
               <MagneticButton key={link}>
                <Link
                  href={`/${link.toLowerCase()}`}
                  className="relative px-5 py-2 text-sm font-medium tracking-wide rounded-full text-white/60 hover:text-white transition-colors duration-300 inline-block"
                >
                  {link}
                </Link>
              </MagneticButton>
            ))}
          </div>

          {/* CTA Button */}
          <div className="relative z-10 pointer-events-auto">
            <MagneticButton>
              <button className="bg-white text-black font-bebas text-base tracking-wider px-7 py-2.5 rounded-full shadow-lg shadow-white/10 hover:shadow-white/25 hover:scale-105 active:scale-95 transition-all duration-200">
                {product.price} — BUY NOW
              </button>
            </MagneticButton>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
