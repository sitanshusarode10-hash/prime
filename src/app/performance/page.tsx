'use client';

import Navbar from '@/components/Navbar';
import CustomCursor from '@/components/CustomCursor';
import FinalCTA from '@/components/FinalCTA';
import { motion } from 'framer-motion';

import StaggeredText from '@/components/StaggeredText';

export default function PerformancePage() {
  return (
    <main className="relative min-h-screen bg-black text-white selection:bg-primeRed selection:text-white">
      <CustomCursor />
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 px-6 md:px-16 overflow-hidden">
        {/* Glow effect */}
        <div className="absolute bottom-0 right-0 w-[800px] h-[800px] bg-primeRed/20 blur-[150px] rounded-full pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10 flex flex-col md:flex-row-reverse items-center gap-16">
          <div className="flex-1 text-right">
            <motion.p
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="text-primeRed font-inter text-sm md:text-base font-semibold tracking-[0.3em] uppercase mb-4"
            >
              Ultimate Recovery
            </motion.p>
            <h1 className="font-bebas text-6xl md:text-8xl lg:text-9xl uppercase tracking-wider mb-6 leading-[0.85] text-right">
              <StaggeredText text="Peak" delay={0.1} /> <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-l from-primeRed to-red-400">
                <StaggeredText text="Performance" delay={0.3} />
              </span>
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-gray-400 text-lg md:text-xl max-w-lg leading-relaxed mb-10 ml-auto"
            >
              Rebuild exactly what you break down. Loaded with 250mg of BCAAs, our formula is designed to kickstart muscle recovery before you even leave the gym.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="grid grid-cols-2 gap-8 border-t border-white/10 pt-8"
            >
               <div>
                <h3 className="font-bebas text-5xl mb-1 text-white">250<span className="text-2xl text-primeRed">mg</span></h3>
                <p className="text-xs tracking-widest text-gray-500 uppercase font-semibold">BCAAs</p>
              </div>
              <div>
                <h3 className="font-bebas text-5xl mb-1 text-white">B<span className="text-2xl text-primeRed"> Vitamins</span></h3>
                <p className="text-xs tracking-widest text-gray-500 uppercase font-semibold">B6 & B12</p>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ type: 'spring', duration: 1.5, delay: 0.2 }}
            className="flex-1 relative"
          >
            <img 
              src="/images/prime-bottle-static.png?v=2" 
              alt="Performance Bottle" 
              className="w-full h-auto max-h-[800px] object-contain drop-shadow-[0_0_80px_rgba(227,28,35,0.4)]"
            />
          </motion.div>
        </div>
      </section>

      <div className="invert">
        <FinalCTA />
      </div>
    </main>
  );
}
