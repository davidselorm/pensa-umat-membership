'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Camera,
  X,
  Calendar,
  MapPin,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
} from 'lucide-react';
import { CINEMA_EASE, Reveal, TiltSpotlightCard } from './motion/MotionPrimitives';

interface GalleryItem {
  id: string;
  title: string;
  tag: 'worship' | 'praise' | 'conferences' | 'arts' | 'community';
  date: string;
  venue: string;
  image: string;
  caption: string;
  badge: string;
  fbUrl: string;
  bentoSpan: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gallery-2',
    title: 'Climax of Challenge Conference',
    tag: 'conferences',
    date: 'Annual Semester Conference',
    venue: 'UMaT Main Auditorium',
    image: '/images/fb/challenge-climax.jpg',
    caption:
      "The glorious climax of CHALLENGE '26 campus conference. Over 1,200 students experiencing spiritual revival, fire impartation, and breakthrough.",
    badge: "Challenge '26",
    fbUrl: 'https://www.facebook.com/share/p/1CQmU7BMCb/',
    bentoSpan: 'lg:col-span-7 lg:row-span-2',
  },
  {
    id: 'gallery-3',
    title: 'Deep Campus Worship & Adoration',
    tag: 'worship',
    date: 'Sunday Divine Service',
    venue: 'UMaT Main Auditorium',
    image: '/images/fb/worship-adoration.jpg',
    caption:
      "Students pressing into God's presence in intimate worship. Hearts aligned and spirits lifted in the house of the Lord.",
    badge: 'Divine Worship',
    fbUrl: 'https://www.facebook.com/share/p/152kAKRodcK/',
    bentoSpan: 'lg:col-span-5',
  },
  {
    id: 'gallery-4',
    title: 'Heralds of Zion Music Ministry',
    tag: 'praise',
    date: 'Midweek & Sunday Services',
    venue: 'Fellowship Center Stage',
    image: '/images/fb/heralds-of-zion.jpg',
    caption:
      'The Heralds of Zion ministering anointed praise, powerful choral arrangements, and prophetic worship across campus gatherings.',
    badge: 'Music Ministry',
    fbUrl: 'https://www.facebook.com/share/p/1A7dt482v9/',
    bentoSpan: 'lg:col-span-5',
  },
  {
    id: 'gallery-1',
    title: 'Freshers Akwaaba Service',
    tag: 'community',
    date: 'Semester Matriculation Season',
    venue: 'UMaT Main Auditorium',
    image: '/images/fb/freshers-akwaaba.jpg',
    caption:
      'Welcoming newly admitted freshmen into the PENSA UMaT family — assigning residential cell leaders, course tutorial seniors, and prayer partners.',
    badge: 'Akwaaba Service',
    fbUrl: 'https://www.facebook.com/share/p/1Db7dTHSWs/',
    bentoSpan: 'lg:col-span-4',
  },
  {
    id: 'gallery-5',
    title: 'Joyful Praise & Celebration',
    tag: 'praise',
    date: 'Sunday Praise Sessions',
    venue: 'UMaT Main Auditorium',
    image: '/images/fb/praise-ministry.jpg',
    caption:
      'A sound of joyful praise filling the auditorium as students celebrate the faithfulness and goodness of God on campus.',
    badge: 'Praise Ministry',
    fbUrl: 'https://www.facebook.com/share/p/1JUgLkmFUa/',
    bentoSpan: 'lg:col-span-4',
  },
  {
    id: 'gallery-6',
    title: 'In His Presence — Prayer Vigils',
    tag: 'worship',
    date: 'Friday Dunamis Vigils',
    venue: 'Campus Fellowship Center',
    image: '/images/fb/in-his-presence.jpg',
    caption:
      'Fervent adoration, intercession for semester examinations, and deep spiritual renewal during Friday night encounters.',
    badge: 'Dunamis Vigil',
    fbUrl: 'https://www.facebook.com/share/p/192fvFbf2w/',
    bentoSpan: 'lg:col-span-4',
  },
  {
    id: 'gallery-8',
    title: 'Creative Arts, Dance & Christian Drama',
    tag: 'arts',
    date: 'Special Program Services',
    venue: 'Fellowship Center Auditorium',
    image: '/images/fb/drama-dance.jpg',
    caption:
      'Through choreography, spoken word, and dramatic ministration, the living gospel is proclaimed powerfully on the campus stage.',
    badge: 'Creative Arts',
    fbUrl: 'https://www.facebook.com/share/p/19x1uf6tFc/',
    bentoSpan: 'lg:col-span-6',
  },
  {
    id: 'gallery-7',
    title: 'Challenge Conference Revival Night',
    tag: 'conferences',
    date: 'Day 2 Revival Encounters',
    venue: 'UMaT Main Auditorium',
    image: '/images/fb/challenge-day2.jpg',
    caption:
      'Spiritual revival and Holy Ghost impartation as students dedicate their academic journey and future careers to Christ.',
    badge: 'Conference Revival',
    fbUrl: 'https://www.facebook.com/share/p/1FjMj1pfn8/',
    bentoSpan: 'lg:col-span-6',
  },
  {
    id: 'gallery-9',
    title: 'Christ in You — The Hope of Glory',
    tag: 'worship',
    date: 'Sunday Divine Service Session 2',
    venue: 'UMaT Main Auditorium',
    image: '/images/fb/hope-of-glory.jpg',
    caption:
      'Living out Colossians 1:27 — equipping engineering and science students with Kingdom character and academic excellence.',
    badge: 'Fellowship Motto',
    fbUrl: 'https://www.facebook.com/share/p/1ARVVH5EGJ/',
    bentoSpan: 'lg:col-span-4',
  },
  {
    id: 'gallery-10',
    title: 'Sunday Morning Arrival & Fellowship',
    tag: 'community',
    date: 'Sunday Morning 06:30 AM',
    venue: 'Auditorium Forecourt',
    image: '/images/fb/arrival-moments.jpg',
    caption:
      'Early-bird students arriving with Bibles, warm brotherhood, and expectant hearts before Sunday Divine Service.',
    badge: 'Campus Fellowship',
    fbUrl: 'https://www.facebook.com/share/p/1F2qYPHU7E/',
    bentoSpan: 'lg:col-span-4',
  },
  {
    id: 'gallery-11',
    title: 'Alumni Mentorship & Recognition',
    tag: 'community',
    date: 'Alumni Symposium Series',
    venue: 'Alumni Hall & Campus',
    image: '/images/fb/alumni-spotlight.jpg',
    caption:
      'Connecting undergraduate students with distinguished PENSA UMaT alumni and seasoned industry professionals.',
    badge: 'Alumni Guild',
    fbUrl: 'https://www.facebook.com/share/p/1DziQVgaxM/',
    bentoSpan: 'lg:col-span-4',
  },
];

const CATEGORIES = [
  { id: 'all', label: 'All Moments' },
  { id: 'worship', label: 'Worship & Prayer' },
  { id: 'praise', label: 'Praise & Music' },
  { id: 'conferences', label: 'Conferences' },
  { id: 'arts', label: 'Creative Arts' },
  { id: 'community', label: 'Campus Life' },
] as const;

export default function CampusLifeGallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]['id']>('all');

  const filtered = filter === 'all' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((g) => g.tag === filter);
  const activeItem = activeIndex !== null ? filtered[activeIndex] ?? null : null;

  const goPrev = useCallback(() => {
    setActiveIndex((idx) => (idx === null ? null : (idx - 1 + filtered.length) % filtered.length));
  }, [filtered.length]);

  const goNext = useCallback(() => {
    setActiveIndex((idx) => (idx === null ? null : (idx + 1) % filtered.length));
  }, [filtered.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, goPrev, goNext]);

  return (
    <div className="w-full">
      {/* Header & Liquid Sliding Filter Bar */}
      <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between mb-9 gap-5">
        <div>
          <div className="inline-flex items-center gap-2 text-xs uppercase font-extrabold text-[#DC2626] tracking-[0.2em] mb-2">
            <Camera className="w-3.5 h-3.5" />
            <span>Editorial Photo Archive</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-[#00205B] tracking-tight">
            Life at PENSA UMaT
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-2 max-w-xl">
            Every moment captured from our auditorium services, prayer encounters, creative arts, and campus fellowship in Tarkwa.
          </p>
        </div>

        {/* Liquid Spring Filter Pills */}
        <div className="flex items-center gap-1 bg-white p-1.5 rounded-2xl border border-[#00205B]/10 shadow-sm overflow-x-auto no-scrollbar max-w-full">
          {CATEGORIES.map((c) => {
            const active = filter === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setFilter(c.id);
                  setActiveIndex(null);
                }}
                className={`relative px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors shrink-0 ${
                  active ? 'text-[#FACC15]' : 'text-[#00205B]/75 hover:text-[#00205B]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="gallery-active-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-[#00205B] shadow-md"
                  />
                )}
                <span className="relative z-10">{c.label}</span>
              </button>
            );
          })}
        </div>
      </Reveal>

      {/* Asymmetric Magazine Bento Mosaic with Layout Physics */}
      <motion.div
        layout
        className={`grid grid-cols-1 sm:grid-cols-2 ${
          filter === 'all'
            ? 'lg:grid-cols-12 auto-rows-[255px]'
            : 'lg:grid-cols-3 auto-rows-[290px]'
        } gap-4 sm:gap-5`}
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((item, idx) => (
            <motion.div
              layout
              key={item.id}
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.45, delay: Math.min(idx * 0.04, 0.25), ease: CINEMA_EASE }}
              className={filter === 'all' ? item.bentoSpan : 'col-span-1'}
            >
              <TiltSpotlightCard
                maxTilt={5.5}
                spotlightColor="rgba(250, 204, 21, 0.28)"
                onClick={() => setActiveIndex(idx)}
                className="group cursor-pointer rounded-3xl overflow-hidden border border-[#00205B]/15 hover:border-[#FACC15]/80 bg-[#04112B] shadow-md hover:shadow-2xl transition-all duration-500 h-full"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-center brightness-[0.88] group-hover:brightness-105 group-hover:scale-110 transition-all duration-700 ease-out"
                />

                {/* Cinematic Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#020A1A] via-[#04112B]/30 to-transparent opacity-90 group-hover:opacity-80 transition-opacity duration-500" />

                {/* Top Floating Row */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-lg bg-[#04112B]/80 backdrop-blur-md text-[#FACC15] border border-white/15">
                    {item.badge}
                  </span>
                  <span className="w-9 h-9 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white flex items-center justify-center group-hover:bg-[#FACC15] group-hover:text-[#00205B] group-hover:scale-110 transition-all duration-300 shadow-lg">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>

                {/* Bottom Kinetic Caption Drawer */}
                <div className="absolute inset-x-0 bottom-0 p-5 z-10 text-white">
                  <div className="flex items-center gap-3 text-[11px] text-white/75 font-semibold mb-1.5">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-[#FACC15]" />
                      {item.date}
                    </span>
                    <span className="hidden sm:inline-flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-[#DC2626]" />
                      {item.venue}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-black text-white group-hover:text-[#FACC15] transition-colors leading-snug line-clamp-1">
                    {item.title}
                  </h3>

                  <p className="text-xs text-white/75 mt-1.5 line-clamp-2 max-h-0 opacity-0 group-hover:max-h-16 group-hover:opacity-100 transition-all duration-500 overflow-hidden leading-relaxed">
                    {item.caption}
                  </p>
                </div>
              </TiltSpotlightCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Full-Screen Cinema Lightbox with Live Filmstrip Picker */}
      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-[80] bg-[#020A1A]/92 backdrop-blur-xl flex items-center justify-center p-3 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.35, ease: CINEMA_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl border border-white/20 flex flex-col max-h-[94vh]"
            >
              {/* Photo Stage */}
              <div className="relative h-72 sm:h-[430px] bg-[#020A1A] flex items-center justify-center overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeItem.id}
                    src={activeItem.image}
                    alt={activeItem.title}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.35, ease: CINEMA_EASE }}
                    className="w-full h-full object-contain object-center"
                  />
                </AnimatePresence>

                <div className="absolute inset-0 bg-gradient-to-t from-[#020A1A]/90 via-transparent to-[#020A1A]/35 pointer-events-none" />

                {/* Top Overlay */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                  <div className="flex items-center gap-2 bg-[#04112B]/85 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15">
                    <img src="/images/cop-logo.png" alt="COP" className="h-4 w-auto object-contain" />
                    <img
                      src="/images/pensaumatofficial.jpg"
                      alt="PENSA UMaT"
                      className="w-4 h-4 object-cover rounded-full bg-white p-[1px]"
                    />
                    <span className="text-[11px] font-extrabold text-[#FACC15] tracking-wider uppercase tabular-nums">
                      {activeIndex + 1} / {filtered.length}
                    </span>
                  </div>

                  <button
                    onClick={() => setActiveIndex(null)}
                    className="p-2 rounded-full bg-[#04112B]/85 hover:bg-[#DC2626] text-white border border-white/15 transition-colors"
                    aria-label="Close modal"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Prev / Next */}
                {filtered.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Previous photo"
                      className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-[#04112B]/80 hover:bg-[#FACC15] text-white hover:text-[#00205B] border border-white/15 transition-colors z-10"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Next photo"
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-[#04112B]/80 hover:bg-[#FACC15] text-white hover:text-[#00205B] border border-white/15 transition-colors z-10"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}

                {/* Title */}
                <div className="absolute bottom-4 left-5 right-5 text-white z-10">
                  <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#FACC15] block mb-1">
                    {activeItem.badge}
                  </span>
                  <h2 className="text-lg sm:text-2xl font-black text-white leading-tight">
                    {activeItem.title}
                  </h2>
                </div>
              </div>

              {/* Filmstrip Thumbnail Picker */}
              {filtered.length > 1 && (
                <div className="bg-[#04112B] px-4 py-2.5 flex items-center gap-2 overflow-x-auto no-scrollbar border-t border-white/10">
                  {filtered.map((thumb, i) => (
                    <button
                      key={thumb.id}
                      type="button"
                      onClick={() => setActiveIndex(i)}
                      className={`relative w-14 h-10 rounded-lg overflow-hidden shrink-0 border-2 transition-all ${
                        i === activeIndex
                          ? 'border-[#FACC15] scale-105 opacity-100'
                          : 'border-transparent opacity-50 hover:opacity-85'
                      }`}
                    >
                      <img src={thumb.image} alt={thumb.title} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}

              {/* Details Footer */}
              <div className="p-5 sm:p-6 space-y-4 overflow-y-auto">
                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 pb-3 border-b border-slate-100">
                  <span className="flex items-center gap-1.5 font-bold text-[#00205B]">
                    <Calendar className="w-4 h-4 text-[#DC2626]" />
                    <span>{activeItem.date}</span>
                  </span>
                  <span className="flex items-center gap-1.5 font-bold text-[#00205B]">
                    <MapPin className="w-4 h-4 text-[#0038A8]" />
                    <span>{activeItem.venue}</span>
                  </span>
                </div>

                <p className="leading-relaxed text-slate-700 text-xs sm:text-sm">
                  {activeItem.caption}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
                  <a
                    href={activeItem.fbUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-[#0038A8] hover:text-[#00205B] font-bold"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Original Facebook Post</span>
                  </a>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setActiveIndex(null)}
                      className="px-4 py-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-semibold"
                    >
                      Close
                    </button>
                    <Link
                      href="/register"
                      onClick={() => setActiveIndex(null)}
                      className="px-5 py-2 rounded-xl bg-[#FACC15] hover:bg-yellow-300 text-[#00205B] font-extrabold text-xs shadow-sm btn-sheen"
                    >
                      Complete Census
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
