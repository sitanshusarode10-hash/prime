'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { product } from '@/data/product';

import { useMotionValue, useTransform, useSpring, useScroll } from 'framer-motion';

function StatCard({ value, label, index }: { value: string; label: string; index: number }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['7.5deg', '-7.5deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-7.5deg', '7.5deg']);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set(mouseX / width - 0.5);
    y.set(mouseY / height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      className="relative bg-white border border-gray-100 rounded-2xl p-5 text-center shadow-lg transition-shadow duration-300 overflow-hidden cursor-pointer group"
    >
      {/* Glare effect */}
      <motion.div
        className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.8), transparent 50%)',
          x: useTransform(mouseXSpring, [-0.5, 0.5], ['-50%', '50%']),
          y: useTransform(mouseYSpring, [-0.5, 0.5], ['-50%', '50%']),
        }}
      />
      <div className="relative z-10" style={{ transform: 'translateZ(20px)' }}>
        <div className="font-bebas text-4xl md:text-5xl text-gray-900 tracking-wider mb-1 drop-shadow-sm">
          {value}
        </div>
        <div className="text-gray-500 text-[11px] font-semibold uppercase tracking-[0.15em]">
          {label}
        </div>
      </div>
    </motion.div>
  );
}

function ContentSection({
  section,
  index,
}: {
  section: (typeof product.postSequenceSections)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });

  // Parallax for the massive watermark
  const y = useTransform(scrollYProgress, [0, 1], ['-15%', '15%']);

  // index 0 = text LEFT, bottle RIGHT
  // index 1 = text RIGHT, bottle LEFT
  const isTextLeft = index % 2 === 0;

  return (
    <section
      id={section.id}
      ref={ref}
      className="relative min-h-screen flex items-center py-24 px-6 md:px-16 overflow-hidden"
      style={{ background: '#FBF6F6' }}
    >
      {/* 1. Premium Dot Grid Pattern */}
      <div 
        className="absolute inset-0 pointer-events-none z-0 opacity-40 mix-blend-multiply"
        style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, rgba(0,0,0,0.1) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}
      />

      {/* 2. Abstract Blurred Glows */}
      <div className={`absolute w-[800px] h-[800px] rounded-full blur-[120px] mix-blend-multiply opacity-[0.04] pointer-events-none z-0 ${isTextLeft ? 'bg-primeBlue bottom-[-20%] left-[-10%]' : 'bg-primeBlue top-[-20%] right-[-10%]'}`} />
      <div className={`absolute w-[800px] h-[800px] rounded-full blur-[120px] mix-blend-multiply opacity-[0.04] pointer-events-none z-0 ${isTextLeft ? 'bg-primeRed top-[-20%] right-[-10%]' : 'bg-primeRed bottom-[-20%] left-[-10%]'}`} />

      {/* 3. Massive Parallax Watermark text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 overflow-hidden">
        <motion.h2 
          style={{ y }}
          className="font-bebas text-[18rem] md:text-[28rem] lg:text-[38rem] leading-none text-black/[0.02] tracking-widest whitespace-nowrap select-none"
        >
          {index === 0 ? 'HYDRATE' : 'RECOVER'}
        </motion.h2>
      </div>

      <div className="max-w-6xl mx-auto w-full relative z-10">
        {/* Two-column layout: text takes one side, bottle space on other */}
        <div className={`flex flex-col ${isTextLeft ? 'md:items-start md:max-w-[55%]' : 'md:items-end md:ml-auto md:max-w-[55%]'}`}>
          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, x: isTextLeft ? -20 : 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-primeBlue font-inter text-xs font-semibold tracking-[0.3em] uppercase mb-3 drop-shadow-sm"
          >
            {section.subtitle}
          </motion.p>

          {/* Title */}
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className={`font-bebas text-4xl md:text-6xl lg:text-7xl text-gray-900 uppercase tracking-wider mb-4 drop-shadow-sm ${
              isTextLeft ? 'text-left' : 'text-right'
            }`}
          >
            {section.title}
          </motion.h2>

          {/* Accent divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className={`w-16 h-[2px] mb-5 shadow-[0_0_10px_rgba(0,114,188,0.3)] ${isTextLeft ? 'origin-left' : 'origin-right self-end'}`}
            style={{ background: 'linear-gradient(90deg, #0072BC, #E31C23)' }}
          />

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.25 }}
            className={`text-gray-600 text-base md:text-lg max-w-md leading-relaxed mb-10 font-medium ${
              isTextLeft ? 'text-left' : 'text-right'
            }`}
          >
            {section.description}
          </motion.p>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-3 w-full max-w-sm">
            {section.stats.map((stat, i) => (
              <StatCard key={i} value={stat.value} label={stat.label} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function PostSequenceContent() {
  return (
    <div className="relative z-10">
      {product.postSequenceSections.map((section, index) => (
        <ContentSection key={section.id} section={section} index={index} />
      ))}
    </div>
  );
}
