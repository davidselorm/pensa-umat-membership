'use client';

import React, { useState, useEffect } from 'react';
import { MapPin, CalendarClock } from 'lucide-react';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function ServiceCountdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [nextServiceTitle, setNextServiceTitle] = useState('Sunday Divine Service');
  const [venue, setVenue] = useState('UMaT Main Auditorium');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    const calculateNextService = () => {
      const now = new Date();
      const currentDay = now.getDay();
      const currentHour = now.getHours();
      const currentMinute = now.getMinutes();

      const target = new Date();
      let title = 'Sunday Divine Service';
      let loc = 'UMaT Main Auditorium';

      if (currentDay === 0 && (currentHour < 7 || (currentHour === 7 && currentMinute < 30))) {
        target.setHours(7, 30, 0, 0);
        title = 'Sunday Divine Service (Session 1)';
        loc = 'UMaT Main Auditorium';
      } else if (
        currentDay < 3 ||
        (currentDay === 3 && (currentHour < 18 || (currentHour === 18 && currentMinute < 30)))
      ) {
        const daysUntilWednesday = (3 - currentDay + 7) % 7 || (currentDay === 3 ? 0 : 7);
        target.setDate(now.getDate() + daysUntilWednesday);
        target.setHours(18, 30, 0, 0);
        title = 'Midweek Word & Miracle Service';
        loc = 'Campus Fellowship Center';
      } else if (currentDay < 5 || (currentDay === 5 && currentHour < 21)) {
        const daysUntilFriday = (5 - currentDay + 7) % 7 || (currentDay === 5 ? 0 : 7);
        target.setDate(now.getDate() + daysUntilFriday);
        target.setHours(21, 0, 0, 0);
        title = 'Dunamis Holy Ghost Prayer Encounter';
        loc = 'Auditorium / Fellowship Center';
      } else {
        const daysUntilSunday = (7 - currentDay) % 7 || 7;
        target.setDate(now.getDate() + daysUntilSunday);
        target.setHours(7, 30, 0, 0);
        title = 'Sunday Divine Service';
        loc = 'UMaT Main Auditorium';
      }

      setNextServiceTitle(title);
      setVenue(loc);

      const diff = target.getTime() - now.getTime();
      if (diff > 0) {
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / 1000 / 60) % 60);
        const seconds = Math.floor((diff / 1000) % 60);
        setTimeLeft({ days, hours, minutes, seconds });
      }
    };

    calculateNextService();
    const interval = setInterval(calculateNextService, 1000);
    return () => clearInterval(interval);
  }, []);

  const pad = (n: number) => (mounted ? String(n).padStart(2, '0') : '--');

  const units = [
    { label: 'Days', value: pad(timeLeft.days), accent: 'text-[#FACC15]' },
    { label: 'Hours', value: pad(timeLeft.hours), accent: 'text-white' },
    { label: 'Mins', value: pad(timeLeft.minutes), accent: 'text-white' },
    { label: 'Secs', value: pad(timeLeft.seconds), accent: 'text-[#FACC15]' },
  ];

  return (
    <div className="bg-white rounded-2xl border border-[#00205B]/15 shadow-xl shadow-[#04112B]/10 overflow-hidden">
      <div className="bg-gradient-to-r from-[#00205B] via-[#002B7F] to-[#04112B] p-5 sm:p-6 text-white">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          {/* Left Metadata */}
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-white/10 border border-white/15 text-[11px] font-bold uppercase tracking-wider text-[#FACC15]">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#DC2626] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#DC2626]" />
                </span>
                Next Campus Gathering
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-white/75 font-medium">
                <MapPin className="w-3.5 h-3.5 text-[#FACC15]" />
                <span>{venue}</span>
              </span>
            </div>

            <h3 className="text-lg sm:text-xl font-extrabold text-white tracking-tight flex items-center gap-2">
              <CalendarClock className="w-5 h-5 text-[#FACC15] hidden sm:inline-block shrink-0" />
              <span>{nextServiceTitle}</span>
            </h3>
          </div>

          {/* Right Tabular Countdown */}
          <div className="grid grid-cols-4 gap-2 sm:gap-2.5 w-full lg:w-auto">
            {units.map((u) => (
              <div
                key={u.label}
                className="bg-[#04112B]/85 border border-white/15 rounded-xl px-3 py-2.5 text-center min-w-[64px] sm:min-w-[74px]"
              >
                <span className={`text-xl sm:text-2xl font-black tabular-nums tracking-tight block leading-none ${u.accent}`}>
                  {u.value}
                </span>
                <span className="text-[10px] uppercase tracking-widest text-white/60 font-bold block mt-1">
                  {u.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
