'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, MapPin, Calendar } from 'lucide-react';
import { CINEMA_EASE } from './MotionPrimitives';

interface MarqueePhoto {
  src: string;
  title: string;
  tag: string;
  venue: string;
  date: string;
}

const ROW_ONE: MarqueePhoto[] = [
  {
    src: '/images/fb/challenge-climax.jpg',
    title: "Climax of Challenge '26",
    tag: 'Revival Conference',
    venue: 'UMaT Main Auditorium',
    date: 'Annual Conference',
  },
  {
    src: '/images/fb/worship-adoration.jpg',
    title: 'Prophetic Campus Worship',
    tag: 'Sunday Divine',
    venue: 'UMaT Main Auditorium',
    date: 'Sunday Service',
  },
  {
    src: '/images/fb/heralds-of-zion.jpg',
    title: 'Heralds of Zion Choir',
    tag: 'Music Ministry',
    venue: 'Fellowship Center Stage',
    date: 'Praise Ministration',
  },
  {
    src: '/images/fb/freshers-akwaaba.jpg',
    title: 'Freshers Akwaaba Welcome',
    tag: 'Campus Family',
    venue: 'UMaT Main Auditorium',
    date: 'Matriculation Season',
  },
  {
    src: '/images/fb/drama-dance.jpg',
    title: 'Creative Arts & Drama',
    tag: 'Stage Ministration',
    venue: 'Fellowship Auditorium',
    date: 'Special Service',
  },
  {
    src: '/images/fb/praise-ministry.jpg',
    title: 'Joyful Highlife Praise',
    tag: 'Celebration',
    venue: 'UMaT Main Auditorium',
    date: 'Sunday Morning',
  },
];

const ROW_TWO: MarqueePhoto[] = [
  {
    src: '/images/fb/in-his-presence.jpg',
    title: 'Dunamis Prayer Encounter',
    tag: 'Holy Ghost Vigil',
    venue: 'Fellowship Center',
    date: 'Bi-Weekly Friday',
  },
  {
    src: '/images/fb/challenge-day2.jpg',
    title: 'Night of Fire & Word',
    tag: "Challenge '26",
    venue: 'UMaT Main Auditorium',
    date: 'Day 2 Revival',
  },
  {
    src: '/images/fb/hope-of-glory.jpg',
    title: 'Christ in You, Hope of Glory',
    tag: 'Colossians 1:27',
    venue: 'UMaT Main Auditorium',
    date: 'Session 2 Service',
  },
  {
    src: '/images/fb/arrival-moments.jpg',
    title: 'Sunday Morning Brotherhood',
    tag: 'Campus Community',
    venue: 'Auditorium Forecourt',
    date: '06:30 AM Arrivals',
  },
  {
    src: '/images/fb/alumni-spotlight.jpg',
    title: 'Alumni & Engineering Guild',
    tag: 'Mentorship',
    venue: 'UMaT Campus',
    date: 'Alumni Symposium',
  },
];

function MarqueeTile({ photo, onSelect }: { photo: MarqueePhoto; onSelect: (p: MarqueePhoto) => void }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(photo)}
      className="group relative w-[270px] sm:w-[340px] h-[185px] sm:h-[225px] shrink-0 rounded-2xl overflow-hidden border border-white/10 hover:border-[#FACC15]/70 transition-all duration-500 bg-[#04112B] text-left shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
    >
      <img
        src={photo.src}
        alt={photo.title}
        loading="lazy"
        className="w-full h-full object-cover object-center brightness-[0.82] saturate-[0.88] group-hover:brightness-105 group-hover:saturate-110 group-hover:scale-110 transition-all duration-700 ease-out"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#020A1A]/95 via-[#020A1A]/20 to-transparent opacity-90 group-hover:opacity-75 transition-opacity duration-500" />
      <div className="absolute inset-0 bg-gradient-to-tr from-[#0038A8]/25 via-transparent to-[#FACC15]/10 opacity-60 group-hover:opacity-0 transition-opacity duration-500" />

      <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-md bg-[#04112B]/80 backdrop-blur-md border border-white/15 text-[10px] font-extrabold uppercase tracking-wider text-[#FACC15]">
        {photo.tag}
      </span>

      <div className="absolute bottom-3.5 left-3.5 right-3.5 translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
        <p className="text-sm font-extrabold text-white group-hover:text-[#FACC15] transition-colors line-clamp-1">
          {photo.title}
        </p>
        <p className="text-[11px] text-white/65 flex items-center gap-1 mt-0.5">
          <MapPin className="w-3 h-3 text-[#DC2626] shrink-0" />
          <span className="truncate">{photo.venue}</span>
        </p>
      </div>
    </button>
  );
}

export default function PhotoMarquee() {
  const [selected, setSelected] = useState<MarqueePhoto | null>(null);

  return (
    <section className="relative bg-[#020A1A] py-16 sm:py-20 overflow-hidden border-y border-white/10">
      <div className="absolute inset-0 bg-institutional-grid opacity-70 pointer-events-none" />
      <div className="absolute -left-24 top-1/2 -translate-y-1/2 w-80 h-80 bg-[#0038A8]/30 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute -right-24 top-1/2 -translate-y-1/2 w-80 h-80 bg-[#DC2626]/20 blur-[120px] rounded-full pointer-events-none" />

      {/* Header */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4 relative z-10">
        <div>
          <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] font-extrabold text-[#FACC15] mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Visual Atmosphere &bull; Live Reel</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
            Captured in <span className="text-shimmer-gold">God&apos;s Presence</span>
          </h2>
        </div>
        <p className="text-xs text-white/60 max-w-sm">
          Hover to pause the filmstrip or tap any photograph for an expanded view of PENSA UMaT campus life.
        </p>
      </div>

      {/* Dual Counter-Scrolling Tracks */}
      <div className="relative marquee-group space-y-4 sm:space-y-5">
        {/* Left & Right Cinematic Vignette Fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-28 bg-gradient-to-r from-[#020A1A] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-28 bg-gradient-to-l from-[#020A1A] to-transparent z-10" />

        {/* Row 1 -> Left */}
        <div className="flex gap-4 sm:gap-5 w-max animate-marquee-left">
          {[...ROW_ONE, ...ROW_ONE].map((photo, idx) => (
            <MarqueeTile key={`r1-${idx}`} photo={photo} onSelect={setSelected} />
          ))}
        </div>

        {/* Row 2 -> Right */}
        <div className="flex gap-4 sm:gap-5 w-max animate-marquee-right">
          {[...ROW_TWO, ...ROW_TWO].map((photo, idx) => (
            <MarqueeTile key={`r2-${idx}`} photo={photo} onSelect={setSelected} />
          ))}
        </div>
      </div>

      {/* Quick Cinema Preview Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[80] bg-[#020A1A]/90 backdrop-blur-xl flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 16 }}
              transition={{ duration: 0.35, ease: CINEMA_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full rounded-3xl overflow-hidden bg-[#04112B] border border-white/15 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close preview"
                className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/60 hover:bg-[#DC2626] text-white border border-white/15 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="relative bg-black max-h-[70vh] flex items-center justify-center overflow-hidden">
                <img
                  src={selected.src}
                  alt={selected.title}
                  className="w-full max-h-[70vh] object-contain"
                />
              </div>

              <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#04112B] text-white">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#FACC15]">
                    {selected.tag}
                  </span>
                  <h3 className="text-lg font-black text-white mt-0.5">{selected.title}</h3>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-xs text-white/75">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#FACC15]" />
                    {selected.date}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#DC2626]" />
                    {selected.venue}
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
