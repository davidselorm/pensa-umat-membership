'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  AlertCircle,
  Loader2,
  User,
  GraduationCap,
  Church,
  ArrowRight
} from 'lucide-react';
import { CINEMA_EASE, TiltSpotlightCard } from './motion/MotionPrimitives';
import {
  YEAR_LEVELS,
  MEMBERSHIP_STATUSES,
  CHURCH_DEPARTMENTS,
  SUGGESTED_HOSTELS,
  SUGGESTED_PROGRAMMES,
  YearLevel,
  MembershipStatus,
  ChurchDepartment
} from '@/lib/types';

interface FormData {
  full_name: string;
  phone: string;
  email: string;
  dob: string;
  programme: string;
  year_level: YearLevel | '';
  hostel: string;
  membership_status: MembershipStatus | '';
  home_location: string;
  department: ChurchDepartment | '';
}

const initialForm: FormData = {
  full_name: '',
  phone: '',
  email: '',
  dob: '',
  programme: '',
  year_level: '',
  hostel: '',
  membership_status: 'Pentecost Member',
  home_location: '',
  department: 'None / General Member',
};

const QUICK_HOSTELS = ['KT Hall', 'Chamber of Mines Hall', 'Gold Refinery Hall', 'Grace Hostel'];

export default function RegistrationForm() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedData, setSubmittedData] = useState<{ form: FormData; id: string } | null>(null);

  const completedCount = useMemo(() => {
    const fields: Array<keyof FormData> = [
      'full_name',
      'phone',
      'email',
      'dob',
      'home_location',
      'programme',
      'year_level',
      'hostel',
      'membership_status',
      'department',
    ];
    return fields.filter((k) => String(form[k] || '').trim().length > 0).length;
  }, [form]);

  const progressPercent = Math.round((completedCount / 10) * 100);

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof FormData, string>> = {};

    if (!form.full_name.trim()) {
      newErrors.full_name = 'Full name is required';
    } else if (form.full_name.trim().split(/\s+/).length < 2) {
      newErrors.full_name = 'Please provide both your first name and surname';
    }

    if (!form.phone.trim()) {
      newErrors.phone = 'Phone number is required for follow-up';
    } else if (!/^[+0-9\s-]{9,15}$/.test(form.phone.trim())) {
      newErrors.phone = 'Enter a valid phone number (e.g. 0244123456)';
    }

    if (!form.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = 'Enter a valid email address';
    }

    if (!form.dob) {
      newErrors.dob = 'Date of birth is required';
    }

    if (!form.programme.trim()) {
      newErrors.programme = 'Select or enter your programme of study';
    }

    if (!form.year_level) {
      newErrors.year_level = 'Select your year level';
    }

    if (!form.hostel.trim()) {
      newErrors.hostel = 'Specify your campus hall or hostel';
    }

    if (!form.home_location.trim()) {
      newErrors.home_location = 'Enter your hometown or vacation location';
    }

    if (!form.membership_status) {
      newErrors.membership_status = 'Select your membership status';
    }

    if (!form.department) {
      newErrors.department = 'Select your church department or General Member';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (!validate()) {
      window.scrollTo({ top: 180, behavior: 'smooth' });
      return;
    }

    setSubmitting(true);

    try {
      const res = await fetch('/api/members', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit registration');
      }

      setSubmittedData({
        form: { ...form },
        id: data.memberId || 'REC-' + Date.now().toString().slice(-6),
      });
      setForm(initialForm);
      setErrors({});
      window.scrollTo({ top: 120, behavior: 'smooth' });
    } catch (err: any) {
      setSubmitError(
        err.message || 'An error occurred while submitting your registration. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedData) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.55, ease: CINEMA_EASE }}
        className="max-w-2xl mx-auto"
      >
        <TiltSpotlightCard
          maxTilt={4}
          spotlightColor="rgba(250, 204, 21, 0.25)"
          className="p-[2px] rounded-[2rem] holographic-gold-border shadow-2xl"
        >
          <div className="bg-white rounded-[calc(2rem-2px)] overflow-hidden">
            <div className="bg-gradient-to-r from-[#020A1A] via-[#00205B] to-[#04112B] p-6 sm:p-8 text-white relative overflow-hidden">
              <div className="absolute inset-0 bg-institutional-grid opacity-60 pointer-events-none" />
              <div className="relative z-10 flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-[#FACC15] text-[#00205B] flex items-center justify-center shrink-0 shadow-lg">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <div>
                  <span className="text-[11px] uppercase tracking-[0.2em] font-extrabold text-[#FACC15] block">
                    Official Digital Census Pass
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                    Registration Recorded
                  </h2>
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100 text-xs">
                <span className="text-slate-500">Official Reference ID</span>
                <span className="font-mono font-bold text-[#00205B] bg-[#EEF4FF] px-3 py-1 rounded-lg border border-[#0038A8]/20">
                  {submittedData.id}
                </span>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Welcome, <strong className="text-[#00205B]">{submittedData.form.full_name}</strong>. Your record has been securely filed with the PENSA UMaT Secretariat for Family Unit and ministry coordination.
              </p>

              <div className="rounded-2xl border border-slate-200/80 bg-[#F8FAFD] p-5 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5">
                  <div>
                    <span className="text-slate-400 uppercase text-[10px] font-bold tracking-wider block">
                      Full Name
                    </span>
                    <span className="font-bold text-[#00205B]">{submittedData.form.full_name}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 uppercase text-[10px] font-bold tracking-wider block">
                      Phone / WhatsApp
                    </span>
                    <span className="font-bold text-[#00205B]">{submittedData.form.phone}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 uppercase text-[10px] font-bold tracking-wider block">
                      Programme
                    </span>
                    <span className="font-bold text-[#00205B]">{submittedData.form.programme}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 uppercase text-[10px] font-bold tracking-wider block">
                      Year Level
                    </span>
                    <span className="font-bold text-[#00205B]">{submittedData.form.year_level}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 uppercase text-[10px] font-bold tracking-wider block">
                      Hall / Hostel
                    </span>
                    <span className="font-bold text-[#00205B]">{submittedData.form.hostel}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 uppercase text-[10px] font-bold tracking-wider block">
                      Status
                    </span>
                    <span className="font-bold text-[#00205B]">{submittedData.form.membership_status}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 uppercase text-[10px] font-bold tracking-wider block">
                      Department
                    </span>
                    <span className="font-bold text-[#00205B]">{submittedData.form.department}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 uppercase text-[10px] font-bold tracking-wider block">
                      Vacation Hometown
                    </span>
                    <span className="font-bold text-[#00205B]">{submittedData.form.home_location}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setSubmittedData(null)}
                  className="px-5 py-3 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold transition-colors"
                >
                  Register Another Member
                </button>
                <Link
                  href="/family-units"
                  className="btn-sheen px-6 py-3 rounded-xl bg-[#00205B] hover:bg-[#0038A8] text-white text-xs font-extrabold flex items-center justify-center gap-2 transition-colors shadow-md"
                >
                  <span>Check Your Hostel Cell</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#FACC15]" />
                </Link>
              </div>
            </div>
          </div>
        </TiltSpotlightCard>
      </motion.div>
    );
  }

  const inputClass = (hasError?: string) =>
    `w-full px-3.5 py-3 rounded-xl border text-base sm:text-sm text-slate-900 bg-white outline-none transition-all ${
      hasError
        ? 'border-[#DC2626] bg-red-50/30 focus:ring-2 focus:ring-red-100'
        : 'border-slate-300 focus:border-[#0038A8] focus:ring-2 focus:ring-[#0038A8]/15'
    }`;

  return (
    <div className="bg-white rounded-3xl border border-[#00205B]/15 shadow-xl shadow-[#04112B]/5 overflow-hidden max-w-3xl mx-auto">
      {/* Live Completion Progress Header */}
      <div className="px-6 sm:px-8 py-4 bg-[#F8FAFD] border-b border-slate-200/80">
        <div className="flex items-center justify-between text-xs mb-2">
          <span className="font-bold text-[#00205B]">Census Completion</span>
          <span className="font-extrabold text-[#0038A8] tabular-nums">
            {completedCount} of 10 fields ({progressPercent}%)
          </span>
        </div>
        <div className="w-full h-2 bg-slate-200/80 rounded-full overflow-hidden">
          <motion.div
            animate={{ width: `${progressPercent}%` }}
            transition={{ type: 'spring', stiffness: 180, damping: 26 }}
            className="h-full bg-gradient-to-r from-[#00205B] via-[#0038A8] to-[#FACC15] rounded-full"
          />
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-9">
        {submitError && (
          <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-900 text-xs flex items-start gap-3">
            <AlertCircle className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" />
            <div>
              <p className="font-extrabold">Unable to complete registration</p>
              <p className="mt-0.5 text-red-800 leading-relaxed">{submitError}</p>
            </div>
          </div>
        )}

        {/* Section 1: Personal Profile */}
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-[#00205B] text-[#FACC15] text-xs font-black flex items-center justify-center">
                01
              </span>
              <h3 className="text-sm font-extrabold text-[#00205B] tracking-tight flex items-center gap-1.5">
                <User className="w-4 h-4 text-[#0038A8]" />
                <span>Personal Profile</span>
              </h3>
            </div>
            <span className="text-[#DC2626] text-[11px] font-bold">* All fields required</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-[#00205B] mb-1.5">
                Full Name <span className="text-[#DC2626]">*</span>
              </label>
              <input
                type="text"
                autoComplete="name"
                placeholder="e.g. Kwadwo Asare Boateng"
                value={form.full_name}
                onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                className={inputClass(errors.full_name)}
              />
              {errors.full_name && (
                <p className="text-[11px] text-[#DC2626] font-medium mt-1">{errors.full_name}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-[#00205B] mb-1.5">
                Phone Number (WhatsApp) <span className="text-[#DC2626]">*</span>
              </label>
              <input
                type="tel"
                autoComplete="tel"
                placeholder="024 123 4567"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className={inputClass(errors.phone)}
              />
              {errors.phone && (
                <p className="text-[11px] text-[#DC2626] font-medium mt-1">{errors.phone}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-[#00205B] mb-1.5">
                Email Address <span className="text-[#DC2626]">*</span>
              </label>
              <input
                type="email"
                autoComplete="email"
                placeholder="kboateng@st.umat.edu.gh"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className={inputClass(errors.email)}
              />
              {errors.email && (
                <p className="text-[11px] text-[#DC2626] font-medium mt-1">{errors.email}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-[#00205B] mb-1.5">
                Date of Birth <span className="text-[#DC2626]">*</span>
              </label>
              <input
                type="date"
                value={form.dob}
                onChange={(e) => setForm({ ...form, dob: e.target.value })}
                className={inputClass(errors.dob)}
              />
              {errors.dob && (
                <p className="text-[11px] text-[#DC2626] font-medium mt-1">{errors.dob}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-[#00205B] mb-1.5">
                Vacation Hometown / City <span className="text-[#DC2626]">*</span>
              </label>
              <input
                type="text"
                placeholder="e.g. Kumasi, Ashanti Region"
                value={form.home_location}
                onChange={(e) => setForm({ ...form, home_location: e.target.value })}
                className={inputClass(errors.home_location)}
              />
              {errors.home_location && (
                <p className="text-[11px] text-[#DC2626] font-medium mt-1">{errors.home_location}</p>
              )}
            </div>
          </div>
        </div>

        {/* Section 2: Academic & Residence */}
        <div className="space-y-4">
          <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
            <span className="w-7 h-7 rounded-lg bg-[#00205B] text-[#FACC15] text-xs font-black flex items-center justify-center">
              02
            </span>
            <h3 className="text-sm font-extrabold text-[#00205B] tracking-tight flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4 text-[#0038A8]" />
              <span>Academic &amp; Residence</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-[#00205B] mb-1.5">
                Programme of Study <span className="text-[#DC2626]">*</span>
              </label>
              <input
                list="programmes-list"
                type="text"
                placeholder="Select or type your UMaT programme"
                value={form.programme}
                onChange={(e) => setForm({ ...form, programme: e.target.value })}
                className={inputClass(errors.programme)}
              />
              <datalist id="programmes-list">
                {SUGGESTED_PROGRAMMES.map((prog) => (
                  <option key={prog} value={prog} />
                ))}
              </datalist>
              {errors.programme && (
                <p className="text-[11px] text-[#DC2626] font-medium mt-1">{errors.programme}</p>
              )}
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-[#00205B] mb-1.5">
                Current Year Level <span className="text-[#DC2626]">*</span>
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {YEAR_LEVELS.map((lvl) => {
                  const selected = form.year_level === lvl;
                  return (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setForm({ ...form, year_level: lvl })}
                      className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-all ${
                        selected
                          ? 'bg-[#00205B] text-[#FACC15] border-[#00205B] shadow-sm'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-[#0038A8]/40 hover:bg-[#EEF4FF]/50'
                      }`}
                    >
                      {lvl}
                    </button>
                  );
                })}
              </div>
              {errors.year_level && (
                <p className="text-[11px] text-[#DC2626] font-medium mt-1">{errors.year_level}</p>
              )}
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-[#00205B] mb-1.5">
                Hall of Residence / Hostel <span className="text-[#DC2626]">*</span>
              </label>
              <input
                list="hostels-list"
                type="text"
                placeholder="e.g. KT Hall, Chamber of Mines Hall, Grace Hostel"
                value={form.hostel}
                onChange={(e) => setForm({ ...form, hostel: e.target.value })}
                className={inputClass(errors.hostel)}
              />
              <datalist id="hostels-list">
                {SUGGESTED_HOSTELS.map((h) => (
                  <option key={h} value={h} />
                ))}
              </datalist>
              <div className="mt-2 flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] text-slate-400 font-medium mr-1">Quick tap:</span>
                {QUICK_HOSTELS.map((h) => (
                  <button
                    key={h}
                    type="button"
                    onClick={() => setForm({ ...form, hostel: h })}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-colors ${
                      form.hostel === h
                        ? 'bg-[#EEF4FF] text-[#00205B] border-[#0038A8]/40 font-bold'
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {h}
                  </button>
                ))}
              </div>
              {errors.hostel && (
                <p className="text-[11px] text-[#DC2626] font-medium mt-1">{errors.hostel}</p>
              )}
            </div>
          </div>
        </div>

        {/* Section 3: Fellowship & Ministry */}
        <div className="space-y-4">
          <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
            <span className="w-7 h-7 rounded-lg bg-[#00205B] text-[#FACC15] text-xs font-black flex items-center justify-center">
              03
            </span>
            <h3 className="text-sm font-extrabold text-[#00205B] tracking-tight flex items-center gap-1.5">
              <Church className="w-4 h-4 text-[#DC2626]" />
              <span>Fellowship &amp; Ministry</span>
            </h3>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#00205B] mb-2">
                Membership Status <span className="text-[#DC2626]">*</span>
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {MEMBERSHIP_STATUSES.map((status) => {
                  const active = form.membership_status === status;
                  return (
                    <button
                      key={status}
                      type="button"
                      onClick={() => setForm({ ...form, membership_status: status })}
                      className={`p-4 rounded-2xl border text-left transition-all ${
                        active
                          ? 'bg-[#EEF4FF] border-[#0038A8] ring-1 ring-[#0038A8]'
                          : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs sm:text-sm font-extrabold text-[#00205B]">
                          {status}
                        </span>
                        <span
                          className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                            active ? 'border-[#0038A8] bg-[#0038A8]' : 'border-slate-300'
                          }`}
                        >
                          {active && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-1">
                        {status === 'Pentecost Member'
                          ? 'Member of The Church of Pentecost'
                          : 'Belong to another church denomination & fellowship with PENSA'}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#00205B] mb-1.5">
                Department / Ministry Wing <span className="text-[#DC2626]">*</span>
              </label>
              <select
                value={form.department}
                onChange={(e) => setForm({ ...form, department: e.target.value as ChurchDepartment })}
                className={inputClass(errors.department)}
              >
                {CHURCH_DEPARTMENTS.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
              <p className="text-[11px] text-slate-500 mt-1.5">
                Choose <strong>None / General Member</strong> if you are not yet serving in a specific department.
              </p>
            </div>
          </div>
        </div>

        {/* Submit Bar */}
        <div className="pt-5 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-slate-500 order-2 sm:order-1 text-center sm:text-left">
            Your details are strictly confidential and accessible only to authorized PENSA UMaT executives.
          </p>
          <button
            type="submit"
            disabled={submitting}
            className="btn-sheen w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#FACC15] hover:bg-yellow-300 text-[#00205B] text-sm font-black transition-all disabled:opacity-60 flex items-center justify-center gap-2 order-1 sm:order-2 shadow-lg shadow-yellow-500/25 shrink-0 active:scale-[0.98]"
          >
            {submitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-[#00205B]" />
                <span>Submitting Census...</span>
              </>
            ) : (
              <>
                <span>Submit Census Record</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
