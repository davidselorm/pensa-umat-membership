import React from 'react';
import RegistrationForm from '@/components/RegistrationForm';
import Link from 'next/link';
import { ArrowLeft, Clock, Lock, Compass } from 'lucide-react';

export default function RegisterPage() {
  return (
    <div className="flex-1 bg-[#F8FAFD] pb-20">
      {/* Institutional Header Stage */}
      <section className="bg-[#04112B] text-white pt-10 pb-16 sm:pt-12 sm:pb-20 px-4 sm:px-6 lg:px-8 border-b border-white/10 relative overflow-hidden">
        <div className="absolute inset-0 bg-institutional-grid pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[560px] h-[240px] bg-[#0038A8]/35 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-3xl mx-auto relative z-10">
          <div className="mb-6">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/75 hover:text-[#FACC15] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home Overview</span>
            </Link>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-4">
            <div className="inline-flex items-center gap-2 bg-[#00205B]/85 p-2 rounded-2xl border border-white/15 w-fit">
              <img
                src="/images/cop-logo.png"
                alt="The Church of Pentecost"
                className="w-8 h-8 object-contain"
              />
              <img
                src="/images/pensaumatofficial.jpg"
                alt="Official PENSA UMaT Logo"
                className="w-8 h-8 object-contain rounded-full"
              />
            </div>
            <div>
              <span className="text-[11px] uppercase tracking-widest font-extrabold text-[#FACC15] block">
                2025/2026 Academic Session &bull; Official Directory
              </span>
              <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white mt-0.5">
                Membership Census Form
              </h1>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-white/75 leading-relaxed max-w-2xl">
            Complete your semester fellowship profile so the PENSA UMaT Secretariat can connect you with your residential Family Unit, academic tutorial circle, and ministry wing.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-2.5 text-[11px] font-semibold text-white/80">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/10">
              <Clock className="w-3.5 h-3.5 text-[#FACC15]" />
              <span>Under 2 minutes</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/10">
              <Compass className="w-3.5 h-3.5 text-[#FACC15]" />
              <span>Hostel Cell Placement</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/10">
              <Lock className="w-3.5 h-3.5 text-[#FACC15]" />
              <span>Protected Secretariat Record</span>
            </span>
          </div>
        </div>
      </section>

      {/* Form Container */}
      <div className="px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        <RegistrationForm />
      </div>
    </div>
  );
}
