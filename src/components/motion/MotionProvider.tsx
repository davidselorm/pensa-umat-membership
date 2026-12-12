'use client';

import React from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';

function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[3px] z-[70] origin-left bg-gradient-to-r from-[#0038A8] via-[#FACC15] to-[#DC2626] shadow-[0_0_12px_rgba(250,204,21,0.7)] pointer-events-none"
    />
  );
}

export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgressBar />
      {children}
    </MotionConfig>
  );
}
