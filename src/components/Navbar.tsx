'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldCheck,
  UserCheck,
  Menu,
  X,
  LogOut,
  LayoutDashboard,
  Clock,
  MapPin,
  ArrowUpRight,
} from 'lucide-react';
import { CINEMA_EASE } from './motion/MotionPrimitives';

const PRIMARY_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/ministries', label: 'Ministries' },
  { href: '/family-units', label: 'Family Units' },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [execUser, setExecUser] = useState<{ name: string; role: string } | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    const checkAuth = async () => {
      try {
        const res = await fetch('/api/auth/me');
        if (res.ok) {
          const data = await res.json();
          setIsLoggedIn(data.authenticated);
          setExecUser(data.user);
        } else {
          setIsLoggedIn(false);
          setExecUser(null);
        }
      } catch {
        setIsLoggedIn(false);
        setExecUser(null);
      }
    };
    checkAuth();
  }, [pathname]);

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      setIsLoggedIn(false);
      setExecUser(null);
      setMobileMenuOpen(false);
      router.push('/login');
      router.refresh();
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full transition-shadow duration-300">
      {/* Institutional Micro-Ribbon (Desktop) */}
      <div
        className={`hidden md:block bg-[#020A1A] text-white/75 border-b border-white/10 text-[11px] transition-all duration-300 overflow-hidden ${
          scrolled ? 'max-h-0 opacity-0 border-b-0' : 'max-h-9 opacity-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-8 flex items-center justify-between">
          <div className="flex items-center gap-2 font-medium tracking-wide">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#FACC15]" />
            <span>The Church of Pentecost &bull; Tarkwa Area &bull; University of Mines and Technology</span>
          </div>
          <div className="flex items-center gap-4 text-white/70">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3 h-3 text-[#FACC15]" />
              <span>Sundays 7:30 AM &amp; 9:30 AM</span>
            </span>
            <span className="text-white/25">|</span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3 h-3 text-[#DC2626]" />
              <span>UMaT Main Auditorium</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Glassmorphic Bar */}
      <div
        className={`transition-all duration-300 text-white border-b ${
          scrolled
            ? 'bg-[#020A1A]/90 backdrop-blur-2xl border-[#FACC15]/25 shadow-2xl shadow-black/30'
            : 'bg-[#00205B]/95 backdrop-blur-xl border-white/10 shadow-lg shadow-[#04112B]/15'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-[68px]">
            {/* Official Crest & Wordmark */}
            <Link href="/" className="flex items-center gap-3 focus:outline-none shrink-0 group">
              <div className="flex items-center gap-2 bg-white/10 px-2.5 py-1.5 rounded-xl border border-white/15 group-hover:border-[#FACC15]/60 group-hover:scale-105 transition-all duration-300">
                <img
                  src="/images/cop-logo.png"
                  alt="The Church of Pentecost"
                  className="h-5 sm:h-6 w-auto object-contain drop-shadow"
                />
                <div className="h-4 w-px bg-white/20" />
                <img
                  src="/images/pensaumatofficial.jpg"
                  alt="Official PENSA UMaT Logo"
                  className="w-7 h-7 sm:w-8 sm:h-8 object-cover rounded-full bg-white p-0.5 drop-shadow"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-black text-sm sm:text-base text-white tracking-tight leading-none group-hover:text-[#FACC15] transition-colors">
                  PENSA UMaT
                </span>
                <span className="text-[10px] sm:text-[11px] text-white/65 font-medium leading-none mt-1">
                  Tarkwa Campus Chapter
                </span>
              </div>
            </Link>

            {/* Desktop Liquid Sliding Nav Links */}
            <nav className="hidden lg:flex items-center gap-1 bg-[#04112B]/60 p-1 rounded-xl border border-white/10">
              {PRIMARY_LINKS.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative px-4 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                      active ? 'text-[#FACC15]' : 'text-white/80 hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-[#0038A8] border border-white/15 shadow-md"
                      />
                    )}
                    <span className="relative z-10">{link.label}</span>
                  </Link>
                );
              })}
            </nav>

            {/* Desktop Right Actions */}
            <div className="hidden lg:flex items-center gap-2.5">
              <Link
                href="/register"
                className={`btn-sheen px-4 py-2 rounded-xl text-xs font-extrabold transition-all flex items-center gap-1.5 shadow-md ${
                  pathname === '/register'
                    ? 'bg-white text-[#00205B] ring-2 ring-[#FACC15]'
                    : 'bg-[#FACC15] hover:bg-yellow-300 text-[#00205B]'
                }`}
              >
                <UserCheck className="w-3.5 h-3.5 text-[#00205B]" />
                <span>Membership Census</span>
              </Link>

              {isLoggedIn ? (
                <div className="flex items-center gap-2 pl-2 border-l border-white/15">
                  <Link
                    href="/dashboard"
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                      pathname === '/dashboard'
                        ? 'bg-[#0038A8] text-white ring-1 ring-[#FACC15]/60'
                        : 'bg-white/10 text-white hover:bg-white/15'
                    }`}
                  >
                    <LayoutDashboard className="w-3.5 h-3.5 text-[#FACC15]" />
                    <span>{execUser?.name?.split(' ')[0] || 'Dashboard'}</span>
                  </Link>
                  <button
                    onClick={handleLogout}
                    title="Sign Out"
                    aria-label="Sign Out"
                    className="p-2 rounded-xl bg-white/5 text-white/75 hover:text-white hover:bg-[#DC2626] transition-colors"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <Link
                  href="/login"
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all flex items-center gap-1.5 ${
                    pathname === '/login'
                      ? 'border-[#FACC15] bg-white/10 text-[#FACC15]'
                      : 'border-white/20 text-white/90 hover:text-white hover:border-[#FACC15]/50 hover:bg-white/5'
                  }`}
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-[#FACC15]" />
                  <span>Executives</span>
                </Link>
              )}
            </div>

            {/* Mobile Controls */}
            <div className="flex items-center lg:hidden gap-2">
              <Link
                href="/register"
                className="btn-sheen px-3 py-1.5 rounded-lg bg-[#FACC15] text-[#00205B] text-xs font-extrabold shadow-sm"
              >
                Census
              </Link>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle navigation menu"
                aria-expanded={mobileMenuOpen}
                className="p-2 rounded-xl bg-white/10 border border-white/15 text-white hover:text-[#FACC15] transition-colors"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Spring-Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.32, ease: CINEMA_EASE }}
            className="lg:hidden bg-[#020A1A]/98 backdrop-blur-2xl text-white border-b border-[#FACC15]/20 shadow-2xl overflow-hidden"
          >
            <div className="max-w-7xl mx-auto px-4 pt-3 pb-6 space-y-4">
              <div className="grid grid-cols-1 gap-1">
                {PRIMARY_LINKS.map((link, idx) => {
                  const active = pathname === link.href;
                  return (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.25, delay: idx * 0.04 }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-bold transition-colors ${
                          active
                            ? 'bg-[#0038A8] text-[#FACC15]'
                            : 'text-white/90 hover:bg-white/5'
                        }`}
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight className="w-4 h-4 opacity-50" />
                      </Link>
                    </motion.div>
                  );
                })}
              </div>

              <div className="pt-3 border-t border-white/10 space-y-2.5">
                <Link
                  href="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="btn-sheen flex items-center justify-center gap-2 w-full px-4 py-3.5 rounded-xl font-extrabold text-sm text-[#00205B] bg-[#FACC15] hover:bg-yellow-300 shadow-md"
                >
                  <UserCheck className="w-4 h-4" />
                  <span>Complete 2025/2026 Membership Census</span>
                </Link>

                {isLoggedIn ? (
                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      href="/dashboard"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl text-xs font-bold bg-[#00205B] border border-white/15 text-white"
                    >
                      <LayoutDashboard className="w-4 h-4 text-[#FACC15]" />
                      <span>Dashboard</span>
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl text-xs font-bold bg-[#DC2626]/20 border border-[#DC2626]/40 text-red-200"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                ) : (
                  <Link
                    href="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl text-xs font-bold border border-white/20 text-white/85 hover:bg-white/5"
                  >
                    <ShieldCheck className="w-4 h-4 text-[#FACC15]" />
                    <span>Executive Portal Login</span>
                  </Link>
                )}
              </div>

              <div className="pt-2 flex items-center justify-between text-[11px] text-white/55">
                <span>Sundays 7:30 AM &amp; 9:30 AM</span>
                <span>UMaT Main Auditorium</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
