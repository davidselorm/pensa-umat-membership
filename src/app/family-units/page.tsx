'use client';

import React from 'react';
import Link from 'next/link';
import HostelCellFinder from '@/components/HostelCellFinder';
import { Home, Users, MapPin, MessageSquare, Clock, ArrowRight } from 'lucide-react';
import {
  Reveal,
  MaskedLine,
  TiltSpotlightCard,
  Magnetic,
  InteractiveStageSpotlight,
} from '@/components/motion/MotionPrimitives';

const UNITS = [
  {
    name: 'KT Hall Family Unit',
    coverage: 'KT Hall & Surrounding Blocks',
    oversight: 'PENSA Secretariat & KT Hall Shepherds',
    time: 'Sundays • 4:30 PM',
    venue: 'KT Hall Common Room / Quadrangle',
    description:
      'Serving all residents in KT Hall. A vibrant cell focused on room-to-room fellowship, academic accountability, and prayer.',
  },
  {
    name: 'Chamber & Gold Refinery Cell',
    coverage: 'Chamber of Mines & Gold Refinery Halls',
    oversight: 'PENSA Secretariat & Chamber Shepherds',
    time: 'Sundays • 5:00 PM',
    venue: 'Chamber Forecourt / Study Lounge',
    description:
      'Uniting engineering and science students in Chamber of Mines, Gold Refinery, and University Halls for spiritual grounding.',
  },
  {
    name: 'Tarkwa Banso & Off-Campus Cell',
    coverage: 'Grace, Executive, Jerusalem, New Town & Aboso',
    oversight: 'PENSA Secretariat & Off-Campus Shepherds',
    time: 'Sundays • 4:00 PM',
    venue: 'Grace Hostel Lounge • Tarkwa Banso',
    description:
      'Dedicated pastoral coverage for our off-campus student body so members living outside campus walls stay closely knit.',
  },
];

export default function FamilyUnitsPage() {
  return (
    <div className="flex-1 bg-[#F8FAFD] pb-20 overflow-x-hidden">
      {/* Header Banner */}
      <section className="bg-[#020A1A] text-white pt-16 pb-24 px-4 sm:px-6 lg:px-8 border-b border-white/10 relative overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img
            src="/images/fb/arrival-moments.jpg"
            alt="Campus Cells"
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
              Residential Campus Cells
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black tracking-[-0.03em] mt-4 text-white">
            <MaskedLine delay={0.1}>
              Family Units &amp; <span className="text-shimmer-gold">Home Cells</span>
            </MaskedLine>
          </h1>
          <Reveal delay={0.22}>
            <p className="mt-4 text-white/80 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
              Fellowship extends beyond the auditorium. Our residential Family Units group students by hall and hostel so every member receives personal pastoral care and close brotherhood.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-20 space-y-14">
        <Reveal direction="scale">
          <HostelCellFinder />
        </Reveal>

        {/* Pastoral Care Notice */}
        <Reveal>
          <div className="bg-white rounded-3xl border border-[#00205B]/10 p-6 sm:p-8 shadow-md">
            <div className="flex flex-col sm:flex-row items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#EEF4FF] border border-[#0038A8]/15 text-[#00205B] flex items-center justify-center shrink-0">
                <Home className="w-5 h-5 text-[#DC2626]" />
              </div>
              <div>
                <h2 className="text-lg font-black text-[#00205B]">
                  What Happens at a Sunday Family Unit Gathering?
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                  Every Sunday afternoon, members meet right in their halls or hostel zones for an hour of interactive Bible discussion, personal prayer, academic check-ins, and welfare fellowship. Whenever a student falls ill or faces challenges, their Cell Shepherd and unit family are the first circle of support.
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* 3D Tilt Residential Units Grid */}
        <div>
          <Reveal className="mb-7">
            <span className="text-xs uppercase font-extrabold text-[#DC2626] tracking-[0.2em] block mb-1">
              Campus Coverage
            </span>
            <h3 className="text-3xl font-black text-[#00205B] tracking-tight">
              All Residential Fellowship Zones
            </h3>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {UNITS.map((unit, idx) => (
              <Reveal key={unit.name} delay={idx * 0.1}>
                <TiltSpotlightCard
                  maxTilt={5.5}
                  spotlightColor="rgba(0, 56, 168, 0.16)"
                  className="bg-white rounded-3xl border border-[#00205B]/10 hover:border-[#FACC15]/80 shadow-md p-6 flex flex-col justify-between transition-all"
                >
                  <div>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#DC2626] block mb-1.5">
                      {unit.coverage}
                    </span>
                    <h4 className="text-lg font-black text-[#00205B] mb-2 tracking-tight">
                      {unit.name}
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed mb-5">{unit.description}</p>

                    <div className="space-y-2.5 border-t border-slate-100 pt-4 text-xs text-slate-700">
                      <div className="flex items-start gap-2">
                        <Clock className="w-3.5 h-3.5 text-[#0038A8] shrink-0 mt-0.5" />
                        <span className="font-bold text-[#00205B]">{unit.time}</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <MapPin className="w-3.5 h-3.5 text-[#DC2626] shrink-0 mt-0.5" />
                        <span>{unit.venue}</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <Users className="w-3.5 h-3.5 text-[#0038A8] shrink-0 mt-0.5" />
                        <span>
                          Oversight: <strong className="text-[#00205B]">{unit.oversight}</strong>
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2">
                    <Link
                      href="/register"
                      className="btn-sheen flex-1 py-2.5 px-3 rounded-xl bg-[#00205B] hover:bg-[#0038A8] text-xs font-extrabold text-white text-center flex items-center justify-center gap-1.5 transition-colors shadow-sm"
                    >
                      <span>Join Cell</span>
                    </Link>
                    <a
                      href="mailto:secretariat@pensa-umat.org"
                      className="py-2.5 px-3 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-700 text-center flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <MessageSquare className="w-3.5 h-3.5 text-slate-400" />
                      <span>Inquire</span>
                    </a>
                  </div>
                </TiltSpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Holographic Allocation Banner */}
        <Reveal direction="scale">
          <div className="p-[2px] rounded-[2rem] holographic-gold-border shadow-2xl">
            <div className="bg-gradient-to-r from-[#020A1A] via-[#00205B] to-[#04112B] text-white rounded-[calc(2rem-2px)] p-7 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                  Haven&apos;t been placed in a Family Unit yet?
                </h3>
                <p className="text-xs sm:text-sm text-white/75 mt-1 max-w-xl leading-relaxed">
                  Submit your hall and level in the annual membership census so the Secretariat can assign you directly to your residential cell.
                </p>
              </div>
              <Magnetic className="relative z-10 w-full sm:w-auto shrink-0">
                <Link
                  href="/register"
                  className="btn-sheen w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#FACC15] hover:bg-yellow-300 text-[#00205B] text-xs sm:text-sm font-black flex items-center justify-center gap-2 transition-colors shadow-lg"
                >
                  <span>Register for Placement</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Magnetic>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
