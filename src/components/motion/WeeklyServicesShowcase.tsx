'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, MapPin, ArrowUpRight, Sparkles } from 'lucide-react';
import { CINEMA_EASE, Reveal } from './MotionPrimitives';

const SERVICES = [
  {
    index: '01',
    title: 'Sunday Divine Service',
    badge: 'Main Gathering',
    time: '7:30 AM & 9:30 AM (2 Sessions)',
    venue: 'UMaT Main Auditorium',
    desc: 'High praises, anointed prophetic worship, life-transforming biblical exposition, and warm communion across campus.',
    image: '/images/fb/worship-adoration.jpg',
    accent: '#FACC15',
  },
  {
    index: '02',
    title: 'Midweek Teaching Service',
    badge: 'Word & Miracles',
    time: 'Wednesdays • 6:30 PM – 8:15 PM',
    venue: 'Campus Fellowship Center',
    desc: 'Systematic doctrinal grounding, practical Christian student discussions, spiritual empowerment, and miracles.',
    image: '/images/fb/hope-of-glory.jpg',
    accent: '#3B66F5',
  },
  {
    index: '03',
    title: 'Dunamis Prayer Vigils',
    badge: 'Holy Ghost Encounter',
    time: 'Fridays • 9:00 PM (Bi-Weekly)',
    venue: 'Auditorium / Fellowship Center',
    desc: 'Fervent midnight intercession, semester examination breakthrough prayers, revival impartation, and deep surrender.',
    image: '/images/fb/in-his-presence.jpg',
    accent: '#DC2626',
  },
  {
    index: '04',
    title: 'Residential Family Units',
    badge: 'Hostel Cells',
    time: 'Sundays • 4:30 PM – 5:30 PM',
    venue: 'KT Hall, Chamber & Off-Campus',
    desc: 'Close-knit pastoral care, interactive Bible circles, and academic brotherhood right inside your hall or hostel.',
    image: '/images/fb/arrival-moments.jpg',
    accent: '#FACC15',
  },
];

export default function WeeklyServicesShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section className="relative bg-[#04112B] text-white py-20 sm:py-24 border-y border-white/10 overflow-hidden">
      <div className="absolute inset-0 bg-institutional-grid pointer-events-none" />
      <div className="absolute top-0 right-1/4 w-[480px] h-[300px] bg-[#0038A8]/30 blur-[130px] rounded-full pointer-events-none animate-aurora" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-6 border-b border-white/10 gap-4">
          <div>
            <span className="inline-flex items-center gap-2 text-xs uppercase font-extrabold text-[#FACC15] tracking-[0.2em] mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Weekly Worship Rhythm</span>
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
              Campus Gathering Schedule
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-white/65 max-w-md">
            Hover or tap any gathering pillar to explore service hours, venues, and atmosphere across the week.
          </p>
        </Reveal>

        {/* DESKTOP: Interactive Expanding Cinema Photo Pillars */}
        <div className="hidden lg:flex gap-3.5 h-[500px] w-full">
          {SERVICES.map((svc, idx) => {
            const isActive = idx === activeIdx;
            return (
              <div
                key={svc.index}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') setActiveIdx(idx);
                }}
                style={{
                  flexGrow: isActive ? 2.8 : 0.9,
                  flexBasis: 0,
                  transition: 'flex-grow 650ms cubic-bezier(0.22, 1, 0.36, 1), border-color 400ms ease',
                }}
                className={`relative rounded-3xl overflow-hidden cursor-pointer border ${
                  isActive
                    ? 'border-[#FACC15]/70 shadow-2xl shadow-black/50'
                    : 'border-white/15 hover:border-white/35'
                } bg-[#020A1A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]`}
              >
                {/* Full-Bleed Dynamic Photo */}
                <img
                  src={svc.image}
                  alt={svc.title}
                  loading="lazy"
                  className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-700 ease-out ${
                    isActive
                      ? 'scale-105 brightness-95 saturate-110'
                      : 'scale-100 brightness-[0.42] saturate-[0.35]'
                  }`}
                />

                {/* Layered Color-Grade Overlay */}
                <div
                  className={`absolute inset-0 transition-opacity duration-700 ${
                    isActive
                      ? 'bg-gradient-to-t from-[#020A1A] via-[#04112B]/45 to-[#04112B]/20 opacity-95'
                      : 'bg-gradient-to-t from-[#020A1A] via-[#00205B]/65 to-[#04112B]/60 opacity-95'
                  }`}
                />

                {/* Top Index & Live Indicator */}
                <div className="relative z-10 p-6 flex items-center justify-between">
                  <span
                    className={`font-mono text-sm font-black px-3 py-1 rounded-xl border backdrop-blur-md transition-colors duration-300 ${
                      isActive
                        ? 'bg-[#FACC15] text-[#00205B] border-[#FACC15]'
                        : 'bg-[#04112B]/75 text-white/75 border-white/15'
                    }`}
                  >
                    {svc.index}
                  </span>

                  {isActive && (
                    <motion.span
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-[#04112B]/80 backdrop-blur-md text-[#FACC15] border border-[#FACC15]/35"
                    >
                      {svc.badge}
                    </motion.span>
                  )}
                </div>

                {/* Collapsed Vertical Title */}
                {!isActive && (
                  <div className="absolute inset-x-0 bottom-7 z-10 px-5">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-[#FACC15]/80 mb-1">
                      {svc.badge}
                    </p>
                    <h3 className="text-base font-extrabold text-white/90 leading-snug">
                      {svc.title}
                    </h3>
                  </div>
                )}

                {/* Expanded Editorial Details */}
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 12 }}
                      transition={{ duration: 0.4, delay: 0.08, ease: CINEMA_EASE }}
                      className="absolute inset-x-0 bottom-0 z-10 p-7 space-y-4"
                    >
                      <div>
                        <h3 className="text-2xl xl:text-3xl font-black text-white tracking-tight leading-tight">
                          {svc.title}
                        </h3>
                        <p className="text-sm text-white/80 mt-2 leading-relaxed max-w-lg">
                          {svc.desc}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 pt-2">
                        <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#04112B]/85 backdrop-blur-md border border-white/15 text-xs font-bold text-[#FACC15]">
                          <Clock className="w-3.5 h-3.5 shrink-0" />
                          <span>{svc.time}</span>
                        </span>
                        <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#04112B]/85 backdrop-blur-md border border-white/15 text-xs font-semibold text-white">
                          <MapPin className="w-3.5 h-3.5 text-[#DC2626] shrink-0" />
                          <span>{svc.venue}</span>
                        </span>
                        <Link
                          href="/register"
                          onClick={(e) => e.stopPropagation()}
                          className="ml-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FACC15] hover:bg-yellow-300 text-[#00205B] text-xs font-extrabold transition-colors shadow-lg"
                        >
                          <span>Join Us</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* MOBILE & TABLET: Interactive Tap-to-Expand Photo Cards */}
        <div className="lg:hidden space-y-3.5">
          {SERVICES.map((svc, idx) => {
            const isActive = idx === activeIdx;
            return (
              <div
                key={svc.index}
                onClick={() => setActiveIdx(idx)}
                className={`relative rounded-2xl overflow-hidden border transition-all duration-500 cursor-pointer ${
                  isActive ? 'border-[#FACC15]/70 shadow-xl' : 'border-white/15'
                }`}
              >
                <div className={`relative transition-all duration-500 ${isActive ? 'h-56' : 'h-28'}`}>
                  <img
                    src={svc.image}
                    alt={svc.title}
                    loading="lazy"
                    className={`w-full h-full object-cover transition-all duration-700 ${
                      isActive ? 'scale-105 brightness-90' : 'scale-100 brightness-50 saturate-50'
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#020A1A] via-[#04112B]/55 to-transparent" />

                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    <span className="font-mono text-xs font-black px-2.5 py-0.5 rounded-lg bg-[#FACC15] text-[#00205B]">
                      {svc.index}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#04112B]/80 text-[#FACC15] border border-white/15">
                      {svc.badge}
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-4 right-4">
                    <h3 className="text-lg font-extrabold text-white">{svc.title}</h3>
                    <p className="text-xs text-[#FACC15] font-semibold mt-0.5">{svc.time}</p>
                  </div>
                </div>

                {isActive && (
                  <div className="p-4 bg-[#00205B]/90 border-t border-white/10 space-y-3">
                    <p className="text-xs text-white/80 leading-relaxed">{svc.desc}</p>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="inline-flex items-center gap-1.5 text-white/85 font-medium">
                        <MapPin className="w-3.5 h-3.5 text-[#DC2626]" />
                        {svc.venue}
                      </span>
                      <Link
                        href="/register"
                        onClick={(e) => e.stopPropagation()}
                        className="px-3.5 py-1.5 rounded-lg bg-[#FACC15] text-[#00205B] font-extrabold text-[11px]"
                      >
                        Join Census &rarr;
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
