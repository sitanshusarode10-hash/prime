'use client';

import Navbar from '@/components/Navbar';
import CustomCursor from '@/components/CustomCursor';
import FinalCTA from '@/components/FinalCTA';
import { motion } from 'framer-motion';

const athletes = [
  { name: 'Arsenal FC', sport: 'Premier League', image: '⚽' },
  { name: 'Patrick Mahomes', sport: 'NFL', image: '🏈' },
  { name: 'Erling Haaland', sport: 'Premier League', image: '🥅' },
  { name: 'UFC', sport: 'Mixed Martial Arts', image: '🥊' },
  { name: 'LA Dodgers', sport: 'MLB', image: '⚾' },
  { name: 'Alisha Lehmann', sport: 'WSL', image: '🏃‍♀️' },
];

import StaggeredText from '@/components/StaggeredText';

export default function AthletesPage() {
  return (
    <main className="relative min-h-screen bg-black text-white selection:bg-primeBlue selection:text-white">
      <CustomCursor />
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 px-6 md:px-16 overflow-hidden">
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-white/50 font-inter text-sm md:text-base font-semibold tracking-[0.3em] uppercase mb-4"
          >
            Fueled By The Best
          </motion.p>
          <h1 className="font-bebas text-6xl md:text-8xl lg:text-9xl uppercase tracking-wider mb-6">
            <StaggeredText text="Our" delay={0.1} />{' '}
            <span className="text-primeBlue">
              <StaggeredText text="Roster" delay={0.3} />
            </span>
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed"
          >
            From the octagon to the pitch, Prime is the official hydration partner of the greatest athletes and organizations in the world.
          </motion.p>
        </div>
      </section>

      {/* Grid Section */}
      <section className="pb-32 px-6 md:px-16 relative z-10">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {athletes.map((athlete, i) => (
            <motion.div
              key={athlete.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 * i }}
              className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 hover:bg-zinc-800 transition-colors cursor-pointer group"
            >
              <div className="text-6xl mb-6 grayscale opacity-80 group-hover:grayscale-0 group-hover:scale-110 group-hover:opacity-100 transition-all duration-300">
                {athlete.image}
              </div>
              <h3 className="font-bebas text-3xl tracking-widest text-white mb-1 group-hover:text-primeBlue transition-colors">{athlete.name}</h3>
              <p className="font-inter text-xs tracking-widest uppercase text-gray-500 font-semibold">{athlete.sport}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <div className="invert">
        <FinalCTA />
      </div>
    </main>
  );
}
