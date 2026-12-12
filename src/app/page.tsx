'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import CampusLifeGallery from '@/components/CampusLifeGallery';
import ServiceCountdown from '@/components/ServiceCountdown';
import PhotoMarquee from '@/components/motion/PhotoMarquee';
import WeeklyServicesShowcase from '@/components/motion/WeeklyServicesShowcase';
import {
  CINEMA_EASE,
  Reveal,
  MaskedLine,
  CurtainImage,
  TiltSpotlightCard,
  Magnetic,
  ParallaxLayer,
  AnimatedCounter,
  InteractiveStageSpotlight,
} from '@/components/motion/MotionPrimitives';
import {
  Users,
  Compass,
  ArrowRight,
  Award,
  CheckCircle2,
  Sparkles,
  Church,
  ChevronRight,
  ChevronLeft,
  Camera,
  ChevronDown,
} from 'lucide-react';

const SLIDE_DURATION_MS = 6500;

const HERO_SLIDES = [
  {
    image: '/images/fb/challenge-climax.jpg',
    label: "Challenge '26",
    caption: "The Climax of Challenge '26 • UMaT Main Auditorium",
  },
  {
    image: '/images/fb/worship-adoration.jpg',
    label: 'Worship',
    caption: 'Deep Campus Worship & Prophetic Adoration',
  },
  {
    image: '/images/fb/heralds-of-zion.jpg',
    label: 'Heralds of Zion',
    caption: 'Heralds of Zion • Sounds from Heaven',
  },
  {
    image: '/images/fb/in-his-presence.jpg',
    label: 'Dunamis Vigil',
    caption: 'Dunamis Friday Encounters • Hearts Aligned with God',
  },
  {
    image: '/images/fb/praise-ministry.jpg',
    label: 'Sunday Praise',
    caption: 'Joyful Praise & Celebration • UMaT Tarkwa',
  },
];

const FEATURED_MINISTRIES = [
  {
    name: 'Heralds of Zion (Music)',
    role: 'Praise & Prophetic Worship',
    image: '/images/fb/heralds-of-zion.jpg',
    desc: 'Leading the campus in high praises, choral ministration, and intimate worship.',
  },
  {
    name: 'Creative Arts & Drama',
    role: 'Theater & Choreography',
    image: '/images/fb/drama-dance.jpg',
    desc: 'Proclaiming the living gospel through stage drama, choreography, and spoken word.',
  },
  {
    name: 'Prayer Force & Missions',
    role: 'Intercession & Evangelism',
    image: '/images/fb/challenge-day2.jpg',
    desc: 'Standing in the gap for students and taking Christ to Tarkwa communities.',
  },
  {
    name: 'Professional Guild (PPG)',
    role: 'Engineering & Alumni Mentorship',
    image: '/images/fb/alumni-spotlight.jpg',
    desc: 'Bridging undergraduate engineering & science training with accomplished alumni.',
  },
];

export default function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => clearInterval(timer);
  }, []);

  const stats = [
    { label: 'Active Student Members', to: 1200, suffix: '+', icon: <Users className="w-4 h-4 text-[#FACC15]" /> },
    { label: 'Residential Cell Zones', to: 3, suffix: ' Zones', icon: <Compass className="w-4 h-4 text-[#DC2626]" /> },
    { label: 'Ministries & Wings', to: 10, suffix: ' Arms', icon: <Award className="w-4 h-4 text-[#FACC15]" /> },
    { label: 'Sunday Worship Sessions', to: 2, suffix: ' Services', icon: <Church className="w-4 h-4 text-white" /> },
  ];

  return (
    <div className="flex-1 bg-[#F8FAFD] pb-20 overflow-x-hidden">
      {/* ===================== FULL-BLEED CINEMA HERO STAGE ===================== */}
      <section className="relative min-h-[90vh] bg-[#020A1A] text-white flex flex-col justify-center overflow-hidden border-b border-white/10">
        {/* Animated Clip-Path + Ken Burns Photography Backdrop */}
        <AnimatePresence mode="sync">
          <motion.div
            key={HERO_SLIDES[currentSlide].image}
            initial={{ opacity: 0, scale: 1.12 }}
            animate={{ opacity: 0.44, scale: 1.02 }}
            exit={{ opacity: 0, scale: 1.0 }}
            transition={{
              opacity: { duration: 1.1, ease: CINEMA_EASE },
              scale: { duration: 7, ease: 'linear' },
            }}
            className="absolute inset-0 z-0 pointer-events-none"
          >
            <img
              src={HERO_SLIDES[currentSlide].image}
              alt={HERO_SLIDES[currentSlide].caption}
              className="w-full h-full object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>

        {/* Cursor-Tracking Interactive Spotlight + Aurora Orbs */}
        <InteractiveStageSpotlight />
        <div className="absolute inset-0 bg-gradient-to-b from-[#020A1A]/80 via-[#04112B]/65 to-[#020A1A] pointer-events-none z-[1]" />
        <div className="absolute -top-24 -left-24 w-[480px] h-[480px] rounded-full bg-[#0038A8]/35 blur-[140px] animate-aurora pointer-events-none z-[1]" />
        <div className="absolute -bottom-24 -right-24 w-[420px] h-[420px] rounded-full bg-[#DC2626]/20 blur-[140px] animate-aurora-delayed pointer-events-none z-[1]" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 sm:pt-16 sm:pb-24 relative z-10 w-full">
          <div className="flex flex-col items-center text-center">
            {/* Floating Tri-Crest Institutional Seal */}
            <motion.div
              initial={{ opacity: 0, y: -18, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.75, ease: CINEMA_EASE }}
              className="inline-flex items-center gap-3.5 sm:gap-5 bg-[#00205B]/80 px-5 py-2.5 rounded-2xl border border-white/15 shadow-2xl shadow-black/40 backdrop-blur-xl mb-6 ring-1 ring-[#FACC15]/25"
            >
              <img
                src="/images/cop-logo.png"
                alt="The Church of Pentecost"
                className="h-7 sm:h-8 w-auto object-contain drop-shadow"
              />
              <div className="h-6 w-px bg-white/20 shrink-0" />
              <img
                src="/images/pensaumatofficial.jpg"
                alt="Official PENSA UMaT Logo"
                className="w-10 h-10 sm:w-11 sm:h-11 object-cover rounded-full bg-white p-0.5 ring-2 ring-[#FACC15]/70 shadow-lg shrink-0"
              />
              <div className="h-6 w-px bg-white/20 shrink-0" />
              <div className="flex items-center gap-2 shrink-0">
                <img
                  src="/images/umat-crest.png"
                  alt="University of Mines and Technology Crest"
                  className="h-9 sm:h-10 w-auto object-contain drop-shadow"
                />
                <div className="text-left leading-none">
                  <span className="text-xs sm:text-sm font-black tracking-tight text-white block">UMaT</span>
                  <span className="text-[9px] font-bold uppercase tracking-widest text-[#FACC15]/90 block mt-0.5">
                    Tarkwa
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Pulsing Institutional Pill */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.12, ease: CINEMA_EASE }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#FACC15]/35 bg-[#FACC15]/10 backdrop-blur-md text-[#FACC15] text-[11px] font-extrabold mb-5 tracking-[0.2em] uppercase shadow-lg"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#DC2626] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#DC2626]" />
              </span>
              <span>Pentecost Students &amp; Associates &bull; UMaT Tarkwa</span>
            </motion.div>

            {/* Kinetic Masked Cinema Display Typography */}
            <h1 className="text-4xl sm:text-6xl lg:text-[4.4rem] font-black tracking-[-0.035em] text-white leading-[1.04] max-w-5xl">
              <MaskedLine delay={0.18}>Mining the</MaskedLine>
              <MaskedLine delay={0.3}>
                <span className="text-shimmer-gold">Treasures in People</span>
              </MaskedLine>
              <MaskedLine delay={0.42}>for Christ</MaskedLine>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.52, ease: CINEMA_EASE }}
              className="mt-5 text-white/80 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto leading-relaxed"
            >
              A Spirit-filled campus sanctuary of fervent prayer, sound biblical doctrine, and engineering excellence at Ghana&apos;s premier University of Mines and Technology.
            </motion.p>

            {/* Magnetic Action Suite */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.64, ease: CINEMA_EASE }}
              className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 w-full sm:w-auto"
            >
              <Magnetic className="w-full sm:w-auto">
                <Link
                  href="/register"
                  className="btn-sheen w-full sm:w-auto px-8 py-4 rounded-2xl bg-[#FACC15] hover:bg-yellow-300 text-[#00205B] text-sm font-black shadow-[0_14px_40px_-8px_rgba(250,204,21,0.55)] transition-all active:scale-[0.98] flex items-center justify-center gap-2 group"
                >
                  <span>2025/2026 Membership Census</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Magnetic>

              <div className="grid grid-cols-2 sm:flex items-center gap-2.5">
                <Magnetic>
                  <Link
                    href="/ministries"
                    className="block px-6 py-4 rounded-2xl border border-white/20 bg-white/10 hover:bg-white/20 hover:border-[#FACC15]/50 text-white text-xs sm:text-sm font-bold transition-all backdrop-blur-md text-center"
                  >
                    10 Ministries
                  </Link>
                </Magnetic>
                <Magnetic>
                  <Link
                    href="/family-units"
                    className="block px-6 py-4 rounded-2xl border border-white/20 bg-white/5 hover:bg-white/15 hover:border-[#FACC15]/50 text-white text-xs sm:text-sm font-bold transition-all backdrop-blur-md text-center"
                  >
                    Hostel Cells &rarr;
                  </Link>
                </Magnetic>
              </div>
            </motion.div>

            {/* Interactive Cinema Filmstrip Dock with Live Progress Bar */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.76, ease: CINEMA_EASE }}
              className="mt-10 w-full max-w-3xl"
            >
              <div className="flex items-center justify-between text-[11px] text-white/70 mb-2.5 px-1">
                <span className="inline-flex items-center gap-1.5 font-semibold truncate">
                  <Camera className="w-3.5 h-3.5 text-[#FACC15] shrink-0" />
                  <span className="truncate">{HERO_SLIDES[currentSlide].caption}</span>
                </span>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
                    aria-label="Previous hero photo"
                    className="p-1.5 rounded-lg bg-white/10 hover:bg-[#FACC15] hover:text-[#00205B] transition-colors"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
                    aria-label="Next hero photo"
                    className="p-1.5 rounded-lg bg-white/10 hover:bg-[#FACC15] hover:text-[#00205B] transition-colors"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-5 gap-2 sm:gap-3 bg-[#04112B]/70 backdrop-blur-xl p-2 rounded-2xl border border-white/15 shadow-2xl">
                {HERO_SLIDES.map((slide, idx) => {
                  const active = idx === currentSlide;
                  return (
                    <button
                      key={slide.image}
                      type="button"
                      onClick={() => setCurrentSlide(idx)}
                      className={`group relative rounded-xl overflow-hidden aspect-[16/10] border transition-all duration-300 ${
                        active
                          ? 'border-[#FACC15] ring-2 ring-[#FACC15]/30 scale-[1.03]'
                          : 'border-white/10 opacity-55 hover:opacity-95'
                      }`}
                    >
                      <img
                        src={slide.image}
                        alt={slide.label}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#020A1A]/85 via-transparent to-transparent" />
                      <span className="hidden sm:block absolute bottom-1.5 left-2 right-2 text-[10px] font-bold text-white truncate text-left">
                        {slide.label}
                      </span>
                      {active && (
                        <motion.div
                          key={`progress-${currentSlide}`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: SLIDE_DURATION_MS / 1000, ease: 'linear' }}
                          className="absolute bottom-0 left-0 right-0 h-[3px] origin-left bg-[#FACC15]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </motion.div>

            {/* Live Count-Up Institutional Metrics Strip */}
            <div className="mt-10 pt-8 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 w-full max-w-4xl text-left">
              {stats.map((s, idx) => (
                <Reveal key={s.label} delay={0.1 + idx * 0.08} direction="up" distance={20}>
                  <TiltSpotlightCard
                    maxTilt={6}
                    spotlightColor="rgba(250, 204, 21, 0.2)"
                    className="bg-white/[0.06] border border-white/15 rounded-2xl p-4 backdrop-blur-md hover:border-[#FACC15]/50 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xl sm:text-2xl font-black text-white tracking-tight">
                        <AnimatedCounter to={s.to} suffix={s.suffix} />
                      </span>
                      <span className="p-1.5 rounded-lg bg-white/10">{s.icon}</span>
                    </div>
                    <span className="text-xs text-white/70 font-medium block">{s.label}</span>
                  </TiltSpotlightCard>
                </Reveal>
              ))}
            </div>

            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="mt-8 text-white/40 hidden sm:flex flex-col items-center gap-1"
              aria-hidden="true"
            >
              <span className="text-[10px] uppercase tracking-[0.25em] font-bold">Scroll to explore</span>
              <ChevronDown className="w-4 h-4 text-[#FACC15]/70" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===================== FLOATING SERVICE COUNTDOWN ===================== */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-9 relative z-20">
        <Reveal direction="scale" distance={24}>
          <ServiceCountdown />
        </Reveal>
      </section>

      {/* ===================== SCROLL-PARALLAX EDITORIAL IDENTITY ===================== */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          <Reveal direction="right" className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2.5 text-xs uppercase font-extrabold text-[#DC2626] tracking-[0.2em]">
              <span className="w-8 h-[2px] bg-[#DC2626]" />
              <span>Our Identity &amp; Campus Mandate</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-black text-[#00205B] tracking-tight leading-[1.1]">
              A Spiritual Home for Scholars &amp; Future Leaders
            </h2>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Rigorous engineering, geoscience, and computing programmes at UMaT demand discipline and resilience. PENSA UMaT surrounds every student with fervent prayer, doctrinal depth, peer academic tutorials, and residential family care.
            </p>

            {/* 3D Tilt Scripture Card */}
            <TiltSpotlightCard
              maxTilt={5}
              spotlightColor="rgba(0, 56, 168, 0.14)"
              className="p-6 rounded-2xl bg-white border border-[#00205B]/15 shadow-lg shadow-[#04112B]/5 relative overflow-hidden"
            >
              <div className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-[#FACC15] via-[#DC2626] to-[#0038A8]" />
              <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#0038A8] block mb-1.5">
                Fellowship Motto &bull; Colossians 1:27
              </span>
              <p className="font-serif italic text-xl sm:text-2xl font-bold text-[#00205B]">
                &ldquo;Christ in You, the Hope of Glory&rdquo;
              </p>
            </TiltSpotlightCard>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Magnetic>
                <Link
                  href="/about"
                  className="btn-sheen inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#00205B] hover:bg-[#0038A8] text-white text-xs sm:text-sm font-extrabold transition-colors shadow-lg shadow-[#00205B]/20 group"
                >
                  <span>Our Story &amp; Core Pillars</span>
                  <ArrowRight className="w-4 h-4 text-[#FACC15] group-hover:translate-x-1 transition-transform" />
                </Link>
              </Magnetic>
              <Link
                href="/family-units"
                className="text-xs sm:text-sm font-bold text-[#0038A8] hover:text-[#DC2626] transition-colors"
              >
                Locate your hostel cell &rarr;
              </Link>
            </div>
          </Reveal>

          {/* Opposite-Direction Scroll-Parallax 3-Photo Editorial Collage */}
          <div className="lg:col-span-6 relative">
            <div className="grid grid-cols-2 gap-4 sm:gap-5 items-start">
              <ParallaxLayer offset={28}>
                <CurtainImage
                  src="/images/fb/freshers-akwaaba.jpg"
                  alt="Freshers Akwaaba Service"
                  badge="Welcome Family"
                  caption="Freshers Akwaaba Service"
                  className="rounded-3xl aspect-[4/5] shadow-2xl shadow-[#04112B]/20"
                />
              </ParallaxLayer>

              <ParallaxLayer offset={-28} className="mt-10">
                <CurtainImage
                  src="/images/fb/arrival-moments.jpg"
                  alt="Sunday Fellowship Brotherhood"
                  badge="Tarkwa Campus"
                  caption="Sunday Morning Brotherhood"
                  delay={0.18}
                  className="rounded-3xl aspect-[4/5] shadow-2xl shadow-[#04112B]/20"
                />
              </ParallaxLayer>
            </div>

            {/* Floating Levitating Third Accent Photo Pill */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.35, ease: CINEMA_EASE }}
              className="hidden sm:flex items-center gap-3 absolute left-1/2 -translate-x-1/2 -bottom-6 z-20 bg-[#04112B]/95 backdrop-blur-xl text-white p-2.5 pr-5 rounded-2xl border border-[#FACC15]/40 shadow-2xl animate-float-slow"
            >
              <img
                src="/images/fb/hope-of-glory.jpg"
                alt="PENSA UMaT Gathering"
                className="w-12 h-12 rounded-xl object-cover ring-2 ring-[#FACC15]/50"
              />
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#FACC15] block">
                  UMaT Main Auditorium
                </span>
                <span className="text-xs font-bold text-white">2 Spirit-Filled Sunday Sessions</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===================== DUAL COUNTER-SCROLLING PHOTO MARQUEE ===================== */}
      <PhotoMarquee />

      {/* ===================== INTERACTIVE EXPANDING SERVICE PILLARS ===================== */}
      <WeeklyServicesShowcase />

      {/* ===================== MAGAZINE BENTO CAMPUS LIFE GALLERY ===================== */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <CampusLifeGallery />
      </section>

      {/* ===================== 3D TILT MINISTRIES SHOWCASE ===================== */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between mb-9 pb-5 border-b border-[#00205B]/10 gap-4">
          <div>
            <span className="text-xs uppercase font-extrabold text-[#DC2626] tracking-[0.2em] block mb-1.5">
              Arms of Service
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-[#00205B] tracking-tight">
              Ministries &amp; Wings
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-2">
              Deploy your spiritual gifts, technical skills, and leadership potential across 10 active departments.
            </p>
          </div>
          <Link
            href="/ministries"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#00205B] hover:bg-[#0038A8] text-white text-xs font-bold transition-colors self-start sm:self-auto shadow-md group"
          >
            <span>Explore All 10 Ministries</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#FACC15] group-hover:translate-x-1 transition-transform" />
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURED_MINISTRIES.map((min, idx) => (
            <Reveal key={min.name} delay={idx * 0.08}>
              <TiltSpotlightCard
                maxTilt={6}
                spotlightColor="rgba(0, 56, 168, 0.2)"
                className="bg-white rounded-3xl border border-[#00205B]/10 hover:border-[#FACC15]/80 shadow-sm hover:shadow-2xl overflow-hidden flex flex-col justify-between group transition-all duration-300"
              >
                <Link href="/ministries" className="flex flex-col h-full">
                  <div className="aspect-[16/11] relative overflow-hidden bg-[#04112B]">
                    <img
                      src={min.image}
                      alt={min.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#04112B]/90 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-3 text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-lg bg-[#00205B]/90 backdrop-blur-md text-[#FACC15] border border-white/15">
                      {min.role}
                    </span>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-base font-extrabold text-[#00205B] group-hover:text-[#0038A8] transition-colors leading-snug mb-1.5">
                        {min.name}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed mb-4">{min.desc}</p>
                    </div>
                    <span className="text-xs font-extrabold text-[#DC2626] inline-flex items-center gap-1">
                      <span>Explore department</span>
                      <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </Link>
              </TiltSpotlightCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ===================== HOLOGRAPHIC MEMBERSHIP CENSUS CTA ===================== */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal direction="scale">
          <div className="p-[2px] rounded-[2rem] holographic-gold-border shadow-2xl shadow-[#04112B]/25">
            <div className="bg-gradient-to-br from-[#020A1A] via-[#00205B] to-[#04112B] rounded-[calc(2rem-2px)] p-7 sm:p-12 lg:p-14 text-white relative overflow-hidden">
              <InteractiveStageSpotlight />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8 space-y-4">
                  <div className="inline-flex items-center gap-2 bg-[#FACC15]/15 border border-[#FACC15]/35 px-3.5 py-1 rounded-full">
                    <Sparkles className="w-3.5 h-3.5 text-[#FACC15]" />
                    <span className="text-[11px] uppercase font-extrabold text-[#FACC15] tracking-widest">
                      2025/2026 Academic Session Census
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-[1.1]">
                    Ensure Your Fellowship &amp; <span className="text-shimmer-gold">Hostel Cell</span> Record Is Active
                  </h2>

                  <p className="text-white/80 text-xs sm:text-sm leading-relaxed max-w-2xl">
                    All freshmen, continuing students, postgraduates, and associates are invited to complete the annual membership census — connecting you with your residential shepherd, department, and welfare network in under two minutes.
                  </p>

                  <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-white/90">
                    {[
                      'KT Hall, Chamber, Gold Refinery & Off-Campus Cells',
                      'Peer Academic & Engineering Tutorial Circles',
                      '10 Ministry Departments & Service Wings',
                      'Direct Pastoral Care & Welfare Support',
                    ].map((item) => (
                      <div key={item} className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#FACC15] shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-4 flex flex-col gap-3 lg:items-end">
                  <Magnetic className="w-full lg:w-auto">
                    <Link
                      href="/register"
                      className="btn-sheen w-full lg:w-auto px-8 py-4 rounded-2xl bg-[#FACC15] hover:bg-yellow-300 text-[#00205B] text-sm font-black shadow-xl shadow-black/30 transition-all active:scale-[0.98] flex items-center justify-center gap-2 group"
                    >
                      <span>Complete Census Online</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Magnetic>
                  <Link
                    href="/family-units"
                    className="w-full lg:w-auto px-8 py-3.5 rounded-2xl border border-white/20 bg-white/10 hover:bg-white/15 text-white text-xs sm:text-sm font-bold transition-all text-center backdrop-blur-md"
                  >
                    Preview Residential Cells
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
