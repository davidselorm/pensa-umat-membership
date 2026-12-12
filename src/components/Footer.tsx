import React from 'react';
import Link from 'next/link';
import { MapPin, Clock, ShieldCheck, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#04112B] text-white/80 text-sm mt-auto relative overflow-hidden">
      {/* Institutional Tri-Color Hairline Accent */}
      <div className="h-1 w-full bg-gradient-to-r from-[#0038A8] via-[#FACC15] to-[#DC2626]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Column 1: Identity & Scripture Motto */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2.5 bg-white/10 px-3 py-2 rounded-2xl border border-white/15">
                <img
                  src="/images/cop-logo.png"
                  alt="The Church of Pentecost"
                  className="h-6 sm:h-7 w-auto object-contain"
                />
                <div className="h-5 w-px bg-white/20" />
                <img
                  src="/images/pensaumatofficial.jpg"
                  alt="Official PENSA UMaT Logo"
                  className="w-9 h-9 object-cover rounded-full bg-white p-0.5"
                />
              </div>
              <div>
                <span className="text-white font-extrabold text-lg tracking-tight block leading-none">
                  PENSA UMaT
                </span>
                <span className="text-xs text-[#FACC15] font-medium block mt-1">
                  The Church of Pentecost &bull; Tarkwa Area
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-white/70 leading-relaxed max-w-md">
              Pentecost Students and Associates (PENSA), University of Mines and Technology, Tarkwa. Raising Christ-centered leaders and mining the treasures in people for God&apos;s glory.
            </p>

            {/* Editorial Scripture Callout */}
            <div className="pl-4 border-l-2 border-[#FACC15] py-0.5 max-w-md">
              <p className="font-serif italic text-base text-white">
                &ldquo;Christ in You, the Hope of Glory&rdquo;
              </p>
              <span className="text-[11px] uppercase tracking-widest text-white/50 font-semibold">
                Colossians 1:27 &bull; Fellowship Motto
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href="https://www.facebook.com/share/15t4RRcwnn/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#00205B] hover:bg-[#0038A8] border border-white/15 text-white text-xs font-semibold transition-colors"
              >
                <span>Facebook</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#FACC15]" />
              </a>
              <a
                href="https://www.youtube.com/@Pensaumat"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#DC2626] hover:bg-red-700 text-white text-xs font-semibold transition-colors"
              >
                <span>YouTube (@Pensaumat)</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Column 2: Weekly Worship Schedule */}
          <div className="lg:col-span-3">
            <h4 className="text-white font-bold text-xs uppercase tracking-widest mb-4 flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-[#FACC15]" />
              <span>Service Rhythm</span>
            </h4>
            <ul className="text-xs space-y-3">
              <li className="pb-2.5 border-b border-white/5">
                <span className="text-white font-semibold block">Sunday Divine Services</span>
                <span className="text-white/60">7:30 AM &amp; 9:30 AM &bull; Main Auditorium</span>
              </li>
              <li className="pb-2.5 border-b border-white/5">
                <span className="text-white font-semibold block">Midweek Teaching Service</span>
                <span className="text-white/60">Wednesdays 6:30 PM &bull; Fellowship Center</span>
              </li>
              <li className="pb-2.5 border-b border-white/5">
                <span className="text-white font-semibold block">Dunamis Prayer Vigils</span>
                <span className="text-white/60">Fridays 9:00 PM &bull; Bi-Weekly</span>
              </li>
              <li>
                <span className="text-white font-semibold block">Residential Family Units</span>
                <span className="text-white/60">Sundays 4:30 PM &bull; Halls &amp; Hostels</span>
              </li>
            </ul>
          </div>

          {/* Column 3: Navigation */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-bold text-xs uppercase tracking-widest mb-4">
              Explore
            </h4>
            <ul className="text-xs space-y-2.5 text-white/70">
              <li>
                <Link href="/" className="hover:text-[#FACC15] transition-colors">
                  Home Overview
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#FACC15] transition-colors">
                  About PENSA UMaT
                </Link>
              </li>
              <li>
                <Link href="/ministries" className="hover:text-[#FACC15] transition-colors">
                  Ministries &amp; Wings
                </Link>
              </li>
              <li>
                <Link href="/family-units" className="hover:text-[#FACC15] transition-colors">
                  Family Units (Cells)
                </Link>
              </li>
              <li className="pt-1">
                <Link
                  href="/register"
                  className="inline-flex items-center gap-1 font-bold text-[#FACC15] hover:text-yellow-300 transition-colors"
                >
                  <span>Membership Census</span>
                  <span>&rarr;</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Secretariat & Administration */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-bold text-xs uppercase tracking-widest mb-4 flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#DC2626]" />
              <span>Secretariat</span>
            </h4>
            <address className="not-italic text-xs text-white/70 space-y-1.5 leading-relaxed mb-5">
              <p className="text-white font-semibold">PENSA UMaT Secretariat</p>
              <p>University of Mines &amp; Technology</p>
              <p>P.O. Box 237, Tarkwa</p>
              <p>Western Region, Ghana</p>
            </address>

            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-semibold text-white transition-colors"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#FACC15]" />
              <span>Executive Portal</span>
            </Link>
          </div>
        </div>

        {/* Bottom Legal & Institutional Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-white/50 gap-3">
          <p>
            &copy; {new Date().getFullYear()} The Church of Pentecost &bull; PENSA UMaT Chapter. All rights reserved.
          </p>
          <p className="text-[11px]">
            Tarkwa Area Youth &amp; Campus Ministry &bull; Official Digital Portal
          </p>
        </div>
      </div>
    </footer>
  );
}
