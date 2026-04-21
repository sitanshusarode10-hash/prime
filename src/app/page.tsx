'use client';

import Navbar from '@/components/Navbar';
import HeroCanvas from '@/components/HeroCanvas';
import TravelingBottle from '@/components/TravelingBottle';
import PostSequenceContent from '@/components/PostSequenceContent';
import FinalCTA from '@/components/FinalCTA';
import BackgroundGradient from '@/components/BackgroundGradient';
import CustomCursor from '@/components/CustomCursor';
import Atmosphere from '@/components/Atmosphere';
import Marquee from '@/components/Marquee';

export default function Home() {
  return (
    <main className="relative">
      <CustomCursor />
      
      {/* Atmosphere particles */}
      <Atmosphere />

      {/* Background gradient blue → red */}
      <BackgroundGradient />

      {/* Fixed navbar */}
      <Navbar />

      {/* Hero: Auto-playing video */}
      <HeroCanvas />

      {/* Traveling bottle (fixed, appears during scroll) */}
      <TravelingBottle />

      {/* Infinite Scrolling Marquee acting as header for content */}
      <div className="relative z-20">
        <Marquee />
      </div>

      {/* Post-sequence content sections */}
      <PostSequenceContent />

      {/* Final CTA */}
      <FinalCTA />
    </main>
  );
}
