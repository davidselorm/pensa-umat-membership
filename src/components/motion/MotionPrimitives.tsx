'use client';

import React, { useRef, useState, useEffect } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
  useInView,
  useMotionTemplate,
} from 'framer-motion';

export const CINEMA_EASE = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'scale' | 'none';
  distance?: number;
  duration?: number;
}

export function Reveal({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  distance = 32,
  duration = 0.7,
}: RevealProps) {
  const initialOffset =
    direction === 'up'
      ? { y: distance, x: 0, scale: 1 }
      : direction === 'down'
      ? { y: -distance, x: 0, scale: 1 }
      : direction === 'left'
      ? { x: distance, y: 0, scale: 1 }
      : direction === 'right'
      ? { x: -distance, y: 0, scale: 1 }
      : direction === 'scale'
      ? { x: 0, y: 16, scale: 0.94 }
      : { x: 0, y: 0, scale: 1 };

  return (
    <motion.div
      initial={{ opacity: 0, ...initialOffset }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration, delay, ease: CINEMA_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface MaskedLineProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export function MaskedLine({ children, delay = 0, className = '' }: MaskedLineProps) {
  return (
    <span className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block"
        initial={{ y: '105%', opacity: 0 }}
        animate={{ y: '0%', opacity: 1 }}
        transition={{ duration: 0.85, delay, ease: CINEMA_EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

interface CurtainImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  delay?: number;
  caption?: string;
  badge?: string;
  priority?: boolean;
}

/**
 * Dramatic editorial photography reveal:
 * Clips open from bottom to top while the image gently de-zooms (1.18 -> 1)
 * with a crisp golden-ultramarine light bar trailing the reveal.
 */
export function CurtainImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  delay = 0,
  caption,
  badge,
  priority = false,
}: CurtainImageProps) {
  return (
    <motion.div
      initial={{ clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.4 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.95, delay, ease: CINEMA_EASE }}
      className={`relative overflow-hidden group ${className}`}
    >
      <motion.img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        initial={{ scale: 1.22 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.25, delay, ease: CINEMA_EASE }}
        className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 ${imgClassName}`}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#04112B]/85 via-[#04112B]/15 to-transparent opacity-85 group-hover:opacity-70 transition-opacity duration-500 pointer-events-none" />
      <div className="absolute inset-0 ring-1 ring-inset ring-white/15 group-hover:ring-[#FACC15]/50 transition-all duration-500 rounded-[inherit] pointer-events-none" />

      {badge && (
        <span className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-lg bg-[#04112B]/80 backdrop-blur-md border border-white/15 text-[10px] font-extrabold uppercase tracking-wider text-[#FACC15]">
          {badge}
        </span>
      )}

      {caption && (
        <div className="absolute bottom-3.5 left-3.5 right-3.5 z-10 flex items-center justify-between gap-2">
          <span className="text-xs font-bold text-white drop-shadow">{caption}</span>
          <span className="w-2 h-2 rounded-full bg-[#FACC15] shrink-0 group-hover:scale-125 transition-transform" />
        </div>
      )}
    </motion.div>
  );
}

interface TiltSpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  maxTilt?: number;
  onClick?: () => void;
}

/**
 * 3D perspective tilt + live cursor-following radial specular glare.
 * Gives cards and photo frames a tactile, physical glass depth on desktop
 * while staying silky smooth on touch devices.
 */
export function TiltSpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(250, 204, 21, 0.22)',
  maxTilt = 7,
  onClick,
}: TiltSpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(50);
  const [hovered, setHovered] = useState(false);

  const smoothX = useSpring(mouseX, { stiffness: 220, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 220, damping: 24 });

  const rotateY = useTransform(smoothX, [0, 1], [-maxTilt, maxTilt]);
  const rotateX = useTransform(smoothY, [0, 1], [maxTilt, -maxTilt]);

  const spotlightBg = useMotionTemplate`radial-gradient(380px circle at ${spotX}% ${spotY}%, ${spotlightColor}, transparent 70%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    mouseX.set(px);
    mouseY.set(py);
    spotX.set(px * 100);
    spotY.set(py * 100);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <div style={{ perspective: 1100 }} className="h-full">
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={handleMouseLeave}
        onClick={onClick}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className={`relative h-full will-change-transform ${className}`}
      >
        {children}
        <motion.div
          aria-hidden="true"
          style={{ background: spotlightBg }}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.25 }}
          className="pointer-events-none absolute inset-0 rounded-[inherit] z-20 mix-blend-screen"
        />
      </motion.div>
    </div>
  );
}

interface MagneticProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

/**
 * Tactile spring attraction toward cursor on hover.
 */
export function Magnetic({ children, className = '', strength = 0.24 }: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20 });
  const springY = useSpring(y, { stiffness: 260, damping: 20 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ x: springX, y: springY }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

interface ParallaxLayerProps {
  children: React.ReactNode;
  offset?: number;
  className?: string;
}

export function ParallaxLayer({ children, offset = 40, className = '' }: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const yRaw = useTransform(scrollYProgress, [0, 1], [offset, -offset]);
  const y = useSpring(yRaw, { stiffness: 120, damping: 26 });

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}

interface AnimatedCounterProps {
  to: number;
  suffix?: string;
  duration?: number;
}

export function AnimatedCounter({ to, suffix = '', duration = 1.6 }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let rafId = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / (duration * 1000), 1);
      // easeOutExpo
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setDisplay(Math.round(eased * to));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, to, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {display.toLocaleString()}
      {suffix}
    </span>
  );
}

/**
 * Interactive cursor-reactive radial ambient glow for dark cinema stages.
 */
export function InteractiveStageSpotlight({ className = '' }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(50);
  const my = useMotionValue(35);
  const smoothX = useSpring(mx, { stiffness: 90, damping: 28 });
  const smoothY = useSpring(my, { stiffness: 90, damping: 28 });
  const bg = useMotionTemplate`radial-gradient(620px circle at ${smoothX}% ${smoothY}%, rgba(0, 56, 168, 0.38), rgba(250, 204, 21, 0.08) 38%, transparent 72%)`;

  useEffect(() => {
    const parent = containerRef.current?.parentElement;
    if (!parent) return;
    const onMove = (e: MouseEvent) => {
      const rect = parent.getBoundingClientRect();
      mx.set(((e.clientX - rect.left) / rect.width) * 100);
      my.set(((e.clientY - rect.top) / rect.height) * 100);
    };
    parent.addEventListener('mousemove', onMove, { passive: true });
    return () => parent.removeEventListener('mousemove', onMove);
  }, [mx, my]);

  return (
    <motion.div
      ref={containerRef}
      aria-hidden="true"
      style={{ background: bg }}
      className={`pointer-events-none absolute inset-0 z-[1] ${className}`}
    />
  );
}
