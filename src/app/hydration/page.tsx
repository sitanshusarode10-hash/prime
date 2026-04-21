'use client';

import Navbar from '@/components/Navbar';
import CustomCursor from '@/components/CustomCursor';
import FinalCTA from '@/components/FinalCTA';
import { motion } from 'framer-motion';

import StaggeredText from '@/components/StaggeredText';

export default function HydrationPage() {
  return (
    <main className="relative min-h-screen bg-black text-white selection:bg-primeBlue selection:text-white">
      <CustomCursor />
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 px-6 md:px-16 overflow-hidden">
        {/* Glow effect */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-primeBlue/20 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10 flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-primeBlue font-inter text-sm md:text-base font-semibold tracking-[0.3em] uppercase mb-4"
            >
              10% Coconut Water
            </motion.p>
            <h1 className="font-bebas text-6xl md:text-8xl lg:text-9xl uppercase tracking-wider mb-6 leading-[0.85]">
              <StaggeredText text="Pure" delay={0.1} /> <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primeBlue to-blue-300">
                <StaggeredText text="Hydration" delay={0.3} />
              </span>
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-gray-400 text-lg md:text-xl max-w-lg leading-relaxed mb-10"
            >
              Engineered from the ground up to replenish what you lose. With 834mg of perfectly balanced electrolytes and a premium coconut water base, hydration has never felt this good.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="grid grid-cols-2 gap-8 border-t border-white/10 pt-8"
            >
              <div>
                <h3 className="font-bebas text-5xl mb-1 text-white">834<span className="text-2xl text-primeBlue">mg</span></h3>
                <p className="text-xs tracking-widest text-gray-500 uppercase font-semibold">Electrolyte Blend</p>
              </div>
              <div>
                <h3 className="font-bebas text-5xl mb-1 text-white">0<span className="text-2xl text-primeBlue">g</span></h3>
                <p className="text-xs tracking-widest text-gray-500 uppercase font-semibold">Added Sugar</p>
              </div>
              <div>
                <h3 className="font-bebas text-5xl mb-1 text-white">10<span className="text-2xl text-primeBlue">%</span></h3>
                <p className="text-xs tracking-widest text-gray-500 uppercase font-semibold">Coconut Water</p>
              </div>
              <div>
                <h3 className="font-bebas text-5xl mb-1 text-white">20<span className="text-2xl text-primeBlue">kCal</span></h3>
                <p className="text-xs tracking-widest text-gray-500 uppercase font-semibold">Per Bottle</p>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ type: 'spring', duration: 1.5, delay: 0.2 }}
            className="flex-1 relative"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10" />
            <img 
              src="/images/prime-bottle-static.png?v=2" 
              alt="Hydration Bottle" 
              className="w-full h-auto max-h-[800px] object-contain drop-shadow-[0_0_80px_rgba(0,114,188,0.4)]"
            />
          </motion.div>
        </div>
      </section>

      {/* Science Section */}
      <section className="py-24 px-6 md:px-16 bg-zinc-950 relative">
        <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-bebas text-4xl md:text-6xl tracking-widest mb-6">The Science Behind the Swig</h2>
            <p className="text-gray-400 text-lg md:text-xl leading-relaxed">
              When you sweat, you lose more than just water. Prime's hydration formula focuses on the critical balance of Potassium and Sodium to ensure cellular absorption happens efficiently. By dropping the sugar content to zero, we eliminated the crash associated with traditional sports drinks.
            </p>
        </div>
      </section>

      <div className="invert">
        <FinalCTA />
      </div>
    </main>
  );
}
