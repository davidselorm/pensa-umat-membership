'use client';

import React from 'react';
import Link from 'next/link';
import { Church, Award, Compass, Users, ArrowRight } from 'lucide-react';
import {
  Reveal,
  MaskedLine,
  CurtainImage,
  TiltSpotlightCard,
  Magnetic,
  InteractiveStageSpotlight,
} from '@/components/motion/MotionPrimitives';

const PILLARS = [
  {
    number: '01',
    icon: <Church className="w-5 h-5 text-[#DC2626]" />,
    title: 'Spiritual Fervor & Discipleship',
    description:
      'Building deep spiritual maturity through consistent prayer vigils, sound biblical exposition, and reliance on the Holy Spirit.',
  },
  {
    number: '02',
    icon: <Award className="w-5 h-5 text-[#0038A8]" />,
    title: 'Academic & Engineering Excellence',
    description:
      'UMaT is renowned for rigorous engineering and applied science. We run peer study circles, course tutorials, and alumni career mentorship.',
  },
  {
    number: '03',
    icon: <Compass className="w-5 h-5 text-[#DC2626]" />,
    title: 'Close-Knit Residential Family Units',
    description:
      'Cells across KT Hall, Chamber of Mines, Gold Refinery, and Off-Campus hostels ensure every member is known, prayed for, and supported.',
  },
  {
    number: '04',
    icon: <Users className="w-5 h-5 text-[#0038A8]" />,
    title: 'Kingdom Missions & Evangelism',
    description:
      'Taking the gospel to hall rooms, lecture theatres, Tarkwa townships, and rural mission fields as ambassadors of Jesus Christ.',
  },
];

export default function AboutPage() {
  return (
    <div className="flex-1 bg-[#F8FAFD] pb-20 overflow-x-hidden">
      {/* Cinema Page Hero */}
      <section className="bg-[#020A1A] text-white py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-white/10 relative overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img
            src="/images/fb/challenge-climax.jpg"
            alt="PENSA UMaT Fellowship"
            className="w-full h-full object-cover object-center opacity-25 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#020A1A]/80 via-[#04112B]/85 to-[#020A1A]" />
        </div>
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
                alt="Official PENSA UMaT Chapter Logo"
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
              Our Identity &amp; Mandate
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black tracking-[-0.03em] mt-4 text-white">
            <MaskedLine delay={0.1}>
              About <span className="text-shimmer-gold">PENSA UMaT</span>
            </MaskedLine>
          </h1>

          <Reveal delay={0.25}>
            <p className="mt-4 text-white/80 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
              Pentecost Students and Associates (PENSA) at the University of Mines and Technology, Tarkwa — dedicated to raising godly leaders and mining the treasures in people for Christ.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-20">
        {/* 3D Tilt Motto & Vision Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Reveal delay={0.05}>
            <TiltSpotlightCard
              maxTilt={6}
              spotlightColor="rgba(250, 204, 21, 0.2)"
              className="bg-white p-7 sm:p-8 rounded-3xl border border-[#00205B]/10 hover:border-[#FACC15]/70 shadow-md relative overflow-hidden transition-colors"
            >
              <div className="absolute top-0 inset-x-0 h-1.5 bg-[#FACC15]" />
              <span className="text-[11px] uppercase font-extrabold text-[#0038A8] tracking-[0.2em] block mb-2">
                Fellowship Motto &bull; Colossians 1:27
              </span>
              <h2 className="font-serif italic text-2xl sm:text-3xl font-bold text-[#00205B] mb-3">
                &ldquo;Christ in You, the Hope of Glory&rdquo;
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Rooted in Colossians 1:27, our motto reflects the indwelling presence of Jesus Christ in every believer — shaping our scholarship, integrity, and future professions in engineering, technology, and applied sciences.
              </p>
            </TiltSpotlightCard>
          </Reveal>

          <Reveal delay={0.14}>
            <TiltSpotlightCard
              maxTilt={6}
              spotlightColor="rgba(220, 38, 38, 0.16)"
              className="bg-white p-7 sm:p-8 rounded-3xl border border-[#00205B]/10 hover:border-[#DC2626]/50 shadow-md relative overflow-hidden transition-colors"
            >
              <div className="absolute top-0 inset-x-0 h-1.5 bg-[#DC2626]" />
              <span className="text-[11px] uppercase font-extrabold text-[#DC2626] tracking-[0.2em] block mb-2">
                The Church of Pentecost Vision
              </span>
              <h2 className="font-serif italic text-2xl sm:text-3xl font-bold text-[#00205B] mb-3">
                &ldquo;Possessing the Nations&rdquo;
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                As the tertiary campus ministry of The Church of Pentecost (Tarkwa Area), we equip students with Kingdom values and godly character to transform lecture halls, campus residences, industries, and nations.
              </p>
            </TiltSpotlightCard>
          </Reveal>
        </div>

        {/* Staggered 4 Core Pillars */}
        <div>
          <Reveal className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs uppercase font-extrabold text-[#DC2626] tracking-[0.2em] block mb-1.5">
              Foundation Stones
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-[#00205B] tracking-tight">
              Our Four Core Pillars
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-2">
              What defines the daily fellowship experience for every student at UMaT.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {PILLARS.map((pillar, idx) => (
              <Reveal key={pillar.number} delay={idx * 0.08}>
                <TiltSpotlightCard
                  maxTilt={5}
                  spotlightColor="rgba(0, 56, 168, 0.14)"
                  className="bg-white p-7 rounded-3xl border border-[#00205B]/10 hover:border-[#0038A8]/50 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-2xl bg-[#EEF4FF] border border-[#0038A8]/15 flex items-center justify-center">
                        {pillar.icon}
                      </div>
                      <span className="text-2xl font-black tracking-tight text-slate-200 tabular-nums">
                        {pillar.number}
                      </span>
                    </div>
                    <h3 className="text-lg font-extrabold text-[#00205B] mb-2">{pillar.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </TiltSpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Curtain-Reveal Campus Heritage Spread */}
        <Reveal>
          <div className="bg-white rounded-3xl border border-[#00205B]/15 overflow-hidden shadow-xl grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-5 min-h-[260px]">
              <CurtainImage
                src="/images/fb/hope-of-glory.jpg"
                alt="PENSA UMaT Tarkwa Campus"
                badge="Tarkwa Area"
                caption="UMaT Main Auditorium Fellowship"
                className="w-full h-full min-h-[260px]"
              />
            </div>

            <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between space-y-6">
              <div>
                <span className="text-xs uppercase font-extrabold text-[#0038A8] tracking-[0.2em] block mb-1.5">
                  Campus Heritage
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-[#00205B] mb-3 tracking-tight">
                  Fellowship on the Tarkwa Campus
                </h2>
                <div className="space-y-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  <p>
                    PENSA UMaT has served as a pillar of spiritual formation from the institution&apos;s early years in Tarkwa to its stature today as Ghana&apos;s premier University of Mines and Technology.
                  </p>
                  <p>
                    With students pursuing demanding degrees in mining, geological, petroleum, renewable energy, electrical, and computer engineering, PENSA provides the spiritual anchor and family network that keeps scholars prayerful, balanced, and grounded.
                  </p>
                </div>
              </div>

              <div className="pt-5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-sm font-extrabold text-[#00205B]">
                    New or continuing student this semester?
                  </h3>
                  <p className="text-xs text-slate-500">
                    Register in the official directory for cell and department placement.
                  </p>
                </div>
                <Magnetic>
                  <Link
                    href="/register"
                    className="btn-sheen px-6 py-3.5 rounded-xl bg-[#FACC15] hover:bg-yellow-300 text-[#00205B] text-xs font-extrabold flex items-center justify-center gap-2 transition-colors shadow-md shrink-0"
                  >
                    <span>Complete Census</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </Magnetic>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
