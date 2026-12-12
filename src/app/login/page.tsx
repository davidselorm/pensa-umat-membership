'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Lock, Mail, Loader2, AlertCircle, ArrowLeft, Eye, EyeOff, ShieldCheck } from 'lucide-react';
import { CINEMA_EASE, InteractiveStageSpotlight } from '@/components/motion/MotionPrimitives';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email || !password) {
      setError('Please provide both your executive email and password.');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Invalid executive credentials');
      }

      router.push('/dashboard');
      router.refresh();
    } catch (err: any) {
      setError(err.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col justify-center items-center py-14 px-4 sm:px-6 lg:px-8 bg-[#020A1A] relative overflow-hidden">
      <div className="absolute inset-0 bg-institutional-grid pointer-events-none" />
      <div className="absolute -top-20 -left-20 w-[440px] h-[440px] bg-[#0038A8]/35 blur-[130px] rounded-full pointer-events-none animate-aurora" />
      <div className="absolute -bottom-20 -right-20 w-[380px] h-[380px] bg-[#DC2626]/20 blur-[130px] rounded-full pointer-events-none animate-aurora-delayed" />
      <InteractiveStageSpotlight />

      <div className="w-full max-w-md relative z-10">
        <div className="mb-5">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-white/75 hover:text-[#FACC15] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Public Portal</span>
          </Link>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.55, ease: CINEMA_EASE }}
          className="p-[1.5px] rounded-[1.85rem] holographic-gold-border shadow-2xl shadow-black/50"
        >
          <div className="bg-white rounded-[calc(1.85rem-1.5px)] overflow-hidden">
            {/* Institutional Vault Header */}
            <div className="bg-gradient-to-br from-[#020A1A] via-[#00205B] to-[#04112B] text-white p-6 sm:p-7 border-b border-white/10 relative overflow-hidden">
              <div className="absolute inset-0 bg-institutional-grid opacity-60 pointer-events-none" />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2 bg-white/10 p-1.5 rounded-xl border border-white/15">
                    <img
                      src="/images/cop-logo.png"
                      alt="The Church of Pentecost"
                      className="w-7 h-7 object-contain"
                    />
                    <img
                      src="/images/pensaumatofficial.jpg"
                      alt="Official PENSA UMaT Logo"
                      className="w-7 h-7 object-contain rounded-full ring-2 ring-[#FACC15]/50"
                    />
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-[#FACC15] bg-[#FACC15]/10 border border-[#FACC15]/30 px-2.5 py-1 rounded-full font-extrabold">
                    <ShieldCheck className="w-3 h-3" />
                    <span>Secretariat Vault</span>
                  </span>
                </div>

                <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white">
                  Executive Portal Sign In
                </h1>
                <p className="text-xs text-white/75 mt-1 leading-relaxed">
                  Authenticated administration for PENSA UMaT Secretariat &amp; committee heads.
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-5">
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-3.5 rounded-2xl bg-red-50 border border-red-200 text-red-800 text-xs flex items-start gap-2.5"
                >
                  <AlertCircle className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" />
                  <span className="font-semibold leading-relaxed">{error}</span>
                </motion.div>
              )}

              <div>
                <label className="block text-xs font-bold text-[#00205B] mb-1.5">
                  Executive Email
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Mail className="w-4 h-4" />
                  </div>
                  <input
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="Enter your executive email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-3.5 py-3 rounded-xl border border-slate-300 text-base sm:text-sm text-slate-900 bg-white outline-none focus:border-[#0038A8] focus:ring-2 focus:ring-[#0038A8]/15 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#00205B] mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Lock className="w-4 h-4" />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    autoComplete="current-password"
                    placeholder="••••••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-10 py-3 rounded-xl border border-slate-300 text-base sm:text-sm text-slate-900 bg-white outline-none focus:border-[#0038A8] focus:ring-2 focus:ring-[#0038A8]/15 transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-[#00205B] transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-sheen w-full py-3.5 px-4 rounded-xl font-black text-[#00205B] bg-[#FACC15] hover:bg-yellow-300 transition-all flex items-center justify-center gap-2 text-sm disabled:opacity-60 shadow-lg shadow-yellow-500/25 active:scale-[0.98]"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Verifying Credentials...</span>
                  </>
                ) : (
                  <span>Sign In to Executive Dashboard</span>
                )}
              </button>

              <div className="pt-3 border-t border-slate-100 text-[11px] text-slate-500 text-center flex items-center justify-center gap-1.5">
                <Lock className="w-3 h-3 text-slate-400" />
                <span>Restricted strictly to authorized PENSA UMaT executives.</span>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
