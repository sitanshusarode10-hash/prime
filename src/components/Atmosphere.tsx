'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  blur: number;
}

export default function Atmosphere() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const generateParticles = () => {
      const p: Particle[] = [];
      // Generate 25 subtle particles tracking across the screen
      for (let i = 0; i < 25; i++) {
        p.push({
          id: i,
          x: Math.random() * 100, // random x vw
          y: Math.random() * 100 + 100, // start randomly below viewport
          size: Math.random() * 10 + 2, // 2px to 12px
          duration: Math.random() * 20 + 20, // 20s to 40s float to top
          delay: Math.random() * -30, // random delay so they are scattered instantly
          blur: Math.random() * 4 + 1, // 1px to 5px blur for depth of field
        });
      }
      setParticles(p);
    };

    generateParticles();
  }, []);

  // Use a stable, fixed position container behind the content sections but above the hero video
  return (
    <div className="fixed inset-0 z-[5] pointer-events-none overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-blue-100 opacity-30"
          style={{
            left: `${p.x}vw`,
            width: p.size,
            height: p.size,
            filter: `blur(${p.blur}px)`,
          }}
          initial={{ top: `${p.y}vh` }}
          animate={{
            top: '-20vh',
            x: ['-5vw', '5vw', '-5vw'], // Subtle horizontal drift
          }}
          transition={{
            top: {
              duration: p.duration,
              repeat: Infinity,
              ease: 'linear',
              delay: p.delay,
            },
            x: {
              duration: p.duration * 0.5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: p.delay,
            },
          }}
        />
      ))}
    </div>
  );
}
