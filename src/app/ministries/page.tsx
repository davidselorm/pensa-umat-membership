'use client';

import React, { useState } from 'react';
import Link from 'next/link';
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
  Clock
} from 'lucide-react';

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
    <div className="flex-1 bg-[#F8FAFD] pb-20">
      {/* Header Banner */}
      <section className="bg-[#04112B] text-white pt-16 pb-20 px-4 sm:px-6 lg:px-8 border-b border-white/10 relative overflow-hidden">
        <div className="absolute inset-0 bg-institutional-grid pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[640px] h-[280px] bg-[#0038A8]/35 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-3 bg-[#00205B]/80 px-4 py-2 rounded-2xl border border-white/15 shadow-xl backdrop-blur-md mb-6">
            <img
              src="/images/cop-logo.png"
              alt="The Church of Pentecost"
              className="w-9 h-9 object-contain"
            />
            <div className="h-5 w-px bg-white/20" />
            <img
              src="/images/pensaumatofficial.jpg"
              alt="Official PENSA UMaT Crest"
              className="w-10 h-10 object-contain rounded-full ring-2 ring-[#FACC15]/40"
            />
            <div className="h-5 w-px bg-white/20" />
            <img
              src="/images/umat-logo.jpg"
              alt="UMaT Crest"
              className="w-8 h-8 object-contain rounded-md"
            />
          </div>

          <div className="block">
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-widest font-bold text-[#FACC15] bg-[#FACC15]/10 border border-[#FACC15]/30 px-3.5 py-1 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626]" />
              Fellowship Arms of Service
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight mt-4 text-white">
            Ministries &amp; Departments
          </h1>
          <p className="mt-4 text-white/80 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Every student carries a grace and a calling. Explore the 10 active departments within PENSA UMaT where you can serve God and sharpen your gifts.
          </p>

          {/* Filter Tabs (Scrollable on Mobile) */}
          <div className="mt-8 flex items-center sm:justify-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-2 px-2">
            {CATEGORIES.map((cat) => {
              const count =
                cat.id === 'all'
                  ? MINISTRIES.length
                  : MINISTRIES.filter((m) => m.category === cat.id).length;
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all shrink-0 inline-flex items-center gap-1.5 ${
                    active
                      ? 'bg-[#FACC15] text-[#00205B] shadow-md'
                      : 'bg-white/10 text-white/85 hover:bg-white/15 border border-white/15'
                  }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`px-1.5 py-0.2 rounded-md text-[10px] font-extrabold tabular-nums ${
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

      {/* Ministries Grid */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((min) => (
            <div
              key={min.id}
              className="bg-white rounded-2xl border border-[#00205B]/10 shadow-sm hover:border-[#0038A8]/40 card-hover flex flex-col justify-between overflow-hidden group"
            >
              {/* Card Header Banner */}
              <div className="h-52 relative overflow-hidden bg-[#04112B] flex flex-col justify-between p-5 text-white">
                {min.image && (
                  <img
                    src={min.image}
                    alt={min.name}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#04112B] via-[#04112B]/55 to-[#04112B]/30" />

                <div className="relative z-10 flex items-center justify-between gap-2">
                  <div className="w-10 h-10 rounded-xl bg-[#00205B]/85 backdrop-blur-md border border-white/15 flex items-center justify-center shadow">
                    {min.icon}
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg bg-[#04112B]/85 backdrop-blur-md border border-white/15 text-[#FACC15]">
                    {min.badge}
                  </span>
                </div>

                <div className="relative z-10">
                  <h3 className="text-lg sm:text-xl font-extrabold text-white group-hover:text-[#FACC15] transition-colors tracking-tight">
                    {min.name}
                  </h3>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between text-xs">
                <p className="leading-relaxed mb-5 text-slate-600 text-xs sm:text-sm">
                  {min.description}
                </p>

                <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#00205B] font-semibold">
                    <Clock className="w-3.5 h-3.5 text-[#0038A8] shrink-0" />
                    <span>{min.schedule}</span>
                  </span>
                  <Link
                    href="/register"
                    className="px-4 py-2 rounded-xl bg-[#00205B] hover:bg-[#0038A8] text-white font-bold text-xs inline-flex items-center gap-1.5 self-start sm:self-auto transition-colors shadow-sm shrink-0 group/btn"
                  >
                    <span>Join Department</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#FACC15] group-hover/btn:translate-x-0.5 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
