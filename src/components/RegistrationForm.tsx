'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  AlertCircle,
  Loader2,
  User,
  GraduationCap,
  Church,
  ArrowRight,
  Building2,
  Lock,
} from 'lucide-react';
import {
  YEAR_LEVELS,
  MEMBERSHIP_STATUSES,
  OFFICERSHIP_OPTIONS,
  CHURCH_DEPARTMENTS,
  PROGRAMME_GROUPS,
  HOSTEL_GROUPS,
  YearLevel,
  MembershipStatus,
  ChurchDepartment,
} from '@/lib/types';
import { CINEMA_EASE, TiltSpotlightCard } from './motion/MotionPrimitives';

interface FormState {
  full_name: string;
  phone: string;
  dobDay: string;
  dobMonth: string;
  hostelSelection: string;
  customHostelLocation: string;
  room_number: string;
  programmeSelection: string;
  customProgramme: string;
  year_level: YearLevel | '';
  is_cop_minister_child: 'Yes' | 'No' | '';
  membership_status: MembershipStatus | '';
  officershipSelection: (typeof OFFICERSHIP_OPTIONS)[number];
  customOfficership: string;
  department: ChurchDepartment | '';
}

interface SubmittedRecord {
  id: string;
  full_name: string;
  phone: string;
  hostel: string;
  room_number: string;
  programme: string;
  year_level: string;
  dob: string;
  is_cop_minister_child: string;
  membership_status: string;
  officership_status: string;
  department: string;
}

const initialForm: FormState = {
  full_name: '',
  phone: '',
  dobDay: '',
  dobMonth: '',
  hostelSelection: '',
  customHostelLocation: '',
  room_number: '',
  programmeSelection: '',
  customProgramme: '',
  year_level: '',
  is_cop_minister_child: '',
  membership_status: 'Pentecost Member',
  officershipSelection: 'None',
  customOfficership: '',
  department: '',
};

const QUICK_HALLS = [
  'KT Hall (Main Campus)',
  'Chamber of Mines Hall (Main Campus)',
  'Gold Refinery Hall (Akoon)',
  'Neither a Hall nor a Hostel (Describe Location)',
];

const MONTHS = [
  { value: '01', label: '01 — January', maxDays: 31 },
  { value: '02', label: '02 — February', maxDays: 29 },
  { value: '03', label: '03 — March', maxDays: 31 },
  { value: '04', label: '04 — April', maxDays: 30 },
  { value: '05', label: '05 — May', maxDays: 31 },
  { value: '06', label: '06 — June', maxDays: 30 },
  { value: '07', label: '07 — July', maxDays: 31 },
  { value: '08', label: '08 — August', maxDays: 31 },
  { value: '09', label: '09 — September', maxDays: 30 },
  { value: '10', label: '10 — October', maxDays: 31 },
  { value: '11', label: '11 — November', maxDays: 30 },
  { value: '12', label: '12 — December', maxDays: 31 },
];

const PASS_STORAGE_KEY = 'pensa_umat_census_pass';

const NEEDS_CUSTOM_HOSTEL = new Set([
  'Other Hostel (Specify Name & Location)',
  'Neither a Hall nor a Hostel (Describe Location)',
]);

export default function RegistrationForm() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [checkingStatus, setCheckingStatus] = useState(true);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedData, setSubmittedData] = useState<SubmittedRecord | null>(null);
  const [lockedMemberId, setLockedMemberId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const checkSubmissionStatus = async () => {
      try {
        const res = await fetch('/api/members/submission-status');
        if (!active) return;
        if (res.ok) {
          const data = await res.json();
          if (data.submitted && data.memberId) {
            setLockedMemberId(data.memberId);
            try {
              const savedRaw = window.localStorage.getItem(PASS_STORAGE_KEY);
              if (savedRaw) {
                const parsed = JSON.parse(savedRaw) as SubmittedRecord;
                if (parsed?.id === data.memberId) {
                  setSubmittedData(parsed);
                }
              }
            } catch {
              // ignore storage errors
            }
          } else {
            setLockedMemberId(null);
            try {
              window.localStorage.removeItem(PASS_STORAGE_KEY);
            } catch {
              // ignore storage errors
            }
          }
        }
      } catch {
        // Fallback silently; server POST still enforces uniqueness
      } finally {
        if (active) setCheckingStatus(false);
      }
    };
    checkSubmissionStatus();
    return () => {
      active = false;
    };
  }, []);

  const isCustomHostel = NEEDS_CUSTOM_HOSTEL.has(form.hostelSelection);
  const isPrivateResidence = form.hostelSelection === 'Neither a Hall nor a Hostel (Describe Location)';
  const isCustomProgramme = form.programmeSelection === 'Other Programme (Specify)';
  const isCustomOfficer = form.officershipSelection === 'Other';

  const maxDaysInSelectedMonth = useMemo(() => {
    const found = MONTHS.find((m) => m.value === form.dobMonth);
    return found ? found.maxDays : 31;
  }, [form.dobMonth]);

  const resolvedHostel = useMemo(() => {
    if (!form.hostelSelection) return '';
    if (isPrivateResidence) {
      return form.customHostelLocation.trim()
        ? `Private Residence (Non-Hostel): ${form.customHostelLocation.trim()}`
        : '';
    }
    if (form.hostelSelection === 'Other Hostel (Specify Name & Location)') {
      return form.customHostelLocation.trim();
    }
    return form.hostelSelection;
  }, [form.hostelSelection, form.customHostelLocation, isPrivateResidence]);

  const resolvedProgramme = useMemo(() => {
    if (!form.programmeSelection) return '';
    if (isCustomProgramme) return form.customProgramme.trim();
    return form.programmeSelection;
  }, [form.programmeSelection, form.customProgramme, isCustomProgramme]);

  const resolvedOfficership = useMemo(() => {
    if (isCustomOfficer) return form.customOfficership.trim();
    return form.officershipSelection;
  }, [form.officershipSelection, form.customOfficership, isCustomOfficer]);

  const resolvedDob = form.dobDay && form.dobMonth ? `${form.dobDay}/${form.dobMonth}` : '';

  const completedCount = useMemo(() => {
    const checks = [
      form.full_name.trim().length > 0,
      form.phone.trim().length > 0,
      resolvedHostel.length > 0,
      form.room_number.trim().length > 0,
      resolvedProgramme.length > 0,
      form.year_level.length > 0,
      resolvedDob.length > 0,
      form.is_cop_minister_child.length > 0,
      form.membership_status.length > 0,
      resolvedOfficership.length > 0,
      form.department.length > 0,
    ];
    return checks.filter(Boolean).length;
  }, [
    form.full_name,
    form.phone,
    resolvedHostel,
    form.room_number,
    resolvedProgramme,
    form.year_level,
    resolvedDob,
    form.is_cop_minister_child,
    form.membership_status,
    resolvedOfficership,
    form.department,
  ]);

  const progressPercent = Math.round((completedCount / 11) * 100);

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!form.full_name.trim()) {
      newErrors.full_name = 'Full name is required';
    } else if (form.full_name.trim().split(/\s+/).length < 2) {
      newErrors.full_name = 'Please enter both your first name and surname';
    }

    if (!form.phone.trim()) {
      newErrors.phone = 'Contact number is required';
    } else if (!/^[+0-9\s-]{9,15}$/.test(form.phone.trim())) {
      newErrors.phone = 'Enter a valid phone number (e.g. 0244123456)';
    }

    if (!form.dobDay || !form.dobMonth) {
      newErrors.dob = 'Select both day and month of birth (DD/MM)';
    }

    if (!form.hostelSelection) {
      newErrors.hostel = 'Select your hall, hostel, or residence option';
    } else if (isCustomHostel && !form.customHostelLocation.trim()) {
      newErrors.customHostelLocation = isPrivateResidence
        ? 'Please describe where you stay (area / landmark)'
        : 'Please specify your hostel name and area';
    }

    if (!form.room_number.trim()) {
      newErrors.room_number = 'Enter your room number/label (or N/A if private residence)';
    }

    if (!form.programmeSelection) {
      newErrors.programme = 'Select your programme of study';
    } else if (isCustomProgramme && !form.customProgramme.trim()) {
      newErrors.customProgramme = 'Please specify your programme';
    }

    if (!form.year_level) {
      newErrors.year_level = 'Select your current level/year';
    }

    if (!form.is_cop_minister_child) {
      newErrors.is_cop_minister_child = "Please indicate whether you are a CoP Minister's child";
    }

    if (!form.membership_status) {
      newErrors.membership_status = 'Select Pentecost Member or Associate';
    }

    if (isCustomOfficer && !form.customOfficership.trim()) {
      newErrors.officership = 'Please specify your officership status';
    }

    if (!form.department) {
      newErrors.department = 'Select your PENSA department, committee, or wing';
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

    const payload = {
      full_name: form.full_name.trim(),
      phone: form.phone.trim(),
      hostel: resolvedHostel,
      room_number: form.room_number.trim(),
      programme: resolvedProgramme,
      year_level: form.year_level,
      dob: resolvedDob,
      is_cop_minister_child: form.is_cop_minister_child,
      membership_status: form.membership_status,
      officership_status: resolvedOfficership,
      department: form.department,
    };

    try {
      const res = await fetch('/api/members', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit registration');
      }

      const record: SubmittedRecord = {
        id: data.memberId || 'REC-' + Date.now().toString().slice(-6),
        ...payload,
      };
      setSubmittedData(record);
      setLockedMemberId(record.id);
      try {
        window.localStorage.setItem(PASS_STORAGE_KEY, JSON.stringify(record));
      } catch {
        // ignore storage errors
      }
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

  if (checkingStatus) {
    return (
      <div className="bg-white rounded-3xl border border-[#00205B]/15 shadow-xl p-10 max-w-2xl mx-auto flex flex-col items-center justify-center gap-3 text-center">
        <Loader2 className="w-7 h-7 animate-spin text-[#00205B]" />
        <p className="text-xs sm:text-sm font-bold text-[#00205B]">Checking census registration status...</p>
      </div>
    );
  }

  if (submittedData || lockedMemberId) {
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
              <div className="relative z-10 flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-[#FACC15] text-[#00205B] flex items-center justify-center shrink-0 shadow-lg">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <div>
                  <span className="text-[11px] uppercase tracking-[0.2em] font-extrabold text-[#FACC15] block">
                    Official Digital Census Pass
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                    Registration Already Recorded
                  </h2>
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100 text-xs">
                <span className="text-slate-500">Official Reference ID</span>
                <span className="font-mono font-bold text-[#00205B] bg-[#EEF4FF] px-3 py-1 rounded-lg border border-[#0038A8]/20">
                  {submittedData?.id || lockedMemberId}
                </span>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {submittedData ? (
                  <>
                    Thank you, <strong className="text-[#00205B]">{submittedData.full_name}</strong>. Your membership census registration has been recorded with the PENSA UMaT Secretariat.
                  </>
                ) : (
                  <>
                    A membership census registration has already been submitted from this device and verified in the PENSA UMaT Secretariat directory.
                  </>
                )}
              </p>

              {submittedData && (
                <div className="rounded-2xl border border-slate-200/80 bg-[#F8FAFD] p-5 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5">
                    <div>
                      <span className="text-slate-400 uppercase text-[10px] font-bold tracking-wider block">
                        Full Name
                      </span>
                      <span className="font-bold text-[#00205B]">{submittedData.full_name}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 uppercase text-[10px] font-bold tracking-wider block">
                        Contact
                      </span>
                      <span className="font-bold text-[#00205B]">{submittedData.phone}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 uppercase text-[10px] font-bold tracking-wider block">
                        Hall / Hostel
                      </span>
                      <span className="font-bold text-[#00205B]">{submittedData.hostel}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 uppercase text-[10px] font-bold tracking-wider block">
                        Room Number / Label
                      </span>
                      <span className="font-bold text-[#00205B]">{submittedData.room_number}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 uppercase text-[10px] font-bold tracking-wider block">
                        Programme
                      </span>
                      <span className="font-bold text-[#00205B]">{submittedData.programme}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 uppercase text-[10px] font-bold tracking-wider block">
                        Level / Year
                      </span>
                      <span className="font-bold text-[#00205B]">{submittedData.year_level}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 uppercase text-[10px] font-bold tracking-wider block">
                        Date of Birth (DD/MM)
                      </span>
                      <span className="font-bold text-[#00205B]">{submittedData.dob}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 uppercase text-[10px] font-bold tracking-wider block">
                        CoP Minister&apos;s Child
                      </span>
                      <span className="font-bold text-[#00205B]">{submittedData.is_cop_minister_child}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 uppercase text-[10px] font-bold tracking-wider block">
                        Membership Status
                      </span>
                      <span className="font-bold text-[#00205B]">{submittedData.membership_status}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 uppercase text-[10px] font-bold tracking-wider block">
                        Officership Status
                      </span>
                      <span className="font-bold text-[#00205B]">{submittedData.officership_status}</span>
                    </div>
                    <div className="sm:col-span-2">
                      <span className="text-slate-400 uppercase text-[10px] font-bold tracking-wider block">
                        PENSA Department / Committee / Wing
                      </span>
                      <span className="font-bold text-[#00205B]">{submittedData.department}</span>
                    </div>
                  </div>
                </div>
              )}

              <div className="p-3.5 rounded-xl bg-yellow-50/70 border border-yellow-300/60 text-[11px] text-[#00205B] flex items-start gap-2">
                <Lock className="w-4 h-4 text-[#0038A8] shrink-0 mt-0.5" />
                <span>
                  <strong>One submission per member:</strong> To keep our directory accurate, duplicate entries are blocked. If you need to update any detail on your record, please contact a PENSA UMaT executive.
                </span>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-1">
                <Link
                  href="/"
                  className="px-5 py-3 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold transition-colors text-center"
                >
                  Back to Home
                </Link>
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
            {completedCount} of 11 fields ({progressPercent}%)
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

        {/* Section 01: Personal & Contact */}
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-[#00205B] text-[#FACC15] text-xs font-black flex items-center justify-center">
                01
              </span>
              <h3 className="text-sm font-extrabold text-[#00205B] tracking-tight flex items-center gap-1.5">
                <User className="w-4 h-4 text-[#0038A8]" />
                <span>Personal &amp; Contact</span>
              </h3>
            </div>
            <span className="text-[#DC2626] text-[11px] font-bold">* Required</span>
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
                Contact (Phone / WhatsApp) <span className="text-[#DC2626]">*</span>
              </label>
              <input
                type="tel"
                autoComplete="tel"
                placeholder="e.g. 024 123 4567"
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
                Date of Birth (DD/MM) <span className="text-[#DC2626]">*</span>
              </label>
              <div className="grid grid-cols-2 gap-2">
                <select
                  aria-label="Day of birth"
                  value={form.dobDay}
                  onChange={(e) => setForm({ ...form, dobDay: e.target.value })}
                  className={inputClass(errors.dob)}
                >
                  <option value="">Day (DD)</option>
                  {Array.from({ length: maxDaysInSelectedMonth }, (_, i) => {
                    const d = String(i + 1).padStart(2, '0');
                    return (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    );
                  })}
                </select>
                <select
                  aria-label="Month of birth"
                  value={form.dobMonth}
                  onChange={(e) => {
                    const nextMonth = e.target.value;
                    const maxD = MONTHS.find((m) => m.value === nextMonth)?.maxDays ?? 31;
                    const safeDay =
                      form.dobDay && Number(form.dobDay) > maxD
                        ? String(maxD).padStart(2, '0')
                        : form.dobDay;
                    setForm({ ...form, dobMonth: nextMonth, dobDay: safeDay });
                  }}
                  className={inputClass(errors.dob)}
                >
                  <option value="">Month (MM)</option>
                  {MONTHS.map((m) => (
                    <option key={m.value} value={m.value}>
                      {m.label}
                    </option>
                  ))}
                </select>
              </div>
              {errors.dob && (
                <p className="text-[11px] text-[#DC2626] font-medium mt-1">{errors.dob}</p>
              )}
            </div>
          </div>
        </div>

        {/* Section 02: Residence & Academic Details */}
        <div className="space-y-4">
          <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
            <span className="w-7 h-7 rounded-lg bg-[#00205B] text-[#FACC15] text-xs font-black flex items-center justify-center">
              02
            </span>
            <h3 className="text-sm font-extrabold text-[#00205B] tracking-tight flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4 text-[#0038A8]" />
              <span>Accommodation &amp; Academic Profile</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Hall / Hostel Selector */}
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-[#00205B] mb-1.5">
                Hall / Hostel Name <span className="text-[#DC2626]">*</span>
                <span className="block text-[11px] font-normal text-slate-500 mt-0.5">
                  Select your UMaT hall or Tarkwa hostel — or choose &ldquo;Neither a Hall nor a Hostel&rdquo; to describe your location.
                </span>
              </label>

              {/* Quick Tap Top Halls */}
              <div className="mb-2.5 flex flex-wrap items-center gap-1.5">
                {QUICK_HALLS.map((hall) => {
                  const selected = form.hostelSelection === hall;
                  const shortLabel =
                    hall === 'Neither a Hall nor a Hostel (Describe Location)'
                      ? 'Neither Hall / Hostel'
                      : hall.replace(' (Main Campus)', '').replace(' (Akoon)', '');
                  return (
                    <button
                      key={hall}
                      type="button"
                      onClick={() =>
                        setForm({
                          ...form,
                          hostelSelection: hall,
                          customHostelLocation: NEEDS_CUSTOM_HOSTEL.has(hall)
                            ? form.customHostelLocation
                            : '',
                        })
                      }
                      className={`px-3 py-1.5 rounded-lg text-[11px] font-bold border transition-all inline-flex items-center gap-1 ${
                        selected
                          ? 'bg-[#00205B] text-[#FACC15] border-[#00205B] shadow-sm'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-[#EEF4FF]/70 hover:border-[#0038A8]/30'
                      }`}
                    >
                      <Building2 className="w-3 h-3" />
                      <span>{shortLabel}</span>
                    </button>
                  );
                })}
              </div>

              <select
                value={form.hostelSelection}
                onChange={(e) =>
                  setForm({
                    ...form,
                    hostelSelection: e.target.value,
                    customHostelLocation: NEEDS_CUSTOM_HOSTEL.has(e.target.value)
                      ? form.customHostelLocation
                      : '',
                  })
                }
                className={inputClass(errors.hostel)}
              >
                <option value="">-- Choose Your Hall or Hostel --</option>
                {HOSTEL_GROUPS.map((group) => (
                  <optgroup key={group.label} label={group.label}>
                    {group.options.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
              {errors.hostel && (
                <p className="text-[11px] text-[#DC2626] font-medium mt-1">{errors.hostel}</p>
              )}

              {/* Conditional Location / Custom Hostel Input */}
              <AnimatePresence>
                {isCustomHostel && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-3 p-4 rounded-2xl bg-[#EEF4FF]/60 border border-[#0038A8]/20">
                      <label className="block text-xs font-bold text-[#00205B] mb-1.5">
                        {isPrivateResidence
                          ? 'Describe Your Residential Location (Neither a Hall nor a Hostel)'
                          : 'Specify Hostel Name & Area in Tarkwa'}{' '}
                        <span className="text-[#DC2626]">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder={
                          isPrivateResidence
                            ? 'e.g. Private apartment at Cyanide, near Bankyim Junction'
                            : 'e.g. Peace Hostel, Tamso behind Shell Filling Station'
                        }
                        value={form.customHostelLocation}
                        onChange={(e) =>
                          setForm({ ...form, customHostelLocation: e.target.value })
                        }
                        className={inputClass(errors.customHostelLocation)}
                      />
                      {errors.customHostelLocation && (
                        <p className="text-[11px] text-[#DC2626] font-medium mt-1">
                          {errors.customHostelLocation}
                        </p>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Room Number / Room Label */}
            <div className="sm:col-span-2">
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold text-[#00205B]">
                  Room Number / Room Label <span className="text-[#DC2626]">*</span>
                </label>
                <button
                  type="button"
                  onClick={() => setForm({ ...form, room_number: 'N/A (Private Residence)' })}
                  className="text-[11px] font-bold text-[#0038A8] hover:underline"
                >
                  Tap if N/A
                </button>
              </div>
              <input
                type="text"
                placeholder="e.g. Room 204, Block B-12, or N/A"
                value={form.room_number}
                onChange={(e) => setForm({ ...form, room_number: e.target.value })}
                className={inputClass(errors.room_number)}
              />
              {errors.room_number && (
                <p className="text-[11px] text-[#DC2626] font-medium mt-1">{errors.room_number}</p>
              )}
            </div>

            {/* UMaT Programme Selector (Grouped by all 6 Faculties) */}
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-[#00205B] mb-1.5">
                Program (e.g. BSc Geomatic Engineering) <span className="text-[#DC2626]">*</span>
              </label>
              <select
                value={form.programmeSelection}
                onChange={(e) =>
                  setForm({
                    ...form,
                    programmeSelection: e.target.value,
                    customProgramme:
                      e.target.value === 'Other Programme (Specify)' ? form.customProgramme : '',
                  })
                }
                className={inputClass(errors.programme)}
              >
                <option value="">-- Select Your UMaT Programme --</option>
                {PROGRAMME_GROUPS.map((faculty) => (
                  <optgroup key={faculty.label} label={faculty.label}>
                    {faculty.options.map((prog) => (
                      <option key={prog} value={prog}>
                        {prog}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
              {errors.programme && (
                <p className="text-[11px] text-[#DC2626] font-medium mt-1">{errors.programme}</p>
              )}

              <AnimatePresence>
                {isCustomProgramme && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden mt-3"
                  >
                    <input
                      type="text"
                      placeholder="Enter your full programme title"
                      value={form.customProgramme}
                      onChange={(e) => setForm({ ...form, customProgramme: e.target.value })}
                      className={inputClass(errors.customProgramme)}
                    />
                    {errors.customProgramme && (
                      <p className="text-[11px] text-[#DC2626] font-medium mt-1">
                        {errors.customProgramme}
                      </p>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Level / Year */}
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-[#00205B] mb-1.5">
                Level / Year (e.g. Year Three) <span className="text-[#DC2626]">*</span>
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {YEAR_LEVELS.map((lvl) => {
                  const selected = form.year_level === lvl;
                  return (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setForm({ ...form, year_level: lvl })}
                      className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-all active:scale-[0.98] ${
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
          </div>
        </div>

        {/* Section 03: PENSA Membership, Officership & Departments */}
        <div className="space-y-5">
          <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
            <span className="w-7 h-7 rounded-lg bg-[#00205B] text-[#FACC15] text-xs font-black flex items-center justify-center">
              03
            </span>
            <h3 className="text-sm font-extrabold text-[#00205B] tracking-tight flex items-center gap-1.5">
              <Church className="w-4 h-4 text-[#DC2626]" />
              <span>Fellowship, Officership &amp; Departments</span>
            </h3>
          </div>

          {/* CoP Minister's Child */}
          <div>
            <label className="block text-xs font-bold text-[#00205B] mb-2">
              Are you a CoP Minister&apos;s child? <span className="text-[#DC2626]">*</span>
            </label>
            <div className="grid grid-cols-2 gap-3">
              {(['Yes', 'No'] as const).map((option) => {
                const active = form.is_cop_minister_child === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setForm({ ...form, is_cop_minister_child: option })}
                    className={`py-3 px-4 rounded-2xl border text-left transition-all flex items-center justify-between active:scale-[0.98] ${
                      active
                        ? 'bg-[#EEF4FF] border-[#0038A8] ring-1 ring-[#0038A8]'
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <span className="text-xs sm:text-sm font-extrabold text-[#00205B]">
                      {option === 'Yes' ? 'Yes, I am' : 'No'}
                    </span>
                    <span
                      className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                        active ? 'border-[#0038A8] bg-[#0038A8]' : 'border-slate-300'
                      }`}
                    >
                      {active && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                    </span>
                  </button>
                );
              })}
            </div>
            {errors.is_cop_minister_child && (
              <p className="text-[11px] text-[#DC2626] font-medium mt-1">
                {errors.is_cop_minister_child}
              </p>
            )}
          </div>

          {/* Membership Status */}
          <div>
            <label className="block text-xs font-bold text-[#00205B] mb-2">
              Indicate whether you are a Pentecost Member or an Associate{' '}
              <span className="text-[#DC2626]">*</span>
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {MEMBERSHIP_STATUSES.map((status) => {
                const active = form.membership_status === status;
                return (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setForm({ ...form, membership_status: status })}
                    className={`p-4 rounded-2xl border text-left transition-all active:scale-[0.99] ${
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
                        : 'Belong to another denomination & fellowship with PENSA'}
                    </p>
                  </button>
                );
              })}
            </div>
            {errors.membership_status && (
              <p className="text-[11px] text-[#DC2626] font-medium mt-1">
                {errors.membership_status}
              </p>
            )}
          </div>

          {/* Officership Status */}
          <div>
            <label className="block text-xs font-bold text-[#00205B] mb-2">
              Officership Status (e.g. Deacon, Deaconess, Elder, or None){' '}
              <span className="text-[#DC2626]">*</span>
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {OFFICERSHIP_OPTIONS.map((role) => {
                const selected = form.officershipSelection === role;
                return (
                  <button
                    key={role}
                    type="button"
                    onClick={() =>
                      setForm({
                        ...form,
                        officershipSelection: role,
                        customOfficership: role === 'Other' ? form.customOfficership : '',
                      })
                    }
                    className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-all active:scale-[0.98] ${
                      selected
                        ? 'bg-[#00205B] text-[#FACC15] border-[#00205B] shadow-sm'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-[#0038A8]/40 hover:bg-[#EEF4FF]/50'
                    }`}
                  >
                    {role}
                  </button>
                );
              })}
            </div>

            <AnimatePresence>
              {isCustomOfficer && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden mt-3"
                >
                  <input
                    type="text"
                    placeholder="Specify your officership title (e.g. Presiding Elder, Youth Leader)"
                    value={form.customOfficership}
                    onChange={(e) => setForm({ ...form, customOfficership: e.target.value })}
                    className={inputClass(errors.officership)}
                  />
                </motion.div>
              )}
            </AnimatePresence>
            {errors.officership && (
              <p className="text-[11px] text-[#DC2626] font-medium mt-1">{errors.officership}</p>
            )}
          </div>

          {/* PENSA Departments and Committees */}
          <div>
            <label className="block text-xs font-bold text-[#00205B] mb-1.5">
              PENSA Departments, Committees &amp; Wings <span className="text-[#DC2626]">*</span>
            </label>
            <select
              value={form.department}
              onChange={(e) =>
                setForm({ ...form, department: e.target.value as ChurchDepartment })
              }
              className={inputClass(errors.department)}
            >
              <option value="">-- Select Your PENSA Department / Committee / Wing --</option>
              {CHURCH_DEPARTMENTS.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
            <p className="text-[11px] text-slate-500 mt-1.5">
              Choose the department, committee, or wing you belong to (or <strong>None / General Member</strong> if not yet in one).
            </p>
            {errors.department && (
              <p className="text-[11px] text-[#DC2626] font-medium mt-1">{errors.department}</p>
            )}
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
