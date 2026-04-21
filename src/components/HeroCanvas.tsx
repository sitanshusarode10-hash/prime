'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function HeroCanvas() {
  const [videoReady, setVideoReady] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Force play on mount and handle loading
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleReady = () => {
      setVideoReady(true);
      video.play().catch(() => {
        // Autoplay blocked - still show the video
        setVideoReady(true);
      });
    };

    // Try multiple events for cross-browser compatibility
    video.addEventListener('canplay', handleReady);
    video.addEventListener('loadeddata', handleReady);

    // Fallback: if nothing fires in 3s, show anyway
    const fallback = setTimeout(() => setVideoReady(true), 3000);

    return () => {
      video.removeEventListener('canplay', handleReady);
      video.removeEventListener('loadeddata', handleReady);
      clearTimeout(fallback);
    };
  }, []);

  return (
    <div className="sticky top-0 h-screen w-full overflow-hidden bg-black z-0">
      {/* ═══ LOADING SCREEN ═══ */}
      <AnimatePresence>
        {!videoReady && (
          <motion.div
            key="loader"
            className="absolute inset-0 z-50 bg-black flex flex-col items-center justify-center"
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="mb-10"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primeBlue to-primeRed flex items-center justify-center shadow-2xl shadow-primeBlue/30">
                <span className="text-white font-bebas text-2xl">P</span>
              </div>
            </motion.div>

            <div className="w-12 h-12 border-2 border-white/10 border-t-white/60 rounded-full animate-spin" />

            <p className="text-white/30 text-[10px] tracking-[0.5em] uppercase font-medium mt-6">
              Loading
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ═══ HERO VIDEO ═══ */}
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: videoReady ? 1 : 0 }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
      >
        <video
          ref={videoRef}
          className="w-full h-full object-cover"
          autoPlay
          loop
          muted
          playsInline
          disablePictureInPicture
          preload="auto"
        >
          <source src="/images/hero-video.mp4" type="video/mp4" />
        </video>
      </motion.div>

      {/* ═══ SCROLL HINT ═══ */}
      <AnimatePresence>
        {videoReady && (
          <motion.div
            className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 4 }}
          >
            <p className="text-white/40 text-[10px] tracking-[0.4em] uppercase mb-3 font-medium">
              Scroll to explore
            </p>
            <motion.div className="w-5 h-8 border border-white/20 rounded-full mx-auto flex justify-center">
              <motion.div
                className="w-1 h-1 bg-white/50 rounded-full mt-1.5"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
