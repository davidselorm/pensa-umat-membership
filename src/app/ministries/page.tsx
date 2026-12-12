'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mic2,
  Tv,
  Flame,
  Globe2,
  Boxes,
  BookOpen,
  Users2,
  Briefcase,
  GraduationCap,
  ArrowRight,
  Sparkles,
  Clock,
} from 'lucide-react';
import {
  CINEMA_EASE,
  MaskedLine,
  TiltSpotlightCard,
  InteractiveStageSpotlight,
  Reveal,
} from '@/components/motion/MotionPrimitives';

interface Ministry {
  id: string;
  name: string;
  category: 'music' | 'prayer' | 'media' | 'service';
  icon: React.ReactNode;
  image?: string;
  badge: string;
  description: string;
  schedule: string;
}

const MINISTRIES: Ministry[] = [
  {
    id: 'choir',
    name: 'The Minstrels & Heralds of Zion',
    category: 'music',
    icon: <Mic2 className="w-5 h-5 text-[#FACC15]" />,
    image: '/images/fb/heralds-of-zion.jpg',
    badge: 'Music & Prophetic Praise',
    description:
      'Anointed choir and instrumentalists leading the fellowship in high praises, deep prophetic worship, and choral ministration.',
    schedule: 'Rehearsals: Saturdays 4:00 PM • Main Auditorium',
  },
  {
    id: 'media',
    name: 'Media & Technical Department',
    category: 'media',
    icon: <Tv className="w-5 h-5 text-[#FACC15]" />,
    image: '/images/fb/worship-adoration.jpg',
    badge: 'Broadcast & Sound Engineering',
    description:
      'Livestreaming, campus photography, sound engineering, graphic design, stage projection, and digital media operations.',
    schedule: 'Technical Crew: Sundays 6:30 AM & Midweek Services',
  },
  {
    id: 'prayer',
    name: 'Prayer Force (Intercessory Wing)',
    category: 'prayer',
    icon: <Flame className="w-5 h-5 text-[#DC2626]" />,
    image: '/images/fb/in-his-presence.jpg',
    badge: 'Campus Intercession',
    description:
      'Standing in the gap for the body of Christ, student welfare, examination seasons, and campus revival through fervent prayer.',
    schedule: 'Tuesdays 6:30 PM & Friday Dunamis Encounters',
  },
  {
    id: 'evangelism',
    name: 'Evangelism & Missions Committee',
    category: 'prayer',
    icon: <Globe2 className="w-5 h-5 text-[#FACC15]" />,
    image: '/images/fb/challenge-climax.jpg',
    badge: 'Soul Winning & Outreach',
    description:
      'Taking the gospel to campus halls, hostels, lecture blocks, Tarkwa mining townships, and rural mission fields.',
    schedule: 'Saturday Street & Hall Evangelism: 7:00 AM',
  },
  {
    id: 'bible-study',
    name: 'Bible Study & Discipleship Committee',
    category: 'service',
    icon: <BookOpen className="w-5 h-5 text-white" />,
    image: '/images/fb/hope-of-glory.jpg',
    badge: 'Doctrinal Grounding',
    description:
      'Facilitating systematic doctrinal studies, Sunday Bible discussions, new-believer follow-ups, and freshers discipleship.',
    schedule: 'Expository Preparatory Studies: Wednesdays 6:30 PM',
  },
  {
    id: 'organizing',
    name: 'Organizing, Ushering & Protocol',
    category: 'service',
    icon: <Boxes className="w-5 h-5 text-[#FACC15]" />,
    image: '/images/fb/arrival-moments.jpg',
    badge: 'Hospitality & Logistics',
    description:
      'Auditorium seating, warm member reception, stage management, venue setup, and major conference coordination.',
    schedule: 'Setup: Saturdays 5:00 PM & Sundays before service',
  },
  {
    id: 'drama',
    name: 'Creative Arts & Christian Drama',
    category: 'music',
    icon: <Sparkles className="w-5 h-5 text-[#DC2626]" />,
    image: '/images/fb/drama-dance.jpg',
    badge: 'Drama & Choreography',
    description:
      'Proclaiming the living gospel of Jesus Christ through stage drama productions, choreography, and spoken word.',
    schedule: 'Weekly Rehearsals • Fellowship Center',
  },
  {
    id: 'ladies-gents',
    name: "Ladies' & Gents' Wing",
    category: 'service',
    icon: <Users2 className="w-5 h-5 text-white" />,
    image: '/images/fb/praise-ministry.jpg',
    badge: 'PEMEN & Virtuous Ladies',
    description:
      'Nurturing godly young men (PEMEN) and virtuous women (Virtuous Ladies) for leadership, purity, and purposeful living.',
    schedule: 'Bi-Weekly Sessions • Alternate Saturdays 4:30 PM',
  },
  {
    id: 'bpc',
    name: 'Business & Political Chamber (BPC)',
    category: 'service',
    icon: <Briefcase className="w-5 h-5 text-[#FACC15]" />,
    image: '/images/fb/challenge-day2.jpg',
    badge: 'Governance & Enterprise',
    description:
      'Equipping Christian students for ethical governance, campus leadership, entrepreneurship, and financial stewardship.',
    schedule: 'Chamber Symposiums • Monthly Schedule',
  },
  {
    id: 'professional-guild',
    name: 'PENSA Professional Guild (PPG)',
    category: 'service',
    icon: <GraduationCap className="w-5 h-5 text-white" />,
    image: '/images/fb/alumni-spotlight.jpg',
    badge: 'Engineering & Alumni Mentorship',
    description:
      'Connecting undergraduate engineering and science students with alumni mentors, career clinics, and internships.',
    schedule: 'Mentorship Circles • Semester Academic Clinics',
  },
];

const CATEGORIES = [
  { id: 'all', label: 'All Departments' },
  { id: 'music', label: 'Music & Creative Arts' },
  { id: 'media', label: 'Media & Production' },
  { id: 'prayer', label: 'Prayer & Missions' },
  { id: 'service', label: 'Service & Wings' },
] as const;

export default function MinistriesPage() {
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]['id']>('all');

  const filtered =
    activeCategory === 'all'
      ? MINISTRIES
      : MINISTRIES.filter((m) => m.category === activeCategory);

  return (
    <div className="flex-1 bg-[#F8FAFD] pb-20 overflow-x-hidden">
      {/* Header Banner */}
      <section className="bg-[#020A1A] text-white pt-16 pb-24 px-4 sm:px-6 lg:px-8 border-b border-white/10 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[680px] h-[300px] bg-[#0038A8]/35 blur-[130px] rounded-full pointer-events-none animate-aurora" />
        <InteractiveStageSpotlight />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <Reveal direction="down" distance={16}>
            <div className="inline-flex items-center gap-3.5 sm:gap-5 bg-[#00205B]/80 px-5 py-2.5 rounded-2xl border border-white/15 shadow-2xl backdrop-blur-xl mb-6 ring-1 ring-[#FACC15]/25">
              <img
                src="/images/cop-logo.png"
                alt="The Church of Pentecost"
                className="h-7 sm:h-8 w-auto object-contain"
              />
              <div className="h-6 w-px bg-white/20 shrink-0" />
              <img
                src="/images/pensaumatofficial.jpg"
                alt="Official PENSA UMaT Crest"
                className="w-10 h-10 sm:w-11 sm:h-11 object-cover rounded-full bg-white p-0.5 ring-2 ring-[#FACC15]/70 shrink-0"
              />
              <div className="h-6 w-px bg-white/20 shrink-0" />
              <div className="flex items-center gap-2 shrink-0">
                <img
                  src="/images/umat-crest.png"
                  alt="University of Mines and Technology Crest"
                  className="h-9 sm:h-10 w-auto object-contain"
                />
                <div className="text-left leading-none">
                  <span className="text-xs sm:text-sm font-black tracking-tight text-white block">UMaT</span>
                  <span className="text-[9px] font-bold uppercase tracking-widest text-[#FACC15]/90 block mt-0.5">
                    Tarkwa
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="block">
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] font-extrabold text-[#FACC15] bg-[#FACC15]/10 border border-[#FACC15]/30 px-3.5 py-1 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626]" />
              Fellowship Arms of Service
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black tracking-[-0.03em] mt-4 text-white">
            <MaskedLine delay={0.1}>
              Ministries &amp; <span className="text-shimmer-gold">Departments</span>
            </MaskedLine>
          </h1>
          <Reveal delay={0.22}>
            <p className="mt-4 text-white/80 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
              Every student carries a grace and a calling. Explore the 10 active departments within PENSA UMaT where you can serve God and sharpen your gifts.
            </p>
          </Reveal>

          {/* Liquid Sliding Category Filter Bar */}
          <div className="mt-9 inline-flex items-center gap-1 bg-white/5 backdrop-blur-xl p-1.5 rounded-2xl border border-white/15 overflow-x-auto no-scrollbar max-w-full">
            {CATEGORIES.map((cat) => {
              const count =
                cat.id === 'all'
                  ? MINISTRIES.length
                  : MINISTRIES.filter((m) => m.category === cat.id).length;
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`relative px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors shrink-0 inline-flex items-center gap-1.5 ${
                    active ? 'text-[#00205B]' : 'text-white/80 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="ministry-cat-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-[#FACC15] shadow-lg"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                  <span
                    className={`relative z-10 px-1.5 py-0.2 rounded-md text-[10px] font-black tabular-nums ${
                      active ? 'bg-[#00205B]/15 text-[#00205B]' : 'bg-white/10 text-white/75'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Physics-Animated 3D Tilt Ministries Grid */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((min, idx) => (
              <motion.div
                layout
                key={min.id}
                initial={{ opacity: 0, scale: 0.94, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.05, 0.25), ease: CINEMA_EASE }}
              >
                <TiltSpotlightCard
                  maxTilt={4.5}
                  spotlightColor="rgba(250, 204, 21, 0.18)"
                  className="bg-white rounded-3xl border border-[#00205B]/10 hover:border-[#FACC15]/80 shadow-md hover:shadow-2xl flex flex-col justify-between overflow-hidden group transition-all duration-300"
                >
                  {/* Card Header Photo */}
                  <div className="h-56 relative overflow-hidden bg-[#04112B] flex flex-col justify-between p-5 text-white">
                    {min.image && (
                      <img
                        src={min.image}
                        alt={min.name}
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover object-center brightness-[0.85] group-hover:brightness-105 group-hover:scale-110 transition-all duration-700 ease-out"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#020A1A] via-[#04112B]/45 to-[#04112B]/25" />

                    <div className="relative z-10 flex items-center justify-between gap-2">
                      <div className="w-11 h-11 rounded-2xl bg-[#00205B]/85 backdrop-blur-md border border-white/15 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                        {min.icon}
                      </div>
                      <span className="text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-lg bg-[#04112B]/85 backdrop-blur-md border border-white/15 text-[#FACC15]">
                        {min.badge}
                      </span>
                    </div>

                    <div className="relative z-10">
                      <h3 className="text-xl sm:text-2xl font-black text-white group-hover:text-[#FACC15] transition-colors tracking-tight">
                        {min.name}
                      </h3>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 flex-1 flex flex-col justify-between text-xs">
                    <p className="leading-relaxed mb-5 text-slate-600 text-xs sm:text-sm">
                      {min.description}
                    </p>

                    <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 text-xs text-[#00205B] font-bold">
                        <Clock className="w-3.5 h-3.5 text-[#0038A8] shrink-0" />
                        <span>{min.schedule}</span>
                      </span>
                      <Link
                        href="/register"
                        className="btn-sheen px-4 py-2.5 rounded-xl bg-[#00205B] hover:bg-[#0038A8] text-white font-extrabold text-xs inline-flex items-center gap-1.5 self-start sm:self-auto transition-colors shadow-md shrink-0 group/btn"
                      >
                        <span>Join Department</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#FACC15] group-hover/btn:translate-x-0.5 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </TiltSpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>
    </div>
  );
}
