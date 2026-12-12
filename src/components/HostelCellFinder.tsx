'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Clock, Users, MessageSquare, CheckCircle2, Building2 } from 'lucide-react';
import { SUGGESTED_HOSTELS } from '@/lib/types';
import { CINEMA_EASE } from './motion/MotionPrimitives';

interface CellInfo {
  unitName: string;
  coordinator: string;
  meetingTime: string;
  meetingVenue: string;
  description: string;
}

const CELL_MAPPING: Record<string, CellInfo> = {
  'KT Hall': {
    unitName: 'KT Hall Family Unit',
    coordinator: 'PENSA Secretariat & KT Hall Shepherds',
    meetingTime: 'Sundays • 4:30 PM',
    meetingVenue: 'KT Hall Common Room / Quadrangle',
    description:
      'Active residential fellowship covering all blocks in KT Hall — academic accountability, prayer walks, and close pastoral care.',
  },
  'Chamber of Mines Hall': {
    unitName: 'Chamber & Gold Refinery Cell',
    coordinator: 'PENSA Secretariat & Chamber Shepherds',
    meetingTime: 'Sundays • 5:00 PM',
    meetingVenue: 'Chamber Forecourt / Study Lounge',
    description:
      'Serving engineering and science students residing in Chamber of Mines Hall with interactive Bible study, tutorial circles, and prayer.',
  },
  'Gold Refinery Hall': {
    unitName: 'Chamber & Gold Refinery Cell',
    coordinator: 'PENSA Secretariat & Gold Refinery Shepherds',
    meetingTime: 'Sundays • 5:00 PM',
    meetingVenue: 'Chamber Forecourt / Study Lounge',
    description:
      'Serving students residing in Gold Refinery Hall with Sunday afternoon fellowship, welfare check-ins, and mutual encouragement.',
  },
  'University Hall': {
    unitName: 'Chamber & Gold Refinery Cell',
    coordinator: 'PENSA Secretariat & University Hall Shepherds',
    meetingTime: 'Sundays • 5:00 PM',
    meetingVenue: 'Chamber Forecourt / Study Lounge',
    description:
      'On-campus hall coverage ensuring residents of University Hall remain connected spiritually and academically.',
  },
};

const DEFAULT_OFF_CAMPUS: CellInfo = {
  unitName: 'Tarkwa Banso & Off-Campus Cell',
  coordinator: 'PENSA Secretariat & Off-Campus Shepherds',
  meetingTime: 'Sundays • 4:00 PM',
  meetingVenue: 'Grace Hostel Lounge • Tarkwa Banso',
  description:
    'Dedicated off-campus pastoral cell covering Grace, Executive, Jerusalem, Railway Quarters, New Town, and Aboso residences.',
};

const QUICK_HALLS = ['KT Hall', 'Chamber of Mines Hall', 'Gold Refinery Hall', 'Grace Hostel'];

export default function HostelCellFinder() {
  const [selectedHostel, setSelectedHostel] = useState('KT Hall');
  const cell = CELL_MAPPING[selectedHostel] || DEFAULT_OFF_CAMPUS;

  return (
    <div className="bg-white rounded-3xl border border-[#00205B]/15 shadow-2xl shadow-[#04112B]/10 overflow-hidden max-w-4xl mx-auto">
      {/* Top Selector Header */}
      <div className="bg-gradient-to-br from-[#020A1A] via-[#00205B] to-[#04112B] text-white p-6 sm:p-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-institutional-grid opacity-70 pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] uppercase font-extrabold text-[#FACC15] tracking-[0.2em] mb-1.5">
              <Building2 className="w-3.5 h-3.5" />
              Interactive Cell Locator
            </span>
            <h2 className="text-xl sm:text-3xl font-black tracking-tight text-white">
              Find Your Assigned Family Unit
            </h2>
            <p className="text-xs sm:text-sm text-white/75 mt-1 max-w-lg">
              Choose your campus hall or off-campus hostel to inspect your Sunday cell venue and oversight team.
            </p>
          </div>

          <div className="w-full md:w-72">
            <label className="block text-[11px] uppercase tracking-wider font-bold text-white/75 mb-1.5">
              Hall or Hostel
            </label>
            <select
              value={selectedHostel}
              onChange={(e) => setSelectedHostel(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-white/20 bg-[#04112B] text-sm text-white font-semibold outline-none focus:border-[#FACC15] focus:ring-2 focus:ring-[#FACC15]/30"
            >
              {SUGGESTED_HOSTELS.map((h) => (
                <option key={h} value={h}>
                  {h}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Liquid Sliding Quick-Tap Hall Pills */}
        <div className="relative z-10 mt-5 pt-4 border-t border-white/10 flex items-center gap-2 overflow-x-auto no-scrollbar">
          <span className="text-[11px] text-white/55 font-semibold shrink-0">Quick pick:</span>
          {QUICK_HALLS.map((hall) => {
            const active = selectedHostel === hall;
            return (
              <button
                key={hall}
                type="button"
                onClick={() => setSelectedHostel(hall)}
                className={`relative px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-colors shrink-0 ${
                  active ? 'text-[#00205B]' : 'text-white/80 hover:text-white bg-white/10'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="quick-hall-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-[#FACC15] shadow-md"
                  />
                )}
                <span className="relative z-10">{hall}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Spring-Transitioning Matched Cell Result */}
      <div className="p-6 sm:p-8 bg-white">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedHostel}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: CINEMA_EASE }}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
              <div>
                <span className="text-[11px] font-extrabold uppercase text-[#DC2626] tracking-[0.2em] block">
                  Designated Residential Cell
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-[#00205B] mt-0.5">
                  {cell.unitName}
                </h3>
              </div>
              <span className="self-start sm:self-auto px-3.5 py-1.5 rounded-full bg-[#EEF4FF] text-[#00205B] border border-[#0038A8]/20 text-xs font-bold inline-flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0038A8] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0038A8]" />
                </span>
                <span>Covers {selectedHostel}</span>
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 my-4 leading-relaxed">
              {cell.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 p-4 rounded-2xl bg-[#F8FAFD] border border-slate-200/70 text-xs">
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#0038A8] shrink-0 mt-0.5" />
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold tracking-wider">
                    Schedule
                  </span>
                  <span className="font-bold text-[#00205B]">{cell.meetingTime}</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" />
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold tracking-wider">
                    Meeting Point
                  </span>
                  <span className="font-bold text-[#00205B]">{cell.meetingVenue}</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Users className="w-4 h-4 text-[#0038A8] shrink-0 mt-0.5" />
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold tracking-wider">
                    Oversight
                  </span>
                  <span className="font-bold text-[#00205B]">{cell.coordinator}</span>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <Link
                href="/register"
                className="btn-sheen px-6 py-3.5 rounded-xl bg-[#FACC15] hover:bg-yellow-300 text-[#00205B] text-xs font-extrabold flex items-center justify-center gap-2 transition-colors shadow-md"
              >
                <CheckCircle2 className="w-4 h-4 text-[#00205B]" />
                <span>Register for Placement in This Cell</span>
              </Link>

              <a
                href="mailto:secretariat@pensa-umat.org"
                className="px-5 py-3.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold flex items-center justify-center gap-2 transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5 text-slate-400" />
                <span>Contact Secretariat</span>
              </a>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
