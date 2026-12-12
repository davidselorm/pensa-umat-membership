'use client';

import React from 'react';
import RegistrationForm from '@/components/RegistrationForm';
import Link from 'next/link';
import { ArrowLeft, Clock, Lock, Compass } from 'lucide-react';
import {
  MaskedLine,
  Reveal,
  InteractiveStageSpotlight,
} from '@/components/motion/MotionPrimitives';

export default function RegisterPage() {
  return (
    <div className="flex-1 bg-[#F8FAFD] pb-20 overflow-x-hidden">
      {/* Institutional Header Stage */}
      <section className="bg-[#020A1A] text-white pt-10 pb-20 sm:pt-14 sm:pb-24 px-4 sm:px-6 lg:px-8 border-b border-white/10 relative overflow-hidden">
        <div className="absolute inset-0 bg-institutional-grid pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[620px] h-[260px] bg-[#0038A8]/35 blur-[130px] rounded-full pointer-events-none animate-aurora" />
        <InteractiveStageSpotlight />

        <div className="max-w-3xl mx-auto relative z-10">
          <div className="mb-6">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-white/75 hover:text-[#FACC15] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home Overview</span>
            </Link>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-4">
            <div className="inline-flex items-center gap-2 bg-[#00205B]/85 p-2 rounded-2xl border border-white/15 w-fit shadow-xl backdrop-blur-md">
              <img
                src="/images/cop-logo.png"
                alt="The Church of Pentecost"
                className="w-8 h-8 object-contain"
              />
              <img
                src="/images/pensaumatofficial.jpg"
                alt="Official PENSA UMaT Logo"
                className="w-8 h-8 object-contain rounded-full ring-2 ring-[#FACC15]/50"
              />
            </div>
            <div>
              <span className="text-[11px] uppercase tracking-[0.2em] font-extrabold text-[#FACC15] block">
                2025/2026 Academic Session &bull; Official Directory
              </span>
              <h1 className="text-3xl sm:text-5xl font-black tracking-[-0.03em] text-white mt-0.5">
                <MaskedLine delay={0.1}>
                  Membership <span className="text-shimmer-gold">Census</span>
                </MaskedLine>
              </h1>
            </div>
          </div>

          <Reveal delay={0.18}>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed max-w-2xl">
              Complete your semester fellowship profile so the PENSA UMaT Secretariat can connect you with your residential Family Unit, academic tutorial circle, and ministry wing.
            </p>
          </Reveal>

          <Reveal delay={0.26} className="mt-5 flex flex-wrap items-center gap-2.5 text-[11px] font-bold text-white/85">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-md">
              <Clock className="w-3.5 h-3.5 text-[#FACC15]" />
              <span>Under 2 minutes</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-md">
              <Compass className="w-3.5 h-3.5 text-[#FACC15]" />
              <span>Hostel Cell Placement</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-md">
              <Lock className="w-3.5 h-3.5 text-[#FACC15]" />
              <span>Protected Secretariat Record</span>
            </span>
          </Reveal>
        </div>
      </section>

      {/* Form Container */}
      <div className="px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        <Reveal direction="scale" distance={20}>
          <RegistrationForm />
        </Reveal>
      </div>
    </div>
  );
}
