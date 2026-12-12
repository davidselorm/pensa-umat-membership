'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import CampusLifeGallery from '@/components/CampusLifeGallery';
import ServiceCountdown from '@/components/ServiceCountdown';
import {
  Clock,
  MapPin,
  Users,
  Compass,
  ArrowRight,
  Award,
  CheckCircle2,
  Sparkles,
  Church,
  ChevronRight,
  ChevronLeft,
  Camera
} from 'lucide-react';

const HERO_SLIDES = [
  {
    image: '/images/fb/challenge-climax.jpg',
    caption: "The Climax of Challenge '26 • UMaT Main Auditorium",
  },
  {
    image: '/images/fb/worship-adoration.jpg',
    caption: 'Deep Campus Worship & Prophetic Adoration',
  },
  {
    image: '/images/fb/heralds-of-zion.jpg',
    caption: 'Heralds of Zion • Music & Prophetic Praise',
  },
  {
    image: '/images/fb/in-his-presence.jpg',
    caption: 'Dunamis Friday Encounters • Hearts Aligned with God',
  },
];

const WEEKLY_SERVICES = [
  {
    title: 'Sunday Divine Service',
    badge: 'Main Gathering',
    time: '7:30 AM & 9:30 AM (2 Sessions)',
    venue: 'UMaT Main Auditorium',
    desc: 'High praises, anointed worship, sound biblical exposition, and warm fellowship.',
    image: '/images/fb/worship-adoration.jpg',
  },
  {
    title: 'Midweek Teaching Service',
    badge: 'Word & Miracles',
    time: 'Wednesdays • 6:30 PM – 8:15 PM',
    venue: 'Campus Fellowship Center',
    desc: 'Systematic doctrinal grounding, practical Christian student living, and prayer.',
    image: '/images/fb/hope-of-glory.jpg',
  },
  {
    title: 'Dunamis Prayer Vigils',
    badge: 'Holy Ghost Encounter',
    time: 'Fridays • 9:00 PM (Bi-Weekly)',
    venue: 'Auditorium / Fellowship Center',
    desc: 'Fervent intercession, academic breakthrough prayers, and spiritual renewal.',
    image: '/images/fb/in-his-presence.jpg',
  },
  {
    title: 'Residential Family Units',
    badge: 'Hostel Cells',
    time: 'Sundays • 4:30 PM – 5:30 PM',
    venue: 'KT Hall, Chamber & Off-Campus',
    desc: 'Pastoral care, interactive Bible discussions, and close brotherhood in your hall.',
    image: '/images/fb/arrival-moments.jpg',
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
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const stats = [
    { label: 'Active Student Members', value: '1,200+', icon: <Users className="w-4 h-4 text-[#FACC15]" /> },
    { label: 'Residential Cell Zones', value: '3 Zones', icon: <Compass className="w-4 h-4 text-[#DC2626]" /> },
    { label: 'Ministries & Wings', value: '10 Arms', icon: <Award className="w-4 h-4 text-[#FACC15]" /> },
    { label: 'Sunday Worship Sessions', value: '2 Services', icon: <Church className="w-4 h-4 text-white" /> },
  ];

  return (
    <div className="flex-1 bg-[#F8FAFD] pb-20 overflow-x-hidden">
      {/* ===================== CINEMATIC EDITORIAL HERO ===================== */}
      <section className="relative bg-[#04112B] text-white overflow-hidden border-b border-white/10">
        {/* Cross-Fading Photography Backdrop */}
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.image}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              idx === currentSlide ? 'opacity-35' : 'opacity-0 pointer-events-none'
            }`}
          >
            <img
              src={slide.image}
              alt={slide.caption}
              className={`w-full h-full object-cover object-center transition-transform duration-[7000ms] ease-out ${
                idx === currentSlide ? 'scale-105' : 'scale-100'
              }`}
            />
          </div>
        ))}

        {/* Layered Institutional Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#04112B]/80 via-[#04112B]/75 to-[#04112B] pointer-events-none" />
        <div className="absolute inset-0 bg-institutional-grid pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[360px] bg-[#0038A8]/35 blur-[130px] rounded-full pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-20 sm:pt-20 sm:pb-24 relative z-10">
          <div className="flex flex-col items-center text-center">
            {/* Tri-Crest Institutional Seal */}
            <div className="inline-flex items-center gap-3 bg-[#00205B]/80 px-4 py-2 rounded-2xl border border-white/15 shadow-2xl backdrop-blur-md mb-6">
              <img
                src="/images/cop-logo.png"
                alt="The Church of Pentecost"
                className="w-9 h-9 sm:w-10 sm:h-10 object-contain"
              />
              <div className="h-5 w-px bg-white/20" />
              <img
                src="/images/pensaumatofficial.jpg"
                alt="Official PENSA UMaT Logo"
                className="w-10 h-10 sm:w-11 sm:h-11 object-contain rounded-full ring-2 ring-[#FACC15]/40"
              />
              <div className="h-5 w-px bg-white/20" />
              <img
                src="/images/umat-logo.jpg"
                alt="UMaT Crest"
                className="w-8 h-8 sm:w-9 sm:h-9 object-contain rounded-md"
              />
            </div>

            {/* Chapter Kicker */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#FACC15]/30 bg-[#FACC15]/10 text-[#FACC15] text-[11px] font-bold mb-5 tracking-widest uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626]" />
              <span>Pentecost Students &amp; Associates &bull; UMaT Tarkwa</span>
            </div>

            {/* Editorial Display Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-[3.65rem] font-black tracking-[-0.03em] text-white leading-[1.08] max-w-4xl">
              Mining the <span className="text-[#FACC15]">Treasures in People</span> for Christ
            </h1>

            <p className="mt-5 text-white/80 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto leading-relaxed">
              A vibrant campus sanctuary of prayer, sound doctrine, and engineering excellence at the University of Mines and Technology, Tarkwa.
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 w-full sm:w-auto">
              <Link
                href="/register"
                className="px-7 py-3.5 rounded-xl bg-[#FACC15] hover:bg-yellow-300 text-[#00205B] text-sm font-extrabold shadow-xl shadow-black/30 transition-all active:scale-[0.99] flex items-center justify-center gap-2 group"
              >
                <span>2025/2026 Membership Census</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>

              <div className="grid grid-cols-2 sm:flex items-center gap-2.5">
                <Link
                  href="/ministries"
                  className="px-5 py-3.5 rounded-xl border border-white/20 bg-white/10 hover:bg-white/15 text-white text-xs sm:text-sm font-semibold transition-all backdrop-blur-sm text-center"
                >
                  Ministries
                </Link>
                <Link
                  href="/family-units"
                  className="px-5 py-3.5 rounded-xl border border-white/20 bg-white/5 hover:bg-white/15 text-white text-xs sm:text-sm font-semibold transition-all backdrop-blur-sm text-center"
                >
                  Hostel Cells &rarr;
                </Link>
              </div>
            </div>

            {/* Live Slide Caption & Carousel Controls */}
            <div className="mt-9 inline-flex items-center gap-3 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-xs text-white/75">
              <button
                type="button"
                onClick={() => setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
                aria-label="Previous slide"
                className="p-1 rounded-full hover:bg-white/10 text-white/70 hover:text-white transition-colors"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium max-w-[220px] sm:max-w-none truncate">
                <Camera className="w-3 h-3 text-[#FACC15] shrink-0" />
                <span className="truncate">{HERO_SLIDES[currentSlide].caption}</span>
              </span>
              <div className="hidden sm:flex items-center gap-1.5 pl-1">
                {HERO_SLIDES.map((s, i) => (
                  <button
                    key={s.image}
                    type="button"
                    onClick={() => setCurrentSlide(i)}
                    aria-label={`Go to slide ${i + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      currentSlide === i ? 'w-5 bg-[#FACC15]' : 'w-1.5 bg-white/30 hover:bg-white/60'
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
                aria-label="Next slide"
                className="p-1 rounded-full hover:bg-white/10 text-white/70 hover:text-white transition-colors"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Institutional Stats Strip */}
            <div className="mt-10 pt-8 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 w-full max-w-4xl text-left">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="bg-white/[0.06] border border-white/10 rounded-2xl p-4 backdrop-blur-md hover:border-[#FACC15]/40 transition-colors"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xl sm:text-2xl font-black text-white tabular-nums tracking-tight">
                      {s.value}
                    </span>
                    <span className="p-1.5 rounded-lg bg-white/10">{s.icon}</span>
                  </div>
                  <span className="text-xs text-white/70 font-medium block">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===================== FLOATING SERVICE COUNTDOWN ===================== */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        <ServiceCountdown />
      </section>

      {/* ===================== CHAPTER IDENTITY & WELCOME ===================== */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs uppercase font-extrabold text-[#DC2626] tracking-widest">
              <span className="w-6 h-0.5 bg-[#DC2626]" />
              <span>Our Identity &amp; Campus Mandate</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-black text-[#00205B] tracking-tight leading-[1.15]">
              A Spiritual Home for Scholars &amp; Future Leaders in Tarkwa
            </h2>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Rigorous engineering, geoscience, and computing programmes at UMaT demand discipline and resilience. PENSA UMaT surrounds every student with fervent prayer, doctrinal depth, peer academic tutorials, and residential family care.
            </p>

            {/* Editorial Scripture Block */}
            <div className="p-5 rounded-2xl bg-white border border-[#00205B]/10 shadow-sm relative overflow-hidden">
              <div className="absolute inset-y-0 left-0 w-1.5 bg-[#FACC15]" />
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#0038A8] block mb-1">
                Fellowship Motto &bull; Colossians 1:27
              </span>
              <p className="font-serif italic text-lg sm:text-xl font-semibold text-[#00205B]">
                &ldquo;Christ in You, the Hope of Glory&rdquo;
              </p>
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-5">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#00205B] hover:bg-[#0038A8] text-white text-xs font-bold transition-colors shadow-sm group"
              >
                <span>Our Story &amp; Core Pillars</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#FACC15] group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/family-units"
                className="text-xs font-bold text-[#0038A8] hover:text-[#DC2626] transition-colors"
              >
                Locate your hostel cell &rarr;
              </Link>
            </div>
          </div>

          {/* Staggered Dual-Photo Composition */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4 sm:gap-5 items-start">
            <div className="rounded-2xl overflow-hidden shadow-xl border border-[#00205B]/10 bg-white">
              <div className="aspect-[4/5] relative overflow-hidden bg-[#04112B]">
                <img
                  src="/images/fb/freshers-akwaaba.jpg"
                  alt="Freshers Akwaaba Service"
                  loading="lazy"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#04112B]/80 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 right-3 text-[11px] font-bold text-white">
                  Freshers Akwaaba Welcome
                </span>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden shadow-xl border border-[#00205B]/10 bg-white mt-8">
              <div className="aspect-[4/5] relative overflow-hidden bg-[#04112B]">
                <img
                  src="/images/fb/arrival-moments.jpg"
                  alt="Sunday Fellowship Brotherhood"
                  loading="lazy"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#04112B]/80 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 right-3 text-[11px] font-bold text-white">
                  Sunday Fellowship Brotherhood
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== WEEKLY WORSHIP RHYTHM ===================== */}
      <section className="bg-[#04112B] text-white py-16 sm:py-20 border-y border-white/10 relative overflow-hidden">
        <div className="absolute inset-0 bg-institutional-grid pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 pb-5 border-b border-white/10 gap-4">
            <div>
              <span className="text-xs uppercase font-extrabold text-[#FACC15] tracking-widest block mb-1.5">
                Weekly Worship Rhythm
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                Campus Gathering Schedule
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-white/65 max-w-md">
              Join students from every hall and engineering faculty across the week for worship, the Word, and residential cell life.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WEEKLY_SERVICES.map((svc) => (
              <div
                key={svc.title}
                className="bg-[#00205B]/70 border border-white/10 rounded-2xl overflow-hidden flex flex-col justify-between hover:border-[#FACC15]/50 card-hover group backdrop-blur-sm"
              >
                <div className="aspect-[16/10] relative overflow-hidden bg-[#04112B]">
                  <img
                    src={svc.image}
                    alt={svc.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#00205B] via-[#00205B]/25 to-transparent" />
                  <span className="absolute top-3 left-3 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg bg-[#04112B]/85 backdrop-blur-md text-[#FACC15] border border-white/15">
                    {svc.badge}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-extrabold text-white group-hover:text-[#FACC15] transition-colors leading-snug mb-2">
                      {svc.title}
                    </h3>
                    <p className="text-xs text-white/70 leading-relaxed mb-5">{svc.desc}</p>
                  </div>

                  <div className="pt-3.5 border-t border-white/10 space-y-1.5 text-xs">
                    <div className="flex items-center gap-2 text-[#FACC15] font-bold">
                      <Clock className="w-3.5 h-3.5 shrink-0" />
                      <span>{svc.time}</span>
                    </div>
                    <div className="flex items-center gap-2 text-white/75">
                      <MapPin className="w-3.5 h-3.5 shrink-0 text-[#DC2626]" />
                      <span>{svc.venue}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== OFFICIAL CAMPUS PHOTOGRAPHY GALLERY ===================== */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <CampusLifeGallery />
      </section>

      {/* ===================== MINISTRIES & DEPARTMENTS PREVIEW ===================== */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 pb-4 border-b border-[#00205B]/10 gap-4">
          <div>
            <span className="text-xs uppercase font-extrabold text-[#DC2626] tracking-widest block mb-1.5">
              Arms of Service
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-[#00205B] tracking-tight">
              Ministries &amp; Wings
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1.5">
              Deploy your spiritual gifts, technical skills, and leadership potential across 10 active departments.
            </p>
          </div>
          <Link
            href="/ministries"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-[#00205B]/15 text-xs font-bold text-[#00205B] hover:border-[#0038A8] hover:text-[#0038A8] transition-colors self-start sm:self-auto shadow-sm group"
          >
            <span>View All 10 Ministries</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURED_MINISTRIES.map((min) => (
            <Link
              href="/ministries"
              key={min.name}
              className="bg-white rounded-2xl border border-[#00205B]/10 shadow-sm overflow-hidden flex flex-col justify-between card-hover group hover:border-[#0038A8]/40"
            >
              <div className="aspect-[16/10] relative overflow-hidden bg-[#04112B]">
                <img
                  src={min.image}
                  alt={min.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#04112B]/85 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-[#00205B]/90 backdrop-blur-md text-[#FACC15] border border-white/15">
                  {min.role}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-sm font-extrabold text-[#00205B] group-hover:text-[#0038A8] transition-colors leading-snug mb-1.5">
                    {min.name}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">{min.desc}</p>
                </div>
                <span className="text-xs font-bold text-[#DC2626] inline-flex items-center gap-1">
                  <span>Explore department</span>
                  <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ===================== MEMBERSHIP CENSUS INVITATION BANNER ===================== */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-[#00205B] via-[#002B7F] to-[#04112B] rounded-3xl border border-white/15 p-7 sm:p-12 shadow-2xl text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-institutional-grid pointer-events-none" />
          <div className="absolute -right-16 -top-16 w-80 h-80 bg-[#FACC15]/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 px-3.5 py-1 rounded-full">
                <Sparkles className="w-3.5 h-3.5 text-[#FACC15]" />
                <span className="text-[11px] uppercase font-bold text-[#FACC15] tracking-wider">
                  2025/2026 Academic Session Census
                </span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-tight">
                Ensure Your Fellowship &amp; Hostel Cell Record Is Active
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
              <Link
                href="/register"
                className="w-full lg:w-auto px-7 py-4 rounded-2xl bg-[#FACC15] hover:bg-yellow-300 text-[#00205B] text-sm font-extrabold shadow-xl shadow-black/25 transition-all active:scale-[0.99] flex items-center justify-center gap-2 group"
              >
                <span>Complete Census Online</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/family-units"
                className="w-full lg:w-auto px-7 py-3.5 rounded-2xl border border-white/20 bg-white/10 hover:bg-white/15 text-white text-xs sm:text-sm font-semibold transition-all text-center"
              >
                Preview Residential Cells
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
