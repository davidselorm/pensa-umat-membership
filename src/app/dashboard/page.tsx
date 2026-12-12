'use client';

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  Users,
  ShieldCheck,
  Search,
  Filter,
  Download,
  Phone,
  MessageSquare,
  CheckSquare,
  Square,
  Edit,
  Trash2,
  Plus,
  Building,
  Building2,
  UserCheck,
  UserX,
  X,
  Check,
  ChevronDown,
  Layers,
  GraduationCap,
  Calendar,
  Home,
  RefreshCw,
  ExternalLink,
  Info,
  Loader2,
  UserPlus,
  Database,
  KeyRound,
  Lock
} from 'lucide-react';
import {
  Member,
  FamilyUnit,
  DashboardStats,
  YEAR_LEVELS,
  MEMBERSHIP_STATUSES,
  OFFICERSHIP_OPTIONS,
  CHURCH_DEPARTMENTS,
  PROGRAMME_GROUPS,
  SUGGESTED_HOSTELS,
  SUGGESTED_PROGRAMMES
} from '@/lib/types';

export default function DashboardPage() {
  const router = useRouter();

  // Auth & Page State
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'directory' | 'family_units' | 'analytics' | 'security'>('directory');

  // Data
  const [members, setMembers] = useState<Member[]>([]);
  const [familyUnits, setFamilyUnits] = useState<FamilyUnit[]>([]);
  const [stats, setStats] = useState<DashboardStats | null>(null);

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [levelFilter, setLevelFilter] = useState('ALL');
  const [hostelFilter, setHostelFilter] = useState('ALL');
  const [programmeFilter, setProgrammeFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [deptFilter, setDeptFilter] = useState('ALL');
  const [familyFilter, setFamilyFilter] = useState('ALL');

  // Bulk Selection
  const [selectedMemberIds, setSelectedMemberIds] = useState<string[]>([]);
  const [showBulkModal, setShowBulkModal] = useState(false);
  const [bulkTargetUnit, setBulkTargetUnit] = useState<string>('');
  const [bulkLoading, setBulkLoading] = useState(false);

  // Member Detail / Edit Drawer
  const [viewingMember, setViewingMember] = useState<Member | null>(null);
  const [isEditingMember, setIsEditingMember] = useState(false);
  const [editForm, setEditForm] = useState<Partial<Member>>({});
  const [savingMember, setSavingMember] = useState(false);

  // Family Unit Create / Edit Modal
  const [showFamilyModal, setShowFamilyModal] = useState(false);
  const [editingFamilyUnit, setEditingFamilyUnit] = useState<FamilyUnit | null>(null);
  const [familyForm, setFamilyForm] = useState({ name: '', leader_name: '', leader_phone: '', meeting_info: '' });
  const [savingFamily, setSavingFamily] = useState(false);

  // Feedback Notification
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Database Health & Executive Security
  const [dbHealth, setDbHealth] = useState<{ database: string; persistent: boolean } | null>(null);
  const [currentExecId, setCurrentExecId] = useState<string | null>(null);
  const [executives, setExecutives] = useState<Array<{ id: string; name: string; email: string; role: string; created_at: string }>>([]);
  const [execForm, setExecForm] = useState({ name: '', email: '', role: 'Secretary', password: '' });
  const [addingExec, setAddingExec] = useState(false);
  const [pwForm, setPwForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [changingPw, setChangingPw] = useState(false);

  // Manual Add Member Modal
  const [showAddMemberModal, setShowAddMemberModal] = useState(false);
  const [addingMember, setAddingMember] = useState(false);
  const [addMemberForm, setAddMemberForm] = useState({
    full_name: '',
    phone: '',
    dob: '',
    programme: '',
    year_level: 'Year One (Level 100)',
    hostel: '',
    room_number: '',
    is_cop_minister_child: 'No',
    membership_status: 'Pentecost Member',
    officership_status: 'None',
    department: 'None / General Member',
    family_unit_id: '',
  });

  const loadMembers = useCallback(async () => {
    try {
      const params = new URLSearchParams();
      if (searchQuery) params.set('q', searchQuery);
      if (levelFilter !== 'ALL') params.set('level', levelFilter);
      if (hostelFilter !== 'ALL') params.set('hostel', hostelFilter);
      if (programmeFilter !== 'ALL') params.set('programme', programmeFilter);
      if (statusFilter !== 'ALL') params.set('status', statusFilter);
      if (deptFilter !== 'ALL') params.set('department', deptFilter);
      if (familyFilter !== 'ALL') params.set('familyUnit', familyFilter);

      const res = await fetch(`/api/members?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        setMembers(data.members || []);
      }
    } catch (err) {
      console.error('Failed to load members:', err);
    }
  }, [searchQuery, levelFilter, hostelFilter, programmeFilter, statusFilter, deptFilter, familyFilter]);

  useEffect(() => {
    const checkAuthAndLoad = async () => {
      try {
        setLoading(true);
        const authRes = await fetch('/api/auth/me');
        if (!authRes.ok) {
          router.push('/login');
          return;
        }
        const authData = await authRes.json();
        setCurrentExecId(authData.user?.id || null);
        await Promise.all([loadStats(), loadFamilyUnits(), loadMembers(), loadDbHealth(), loadExecutives()]);
      } catch (err) {
        console.error(err);
        router.push('/login');
      } finally {
        setLoading(false);
      }
    };
    checkAuthAndLoad();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router]);

  const showNotice = (message: string, type: 'success' | 'error' = 'success') => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 4000);
  };

  const loadStats = async () => {
    try {
      const res = await fetch('/api/stats');
      if (res.ok) {
        const data = await res.json();
        setStats(data.stats);
      }
    } catch (err) {
      console.error('Failed to load stats:', err);
    }
  };

  const loadFamilyUnits = async () => {
    try {
      const res = await fetch('/api/family-units');
      if (res.ok) {
        const data = await res.json();
        setFamilyUnits(data.units || []);
      }
    } catch (err) {
      console.error('Failed to load family units:', err);
    }
  };

  const loadDbHealth = async () => {
    try {
      const res = await fetch('/api/health');
      if (res.ok) {
        const data = await res.json();
        setDbHealth({ database: data.database, persistent: data.persistent });
      }
    } catch (err) {
      console.error('Failed to check DB health:', err);
    }
  };

  const loadExecutives = async () => {
    try {
      const res = await fetch('/api/executives');
      if (res.ok) {
        const data = await res.json();
        setExecutives(data.executives || []);
      }
    } catch (err) {
      console.error('Failed to load executives:', err);
    }
  };

  const handleAddMember = async (e: React.FormEvent) => {
    e.preventDefault();
    setAddingMember(true);
    try {
      const res = await fetch('/api/members', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(addMemberForm),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to add member');
      }
      showNotice('Member added to directory');
      setShowAddMemberModal(false);
      setAddMemberForm({
        full_name: '',
        phone: '',
        dob: '',
        programme: '',
        year_level: 'Year One (Level 100)',
        hostel: '',
        room_number: '',
        is_cop_minister_child: 'No',
        membership_status: 'Pentecost Member',
        officership_status: 'None',
        department: 'None / General Member',
        family_unit_id: '',
      });
      await Promise.all([loadMembers(), loadStats(), loadFamilyUnits()]);
    } catch (err: any) {
      showNotice(err.message || 'Failed to add member', 'error');
    } finally {
      setAddingMember(false);
    }
  };

  const handleCreateExecutive = async (e: React.FormEvent) => {
    e.preventDefault();
    setAddingExec(true);
    try {
      const res = await fetch('/api/executives', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(execForm),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to create executive');
      }
      showNotice('Executive account created');
      setExecForm({ name: '', email: '', role: 'Secretary', password: '' });
      await loadExecutives();
    } catch (err: any) {
      showNotice(err.message || 'Failed to create executive', 'error');
    } finally {
      setAddingExec(false);
    }
  };

  const handleDeleteExecutive = async (id: string, name: string) => {
    if (!confirm(`Remove executive account for ${name}?`)) return;
    try {
      const res = await fetch(`/api/executives/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to remove executive');
      }
      showNotice('Executive account removed');
      await loadExecutives();
    } catch (err: any) {
      showNotice(err.message || 'Failed to remove executive', 'error');
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (pwForm.newPassword !== pwForm.confirmPassword) {
      showNotice('New passwords do not match', 'error');
      return;
    }
    setChangingPw(true);
    try {
      const res = await fetch('/api/auth/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          currentPassword: pwForm.currentPassword,
          newPassword: pwForm.newPassword,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to update password');
      }
      showNotice('Password updated successfully');
      setPwForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err: any) {
      showNotice(err.message || 'Failed to update password', 'error');
    } finally {
      setChangingPw(false);
    }
  };

  // Reload when filters change
  useEffect(() => {
    if (!loading) {
      const timer = setTimeout(() => {
        loadMembers();
      }, 250);
      return () => clearTimeout(timer);
    }
  }, [loading, loadMembers]);

  // Bulk selection helpers
  const handleSelectAll = () => {
    if (selectedMemberIds.length === members.length) {
      setSelectedMemberIds([]);
    } else {
      setSelectedMemberIds(members.map((m) => m.id));
    }
  };

  const handleToggleSelect = (id: string) => {
    if (selectedMemberIds.includes(id)) {
      setSelectedMemberIds(selectedMemberIds.filter((item) => item !== id));
    } else {
      setSelectedMemberIds([...selectedMemberIds, id]);
    }
  };

  const handleBulkAssign = async () => {
    if (!bulkTargetUnit) {
      alert('Please select a Family Unit to assign, or choose Unassigned.');
      return;
    }
    setBulkLoading(true);
    try {
      const res = await fetch('/api/members/bulk-assign', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          memberIds: selectedMemberIds,
          familyUnitId: bulkTargetUnit,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      showNotice(data.message || 'Members assigned successfully');
      setShowBulkModal(false);
      setSelectedMemberIds([]);
      await Promise.all([loadMembers(), loadStats(), loadFamilyUnits()]);
    } catch (err: any) {
      showNotice(err.message || 'Bulk assignment failed', 'error');
    } finally {
      setBulkLoading(false);
    }
  };

  // Export to CSV
  const handleExportCsv = () => {
    const params = new URLSearchParams();
    if (searchQuery) params.set('q', searchQuery);
    if (levelFilter !== 'ALL') params.set('level', levelFilter);
    if (hostelFilter !== 'ALL') params.set('hostel', hostelFilter);
    if (programmeFilter !== 'ALL') params.set('programme', programmeFilter);
    if (statusFilter !== 'ALL') params.set('status', statusFilter);
    if (deptFilter !== 'ALL') params.set('department', deptFilter);
    if (familyFilter !== 'ALL') params.set('familyUnit', familyFilter);

    window.open(`/api/export?${params.toString()}`, '_blank');
  };

  // WhatsApp link formatter (handles 024... -> 23324...)
  const getWhatsAppLink = (phone: string, name: string) => {
    let clean = phone.replace(/[^0-9]/g, '');
    if (clean.startsWith('0') && clean.length === 10) {
      clean = '233' + clean.substring(1);
    }
    const message = encodeURIComponent(`Hi ${name}, warm Christian greetings from PENSA UMaT Secretariat!`);
    return `https://wa.me/${clean}?text=${message}`;
  };

  // Member Edit / Save
  const startEditMember = (member: Member) => {
    setEditForm({ ...member });
    setIsEditingMember(true);
  };

  const handleSaveMember = async () => {
    if (!viewingMember) return;
    setSavingMember(true);
    try {
      const res = await fetch(`/api/members/${viewingMember.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editForm),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      showNotice('Member updated successfully');
      setIsEditingMember(false);
      // Update local member
      const updated = { ...viewingMember, ...editForm } as Member;
      if (editForm.family_unit_id) {
        const u = familyUnits.find((f) => f.id === editForm.family_unit_id);
        updated.family_unit_name = u ? u.name : null;
      } else if (editForm.family_unit_id === '') {
        updated.family_unit_name = null;
      }
      setViewingMember(updated);
      await Promise.all([loadMembers(), loadStats(), loadFamilyUnits()]);
    } catch (err: any) {
      showNotice(err.message || 'Failed to update member', 'error');
    } finally {
      setSavingMember(false);
    }
  };

  const handleDeleteMember = async (id: string) => {
    if (!confirm('Are you sure you want to delete this member record? This cannot be undone.')) return;
    try {
      const res = await fetch(`/api/members/${id}`, { method: 'DELETE' });
      if (res.ok) {
        showNotice('Member removed successfully');
        setViewingMember(null);
        await Promise.all([loadMembers(), loadStats(), loadFamilyUnits()]);
      }
    } catch (err: any) {
      showNotice(err.message || 'Failed to delete member', 'error');
    }
  };

  // Family Unit Save / Delete
  const openNewFamilyModal = () => {
    setEditingFamilyUnit(null);
    setFamilyForm({ name: '', leader_name: '', leader_phone: '', meeting_info: '' });
    setShowFamilyModal(true);
  };

  const openEditFamilyModal = (unit: FamilyUnit) => {
    setEditingFamilyUnit(unit);
    setFamilyForm({
      name: unit.name,
      leader_name: unit.leader_name,
      leader_phone: unit.leader_phone,
      meeting_info: unit.meeting_info || '',
    });
    setShowFamilyModal(true);
  };

  const handleSaveFamilyUnit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingFamily(true);
    try {
      if (editingFamilyUnit) {
        const res = await fetch(`/api/family-units/${editingFamilyUnit.id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(familyForm),
        });
        if (!res.ok) throw new Error('Failed to update family unit');
        showNotice('Family unit updated');
      } else {
        const res = await fetch('/api/family-units', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(familyForm),
        });
        if (!res.ok) throw new Error('Failed to create family unit');
        showNotice('Family unit created');
      }
      setShowFamilyModal(false);
      await Promise.all([loadFamilyUnits(), loadMembers(), loadStats()]);
    } catch (err: any) {
      showNotice(err.message || 'Error saving family unit', 'error');
    } finally {
      setSavingFamily(false);
    }
  };

  const handleDeleteFamilyUnit = async (id: string) => {
    if (!confirm('Are you sure you want to delete this Family Unit? Any members assigned to it will become Unassigned.')) return;
    try {
      const res = await fetch(`/api/family-units/${id}`, { method: 'DELETE' });
      if (res.ok) {
        showNotice('Family Unit deleted');
        await Promise.all([loadFamilyUnits(), loadMembers(), loadStats()]);
      }
    } catch (err: any) {
      showNotice(err.message || 'Failed to delete unit', 'error');
    }
  };

  // Unique programmes for filter dropdown
  const uniqueProgrammes = useMemo(() => {
    const set = new Set<string>();
    members.forEach((m) => {
      if (m.programme) set.add(m.programme);
    });
    return Array.from(set).sort();
  }, [members]);

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center py-20 bg-slate-50">
        <div className="text-center space-y-3">
          <Loader2 className="w-10 h-10 animate-spin text-[#00205B] mx-auto" />
          <p className="text-sm font-semibold text-slate-600">Loading PENSA UMaT Secretariat Hub...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-slate-50 py-6 px-3 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
      {/* Toast Notification */}
      {notification && (
        <div
          className={`fixed bottom-5 right-5 z-50 px-4 py-3 rounded-xl shadow-xl flex items-center gap-2 text-sm font-medium animate-in slide-in-from-bottom-5 ${
            notification.type === 'success'
              ? 'bg-[#00205B] text-white border border-yellow-400/40'
              : 'bg-red-600 text-white'
          }`}
        >
          {notification.type === 'success' ? <Check className="w-4 h-4 text-yellow-400" /> : <Info className="w-4 h-4" />}
          <span>{notification.message}</span>
        </div>
      )}

      {/* Secretariat Command Header */}
      <div className="bg-gradient-to-br from-[#00205B] via-[#002B7F] to-[#04112B] rounded-3xl p-5 sm:p-7 text-white shadow-xl border border-white/10 mb-6 relative overflow-hidden">
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold tracking-widest uppercase bg-[#FACC15]/15 text-[#FACC15] border border-[#FACC15]/30">
                Secretariat Command Hub
              </span>
              {dbHealth && (
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border inline-flex items-center gap-1 ${
                    dbHealth.database === 'turso'
                      ? 'bg-emerald-500/15 text-emerald-200 border-emerald-400/30'
                      : dbHealth.persistent
                      ? 'bg-white/10 text-white/90 border-white/20'
                      : 'bg-[#DC2626]/20 text-red-200 border-[#DC2626]/40'
                  }`}
                >
                  <Database className="w-3 h-3" />
                  {dbHealth.database === 'turso'
                    ? 'Turso Cloud'
                    : dbHealth.persistent
                    ? 'Local SQLite'
                    : 'Ephemeral DB'}
                </span>
              )}
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Executive Admin Dashboard
            </h1>
            <p className="text-xs sm:text-sm text-white/75 mt-1">
              Manage membership census records, outreach, residential Family Units, and authorized executives.
            </p>
          </div>

          {/* Global Action Toolbar */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => {
                loadMembers();
                loadStats();
                loadFamilyUnits();
                showNotice('Data refreshed');
              }}
              className="p-2.5 rounded-xl border border-white/15 bg-white/10 hover:bg-white/15 text-white transition-all"
              title="Refresh Directory"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
            <button
              onClick={handleExportCsv}
              className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold text-xs sm:text-sm flex items-center gap-2 transition-all"
            >
              <Download className="w-4 h-4 text-[#FACC15]" />
              <span>Export CSV</span>
            </button>
            <button
              onClick={openNewFamilyModal}
              className="px-4 py-2.5 rounded-xl bg-[#04112B]/80 hover:bg-[#04112B] border border-white/20 text-white font-semibold text-xs sm:text-sm flex items-center gap-2 transition-all active:scale-95"
            >
              <Plus className="w-4 h-4 text-[#FACC15]" />
              <span>New Cell</span>
            </button>
            <button
              onClick={() => setShowAddMemberModal(true)}
              className="btn-sheen px-4 py-2.5 rounded-xl bg-[#FACC15] hover:bg-yellow-300 text-[#00205B] font-extrabold text-xs sm:text-sm shadow-md flex items-center gap-2 transition-all active:scale-95"
            >
              <UserPlus className="w-4 h-4" />
              <span>Add Member</span>
            </button>
          </div>
        </div>
      </div>

      {/* 1. Overview KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
        <button
          type="button"
          onClick={() => {
            setStatusFilter('ALL');
            setFamilyFilter('ALL');
            setActiveTab('directory');
          }}
          className="text-left bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-sm hover:border-[#0038A8]/40 transition-all relative overflow-hidden"
        >
          <div className="absolute top-0 inset-x-0 h-1 bg-[#00205B]" />
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-[11px] font-extrabold uppercase tracking-wider">Total Members</span>
            <span className="w-8 h-8 rounded-lg bg-[#EEF4FF] flex items-center justify-center">
              <Users className="w-4 h-4 text-[#00205B]" />
            </span>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-[#00205B] tabular-nums">
            {stats?.totalMembers || 0}
          </div>
          <p className="text-[11px] text-slate-400 mt-1">All registered records</p>
        </button>

        <button
          type="button"
          onClick={() => {
            setStatusFilter('Pentecost Member');
            setActiveTab('directory');
          }}
          className="text-left bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-sm hover:border-[#DC2626]/40 transition-all relative overflow-hidden"
        >
          <div className="absolute top-0 inset-x-0 h-1 bg-[#DC2626]" />
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-[11px] font-extrabold uppercase tracking-wider">Pentecost</span>
            <span className="w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center">
              <UserCheck className="w-4 h-4 text-[#DC2626]" />
            </span>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-[#DC2626] tabular-nums">
            {stats?.pentecostCount || 0}
          </div>
          <p className="text-[11px] text-slate-400 mt-1">COP members</p>
        </button>

        <button
          type="button"
          onClick={() => {
            setStatusFilter('Associate');
            setActiveTab('directory');
          }}
          className="text-left bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-sm hover:border-[#0038A8]/40 transition-all relative overflow-hidden"
        >
          <div className="absolute top-0 inset-x-0 h-1 bg-[#0038A8]" />
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-[11px] font-extrabold uppercase tracking-wider">Associates</span>
            <span className="w-8 h-8 rounded-lg bg-[#EEF4FF] flex items-center justify-center">
              <UserPlus className="w-4 h-4 text-[#0038A8]" />
            </span>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-[#0038A8] tabular-nums">
            {stats?.associateCount || 0}
          </div>
          <p className="text-[11px] text-slate-400 mt-1">Associate brethren</p>
        </button>

        <button
          type="button"
          onClick={() => {
            setFamilyFilter('UNASSIGNED');
            setActiveTab('directory');
          }}
          className="text-left bg-white p-4 sm:p-5 rounded-2xl border border-yellow-300/80 shadow-sm hover:border-yellow-400 transition-all relative overflow-hidden"
        >
          <div className="absolute top-0 inset-x-0 h-1 bg-[#FACC15]" />
          <div className="flex items-center justify-between text-yellow-800 mb-2">
            <span className="text-[11px] font-extrabold uppercase tracking-wider">Unassigned</span>
            <span className="w-8 h-8 rounded-lg bg-yellow-50 flex items-center justify-center">
              <UserX className="w-4 h-4 text-yellow-600" />
            </span>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-[#00205B] tabular-nums">
            {stats?.unassignedCount || 0}
          </div>
          <p className="text-[11px] text-yellow-700 mt-1">Tap to assign cells</p>
        </button>
      </div>

      {/* Liquid Segmented Pill Tabs Navigation */}
      <div className="bg-white p-1.5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-1.5 mb-6 overflow-x-auto no-scrollbar">
        {[
          { id: 'directory' as const, label: `Members Directory (${members.length})`, icon: <Users className="w-4 h-4" /> },
          { id: 'family_units' as const, label: `Family Units (${familyUnits.length})`, icon: <Building className="w-4 h-4" /> },
          { id: 'analytics' as const, label: 'Demographics', icon: <Layers className="w-4 h-4" /> },
          { id: 'security' as const, label: 'Executives & DB', icon: <ShieldCheck className="w-4 h-4" /> },
        ].map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 whitespace-nowrap transition-colors shrink-0 ${
                active ? 'text-[#FACC15]' : 'text-slate-600 hover:text-[#00205B]'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="dashboard-tab-pill"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-xl bg-[#00205B] shadow-md"
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                {tab.icon}
                <span>{tab.label}</span>
              </span>
            </button>
          );
        })}
      </div>

      {/* ===================== TAB 1: MEMBERS DIRECTORY ===================== */}
      {activeTab === 'directory' && (
        <div className="space-y-4">
          {/* 2. Search & Multi-Filter Bar */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-sm space-y-3">
            {/* Live Search Bar */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Search className="w-5 h-5" />
              </div>
              <input
                type="text"
                placeholder="Search live by Full Name or Phone Number..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-10 py-3 rounded-xl border border-slate-200 text-sm bg-slate-50/50 focus:bg-white focus:border-[#00205B] focus:ring-2 focus:ring-blue-100 outline-none transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Simultaneous Filter Dropdowns */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 pt-1 text-xs">
              {/* Year Level */}
              <div>
                <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">Year Level</label>
                <select
                  value={levelFilter}
                  onChange={(e) => setLevelFilter(e.target.value)}
                  className="w-full p-2 rounded-lg border border-slate-200 bg-white font-medium text-slate-700 outline-none focus:border-[#00205B]"
                >
                  <option value="ALL">All Levels</option>
                  {YEAR_LEVELS.map((lvl) => (
                    <option key={lvl} value={lvl}>{lvl}</option>
                  ))}
                </select>
              </div>

              {/* Hostel */}
              <div>
                <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">Hostel / Hall</label>
                <select
                  value={hostelFilter}
                  onChange={(e) => setHostelFilter(e.target.value)}
                  className="w-full p-2 rounded-lg border border-slate-200 bg-white font-medium text-slate-700 outline-none focus:border-[#00205B]"
                >
                  <option value="ALL">All Hostels / Areas</option>
                  <option value="KT Hall">KT Hall</option>
                  <option value="Chamber of Mines">Chamber of Mines Hall</option>
                  <option value="Gold Refinery">Gold Refinery Hall</option>
                  <option value="Agric Hill">Agric Hill Hostels</option>
                  <option value="Brahabebome">Brahabebome Hostels</option>
                  <option value="Tamso">Tamso Hostels</option>
                  <option value="Teberebe">Teberebe Hostels</option>
                  <option value="Akyempim">Akyempim / Afuanta</option>
                  <option value="Tarkwa Banso">Tarkwa Banso / Camp City</option>
                  <option value="Private Residence">Non-Hostel / Private Residence</option>
                </select>
              </div>

              {/* Membership Status */}
              <div>
                <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">Status</label>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full p-2 rounded-lg border border-slate-200 bg-white font-medium text-slate-700 outline-none focus:border-[#00205B]"
                >
                  <option value="ALL">All Statuses</option>
                  {MEMBERSHIP_STATUSES.map((st) => (
                    <option key={st} value={st}>{st}</option>
                  ))}
                </select>
              </div>

              {/* Department */}
              <div>
                <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">Department</label>
                <select
                  value={deptFilter}
                  onChange={(e) => setDeptFilter(e.target.value)}
                  className="w-full p-2 rounded-lg border border-slate-200 bg-white font-medium text-slate-700 outline-none focus:border-[#00205B]"
                >
                  <option value="ALL">All Departments</option>
                  {CHURCH_DEPARTMENTS.map((dept) => (
                    <option key={dept} value={dept}>{dept}</option>
                  ))}
                </select>
              </div>

              {/* Family Unit */}
              <div>
                <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">Family Unit</label>
                <select
                  value={familyFilter}
                  onChange={(e) => setFamilyFilter(e.target.value)}
                  className="w-full p-2 rounded-lg border border-slate-200 bg-white font-medium text-slate-700 outline-none focus:border-[#00205B]"
                >
                  <option value="ALL">All Units</option>
                  <option value="UNASSIGNED">Unassigned Only</option>
                  {familyUnits.map((u) => (
                    <option key={u.id} value={u.id}>{u.name}</option>
                  ))}
                </select>
              </div>

              {/* Reset Filters */}
              <div className="flex items-end">
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setLevelFilter('ALL');
                    setHostelFilter('ALL');
                    setProgrammeFilter('ALL');
                    setStatusFilter('ALL');
                    setDeptFilter('ALL');
                    setFamilyFilter('ALL');
                  }}
                  className="w-full p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 font-semibold text-xs flex items-center justify-center gap-1 transition-all"
                >
                  <RefreshCw className="w-3.5 h-3.5" /> Reset
                </button>
              </div>
            </div>
          </div>

          {/* Bulk Action Bar (when members selected) */}
          {selectedMemberIds.length > 0 && (
            <div className="bg-[#00205B] text-white p-3 sm:p-4 rounded-xl flex flex-wrap items-center justify-between gap-3 shadow-md animate-in fade-in duration-200">
              <div className="flex items-center gap-3">
                <span className="text-xs sm:text-sm font-semibold bg-white/20 px-2.5 py-1 rounded-lg">
                  {selectedMemberIds.length} member{selectedMemberIds.length > 1 ? 's' : ''} selected
                </span>
                <button
                  onClick={() => setSelectedMemberIds([])}
                  className="text-xs text-slate-300 hover:text-white underline"
                >
                  Clear Selection
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowBulkModal(true)}
                  className="px-4 py-2 bg-gradient-to-r from-yellow-500 to-yellow-500 text-slate-950 font-bold rounded-lg text-xs sm:text-sm shadow transition-all active:scale-95 flex items-center gap-1.5"
                >
                  <Building className="w-4 h-4" />
                  Assign to Family Unit
                </button>
              </div>
            </div>
          )}

          {/* Directory Content: Desktop Table & Mobile Cards */}
          {members.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
              <Users className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-slate-700">No Members Match Your Filter</h3>
              <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-sm mx-auto">
                Try clearing your search query or adjusting the filters above.
              </p>
            </div>
          ) : (
            <>
              {/* DESKTOP TABLE VIEW (hidden on mobile) */}
              <div className="hidden lg:block bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 uppercase text-[10px] tracking-wider">
                      <tr>
                        <th className="py-3 px-4 w-10">
                          <button
                            onClick={handleSelectAll}
                            className="text-slate-400 hover:text-[#00205B]"
                            title="Select All"
                          >
                            {selectedMemberIds.length === members.length && members.length > 0 ? (
                              <CheckSquare className="w-4 h-4 text-[#00205B]" />
                            ) : (
                              <Square className="w-4 h-4" />
                            )}
                          </button>
                        </th>
                        <th className="py-3 px-4">Member Name</th>
                        <th className="py-3 px-4">Phone / WhatsApp</th>
                        <th className="py-3 px-4">Level & Programme</th>
                        <th className="py-3 px-4">Hostel</th>
                        <th className="py-3 px-4">Department</th>
                        <th className="py-3 px-4">Family Unit</th>
                        <th className="py-3 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {members.map((member) => {
                        const isSelected = selectedMemberIds.includes(member.id);
                        return (
                          <tr
                            key={member.id}
                            className={`hover:bg-blue-50/40 transition-colors ${
                              isSelected ? 'bg-yellow-50/50' : ''
                            }`}
                          >
                            <td className="py-3.5 px-4">
                              <button
                                onClick={() => handleToggleSelect(member.id)}
                                className="text-slate-400 hover:text-[#00205B]"
                              >
                                {isSelected ? (
                                  <CheckSquare className="w-4 h-4 text-[#00205B]" />
                                ) : (
                                  <Square className="w-4 h-4" />
                                )}
                              </button>
                            </td>

                            {/* Full Name & Status Badge */}
                            <td className="py-3.5 px-4">
                              <div
                                onClick={() => setViewingMember(member)}
                                className="font-bold text-[#00205B] cursor-pointer hover:underline flex items-center gap-1.5"
                              >
                                <span>{member.full_name}</span>
                              </div>
                              <div className="flex flex-wrap items-center gap-1 mt-0.5">
                                <span
                                  className={`text-[10px] px-1.5 py-0.2 rounded font-semibold ${
                                    member.membership_status === 'Pentecost Member'
                                      ? 'bg-red-50 text-red-700 border border-red-200'
                                      : 'bg-yellow-50 text-yellow-700 border border-yellow-200'
                                  }`}
                                >
                                  {member.membership_status}
                                </span>
                                {member.officership_status && member.officership_status !== 'None' && (
                                  <span className="text-[10px] px-1.5 py-0.2 rounded font-bold bg-[#EEF4FF] text-[#00205B] border border-[#0038A8]/20">
                                    {member.officership_status}
                                  </span>
                                )}
                                {member.is_cop_minister_child === 'Yes' && (
                                  <span className="text-[10px] px-1.5 py-0.2 rounded font-bold bg-yellow-100 text-[#00205B] border border-yellow-300">
                                    Minister&apos;s Child
                                  </span>
                                )}
                              </div>
                            </td>

                            {/* Phone with One-Tap Actions */}
                            <td className="py-3.5 px-4 whitespace-nowrap">
                              <div className="font-mono text-xs text-slate-700 font-semibold">{member.phone}</div>
                              <div className="flex items-center gap-1 mt-1">
                                <a
                                  href={`tel:${member.phone}`}
                                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-blue-50 hover:bg-blue-100 text-[#00205B] text-[11px] font-semibold border border-blue-200"
                                  title="Call member"
                                >
                                  <Phone className="w-3 h-3 text-blue-600" />
                                  <span>Call</span>
                                </a>
                                <a
                                  href={getWhatsAppLink(member.phone, member.full_name)}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-red-50 hover:bg-red-100 text-red-800 text-[11px] font-semibold border border-red-200"
                                  title="WhatsApp member"
                                >
                                  <MessageSquare className="w-3 h-3 text-red-600" />
                                  <span>WhatsApp</span>
                                </a>
                              </div>
                            </td>

                            {/* Level & Programme */}
                            <td className="py-3.5 px-4 max-w-xs">
                              <span className="inline-block px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 text-[10px] font-bold mr-1.5">
                                {member.year_level}
                              </span>
                              <span className="text-slate-600 text-xs truncate block mt-0.5" title={member.programme}>
                                {member.programme}
                              </span>
                            </td>

                            {/* Hostel & Room */}
                            <td className="py-3.5 px-4 text-slate-700 text-xs">
                              <div className="flex items-center gap-1">
                                <Building2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                                <span className="font-medium">{member.hostel}</span>
                              </div>
                              {member.room_number && (
                                <span className="text-[11px] text-slate-500 block mt-0.5 pl-4">
                                  Room: {member.room_number}
                                </span>
                              )}
                            </td>

                            {/* Department */}
                            <td className="py-3.5 px-4 text-xs font-semibold text-[#00205B]">
                              <span className="bg-slate-100 px-2 py-1 rounded-md">
                                {member.department}
                              </span>
                            </td>

                            {/* Family Unit */}
                            <td className="py-3.5 px-4">
                              {member.family_unit_name ? (
                                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-50 text-[#00205B] border border-blue-200">
                                  <Building className="w-3 h-3 text-yellow-500" />
                                  {member.family_unit_name}
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-yellow-50 text-yellow-700 border border-yellow-200">
                                  Unassigned
                                </span>
                              )}
                            </td>

                            {/* Actions */}
                            <td className="py-3.5 px-4 text-right">
                              <button
                                onClick={() => setViewingMember(member)}
                                className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-slate-100 hover:bg-[#00205B] hover:text-white text-slate-700 transition-colors"
                              >
                                View Details
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* MOBILE CARDS VIEW (optimized for phones) */}
              <div className="lg:hidden space-y-3">
                <div className="flex items-center justify-between px-1 text-xs text-slate-500">
                  <span>Showing {members.length} members</span>
                  <button onClick={handleSelectAll} className="font-semibold text-[#00205B]">
                    {selectedMemberIds.length === members.length ? 'Deselect All' : 'Select All'}
                  </button>
                </div>

                {members.map((member) => {
                  const isSelected = selectedMemberIds.includes(member.id);
                  return (
                    <div
                      key={member.id}
                      className={`bg-white rounded-2xl p-4 border transition-all shadow-sm ${
                        isSelected ? 'border-[#00205B] ring-2 ring-blue-100' : 'border-slate-200'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-start gap-2.5">
                          <button
                            onClick={() => handleToggleSelect(member.id)}
                            className="mt-1 text-slate-400"
                          >
                            {isSelected ? (
                              <CheckSquare className="w-5 h-5 text-[#00205B]" />
                            ) : (
                              <Square className="w-5 h-5" />
                            )}
                          </button>
                          <div>
                            <h3
                              onClick={() => setViewingMember(member)}
                              className="font-bold text-base text-[#00205B] active:underline cursor-pointer"
                            >
                              {member.full_name}
                            </h3>
                            <div className="flex flex-wrap items-center gap-1.5 mt-1 text-xs text-slate-500">
                              <span className="font-bold text-slate-700">{member.year_level}</span>
                              <span>&bull;</span>
                              <span className="truncate max-w-[200px]">{member.programme}</span>
                            </div>
                          </div>
                        </div>

                        <span
                          className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase shrink-0 ${
                            member.membership_status === 'Pentecost Member'
                              ? 'bg-red-50 text-red-700 border border-red-200'
                              : 'bg-yellow-50 text-yellow-600 border border-yellow-200'
                          }`}
                        >
                          {member.membership_status === 'Pentecost Member' ? 'Pentecost' : 'Associate'}
                        </span>
                      </div>

                      {/* Location & Dept */}
                      <div className="mt-3 pt-3 border-t border-slate-100 grid grid-cols-2 gap-2 text-xs">
                        <div>
                          <span className="text-[10px] text-slate-400 block font-semibold uppercase">Hostel &amp; Room</span>
                          <span className="font-medium text-slate-700 block">{member.hostel}</span>
                          {member.room_number && (
                            <span className="text-[11px] text-slate-500">Room: {member.room_number}</span>
                          )}
                        </div>
                        <div>
                          <span className="text-[10px] text-slate-400 block font-semibold uppercase">PENSA Department</span>
                          <span className="font-medium text-[#00205B]">{member.department}</span>
                        </div>
                      </div>

                      {/* Family Unit Badge */}
                      <div className="mt-2 text-xs">
                        <span className="text-[10px] text-slate-400 block font-semibold uppercase">Family Unit</span>
                        {member.family_unit_name ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-semibold bg-blue-50 text-[#00205B] border border-blue-200 mt-0.5">
                            <Building className="w-3 h-3 text-yellow-500" />
                            {member.family_unit_name}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-medium bg-yellow-50 text-yellow-700 border border-yellow-200 mt-0.5">
                            Unassigned
                          </span>
                        )}
                      </div>

                      {/* One-Tap Action Buttons (Mobile First Priority) */}
                      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <a
                            href={`tel:${member.phone}`}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-[#00205B] font-bold text-xs border border-blue-200 active:scale-95"
                          >
                            <Phone className="w-3.5 h-3.5 text-blue-600" />
                            <span>Call</span>
                          </a>

                          <a
                            href={getWhatsAppLink(member.phone, member.full_name)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-800 font-bold text-xs border border-red-200 active:scale-95"
                          >
                            <MessageSquare className="w-3.5 h-3.5 text-red-600" />
                            <span>WhatsApp</span>
                          </a>
                        </div>

                        <button
                          onClick={() => setViewingMember(member)}
                          className="px-3 py-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 bg-slate-100 rounded-xl"
                        >
                          Details &rarr;
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      )}

      {/* ===================== TAB 2: FAMILY UNITS GROUPING MANAGER ===================== */}
      {activeTab === 'family_units' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm">
            <div>
              <h2 className="text-lg font-bold text-[#00205B]">Family Units & Home Cell Groups</h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                Organize members into fellowship cells based on halls and off-campus residences
              </p>
            </div>
            <button
              onClick={openNewFamilyModal}
              className="px-4 py-2.5 rounded-xl bg-[#00205B] hover:bg-[#0038A8] text-white font-bold text-xs sm:text-sm shadow flex items-center gap-2 transition-all self-start sm:self-auto"
            >
              <Plus className="w-4 h-4 text-yellow-400" />
              <span>Create New Family Unit</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {familyUnits.map((unit) => (
              <div
                key={unit.id}
                className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#00205B] flex items-center justify-center font-bold">
                      <Building className="w-5 h-5 text-yellow-500" />
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => openEditFamilyModal(unit)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-[#00205B] hover:bg-slate-100"
                        title="Edit Unit"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteFamilyUnit(unit.id)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50"
                        title="Delete Unit"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <h3 className="font-extrabold text-lg text-[#00205B]">{unit.name}</h3>
                  <div className="mt-2 space-y-1.5 text-xs text-slate-600">
                    <p>
                      <strong>Leader:</strong> {unit.leader_name}
                    </p>
                    <p className="flex items-center gap-1.5">
                      <strong>Contact:</strong>
                      <a
                        href={`tel:${unit.leader_phone}`}
                        className="text-[#00205B] hover:underline font-mono"
                      >
                        {unit.leader_phone}
                      </a>
                    </p>
                    {unit.meeting_info && (
                      <p className="text-slate-500 italic bg-slate-50 p-2 rounded-lg mt-2">
                        &quot;{unit.meeting_info}&quot;
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-500">
                    {unit.member_count || 0} Member{(unit.member_count || 0) === 1 ? '' : 's'}
                  </span>
                  <button
                    onClick={() => {
                      setFamilyFilter(unit.id);
                      setActiveTab('directory');
                    }}
                    className="text-xs font-bold text-[#00205B] hover:text-yellow-500 hover:underline"
                  >
                    View Members &rarr;
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ===================== TAB 3: DEMOGRAPHICS & ANALYTICS ===================== */}
      {activeTab === 'analytics' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Year Level Breakdown */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
              <h3 className="text-base font-bold text-[#00205B] mb-4 flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-yellow-500" />
                Distribution by Year Level
              </h3>
              <div className="space-y-3">
                {YEAR_LEVELS.map((lvl) => {
                  const count = stats?.levelBreakdown?.[lvl] || 0;
                  const total = stats?.totalMembers || 1;
                  const percent = Math.round((count / total) * 100);
                  return (
                    <div key={lvl}>
                      <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                        <span>{lvl}</span>
                        <span>{count} ({percent}%)</span>
                      </div>
                      <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                        <div
                          className="bg-[#00205B] h-full rounded-full transition-all duration-500"
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Department Breakdown */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
              <h3 className="text-base font-bold text-[#00205B] mb-4 flex items-center gap-2">
                <Users className="w-5 h-5 text-yellow-500" />
                Distribution by Church Department
              </h3>
              <div className="space-y-3">
                {CHURCH_DEPARTMENTS.map((dept) => {
                  const count = stats?.departmentBreakdown?.[dept] || 0;
                  const total = stats?.totalMembers || 1;
                  const percent = Math.round((count / total) * 100);
                  return (
                    <div key={dept}>
                      <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                        <span>{dept}</span>
                        <span>{count} ({percent}%)</span>
                      </div>
                      <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                        <div
                          className="bg-yellow-500 h-full rounded-full transition-all duration-500"
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===================== TAB 4: EXECUTIVES & DATABASE ===================== */}
      {activeTab === 'security' && (
        <div className="space-y-6">
          {/* Database Connection Status */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-bold text-[#00205B] flex items-center gap-2">
                  <Database className="w-5 h-5 text-yellow-500" />
                  Database Connection Status
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  {dbHealth?.database === 'turso'
                    ? 'Connected to Turso Cloud SQLite. All registrations and executive changes are permanently persisted.'
                    : dbHealth?.persistent
                    ? 'Using local SQLite file (data/pensa.db). For live Vercel hosting, set TURSO_DATABASE_URL and TURSO_AUTH_TOKEN.'
                    : 'Running on ephemeral serverless storage! Set TURSO_DATABASE_URL and TURSO_AUTH_TOKEN in Vercel Environment Variables so church records persist across deployments.'}
                </p>
              </div>
              <span
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border self-start sm:self-auto shrink-0 ${
                  dbHealth?.database === 'turso'
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : dbHealth?.persistent
                    ? 'bg-blue-50 text-[#00205B] border-blue-200'
                    : 'bg-red-50 text-red-700 border-red-200'
                }`}
              >
                {dbHealth?.database === 'turso'
                  ? 'Persistent: Turso Cloud'
                  : dbHealth?.persistent
                  ? 'Local SQLite (data/pensa.db)'
                  : 'Action Needed: Connect Turso'}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Change Password */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
              <h3 className="text-base font-bold text-[#00205B] mb-1 flex items-center gap-2">
                <KeyRound className="w-5 h-5 text-yellow-500" />
                Change My Password
              </h3>
              <p className="text-xs text-slate-500 mb-4">
                Update your executive account password at any time.
              </p>

              <form onSubmit={handleChangePassword} className="space-y-3">
                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Current Password</label>
                  <input
                    type="password"
                    required
                    value={pwForm.currentPassword}
                    onChange={(e) => setPwForm({ ...pwForm, currentPassword: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 text-xs outline-none focus:border-[#00205B]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">New Password (min 8 chars)</label>
                  <input
                    type="password"
                    required
                    minLength={8}
                    value={pwForm.newPassword}
                    onChange={(e) => setPwForm({ ...pwForm, newPassword: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 text-xs outline-none focus:border-[#00205B]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Confirm New Password</label>
                  <input
                    type="password"
                    required
                    minLength={8}
                    value={pwForm.confirmPassword}
                    onChange={(e) => setPwForm({ ...pwForm, confirmPassword: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 text-xs outline-none focus:border-[#00205B]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={changingPw}
                  className="px-5 py-2.5 rounded-xl bg-[#00205B] hover:bg-[#0038A8] text-white font-bold text-xs shadow flex items-center gap-2 disabled:opacity-50"
                >
                  {changingPw && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>Update Password</span>
                </button>
              </form>
            </div>

            {/* Add New Executive */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
              <h3 className="text-base font-bold text-[#00205B] mb-1 flex items-center gap-2">
                <UserPlus className="w-5 h-5 text-yellow-500" />
                Add Executive Account
              </h3>
              <p className="text-xs text-slate-500 mb-4">
                Create individual logins for the President, Secretary, Organizing Secretary, or Cell Coordinators.
              </p>

              <form onSubmit={handleCreateExecutive} className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Samuel Mensah"
                      value={execForm.name}
                      onChange={(e) => setExecForm({ ...execForm, name: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-slate-300 text-xs outline-none focus:border-[#00205B]"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Role / Office</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. General Secretary"
                      value={execForm.role}
                      onChange={(e) => setExecForm({ ...execForm, role: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-slate-300 text-xs outline-none focus:border-[#00205B]"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="secretary@pensa-umat.org"
                    value={execForm.email}
                    onChange={(e) => setExecForm({ ...execForm, email: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 text-xs outline-none focus:border-[#00205B]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Temporary Password (min 8 chars)</label>
                  <input
                    type="password"
                    required
                    minLength={8}
                    placeholder="••••••••"
                    value={execForm.password}
                    onChange={(e) => setExecForm({ ...execForm, password: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 text-xs outline-none focus:border-[#00205B]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={addingExec}
                  className="px-5 py-2.5 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-[#00205B] font-bold text-xs shadow flex items-center gap-2 disabled:opacity-50"
                >
                  {addingExec && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>Create Executive Account</span>
                </button>
              </form>
            </div>
          </div>

          {/* Executive Accounts List */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h3 className="text-base font-bold text-[#00205B] mb-4 flex items-center gap-2">
              <Lock className="w-4 h-4 text-yellow-500" />
              Authorized Executives ({executives.length})
            </h3>
            <div className="divide-y divide-slate-100">
              {executives.map((exec) => (
                <div key={exec.id} className="py-3 flex items-center justify-between gap-4 text-xs">
                  <div>
                    <div className="font-bold text-[#00205B] flex items-center gap-2">
                      <span>{exec.name}</span>
                      <span className="px-2 py-0.5 rounded bg-blue-50 text-[#0038A8] text-[10px] font-bold">
                        {exec.role}
                      </span>
                      {exec.id === currentExecId && (
                        <span className="px-2 py-0.5 rounded bg-yellow-100 text-yellow-800 text-[10px] font-bold">
                          You
                        </span>
                      )}
                    </div>
                    <div className="text-slate-500 mt-0.5">{exec.email}</div>
                  </div>
                  {exec.id !== currentExecId && (
                    <button
                      onClick={() => handleDeleteExecutive(exec.id, exec.name)}
                      className="p-2 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
                      title="Remove executive"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ===================== MODAL: ADD MEMBER MANUALLY ===================== */}
      {showAddMemberModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-200">
              <div>
                <h3 className="font-extrabold text-lg text-[#00205B]">Add Member to Directory</h3>
                <p className="text-xs text-slate-500">Record a walk-in or offline census registration</p>
              </div>
              <button
                onClick={() => setShowAddMemberModal(false)}
                className="text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddMember} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Kwame Boateng"
                    value={addMemberForm.full_name}
                    onChange={(e) => setAddMemberForm({ ...addMemberForm, full_name: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 text-xs outline-none focus:border-[#00205B]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Contact (Phone) *</label>
                  <input
                    type="tel"
                    required
                    placeholder="0244123456"
                    value={addMemberForm.phone}
                    onChange={(e) => setAddMemberForm({ ...addMemberForm, phone: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 text-xs outline-none focus:border-[#00205B]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Date of Birth (DD/MM) *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 14/08"
                    value={addMemberForm.dob}
                    onChange={(e) => setAddMemberForm({ ...addMemberForm, dob: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 text-xs outline-none focus:border-[#00205B]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Hall / Hostel Name *</label>
                  <input
                    type="text"
                    required
                    list="add-member-hostels"
                    placeholder="Select or describe residence location"
                    value={addMemberForm.hostel}
                    onChange={(e) => setAddMemberForm({ ...addMemberForm, hostel: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 text-xs outline-none focus:border-[#00205B]"
                  />
                  <datalist id="add-member-hostels">
                    {SUGGESTED_HOSTELS.map((h) => (
                      <option key={h} value={h} />
                    ))}
                  </datalist>
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Room Number / Label *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Room 204 or N/A"
                    value={addMemberForm.room_number}
                    onChange={(e) => setAddMemberForm({ ...addMemberForm, room_number: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 text-xs outline-none focus:border-[#00205B]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Programme *</label>
                  <select
                    required
                    value={addMemberForm.programme}
                    onChange={(e) => setAddMemberForm({ ...addMemberForm, programme: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 text-xs bg-white outline-none focus:border-[#00205B]"
                  >
                    <option value="">-- Select UMaT Programme --</option>
                    {PROGRAMME_GROUPS.map((g) => (
                      <optgroup key={g.label} label={g.label}>
                        {g.options.map((p) => (
                          <option key={p} value={p}>{p}</option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Level / Year *</label>
                  <select
                    value={addMemberForm.year_level}
                    onChange={(e) => setAddMemberForm({ ...addMemberForm, year_level: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 text-xs bg-white outline-none focus:border-[#00205B]"
                  >
                    {YEAR_LEVELS.map((lvl) => (
                      <option key={lvl} value={lvl}>{lvl}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">CoP Minister&apos;s Child? *</label>
                  <select
                    value={addMemberForm.is_cop_minister_child}
                    onChange={(e) => setAddMemberForm({ ...addMemberForm, is_cop_minister_child: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 text-xs bg-white outline-none focus:border-[#00205B]"
                  >
                    <option value="No">No</option>
                    <option value="Yes">Yes</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Membership Status *</label>
                  <select
                    value={addMemberForm.membership_status}
                    onChange={(e) => setAddMemberForm({ ...addMemberForm, membership_status: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 text-xs bg-white outline-none focus:border-[#00205B]"
                  >
                    {MEMBERSHIP_STATUSES.map((st) => (
                      <option key={st} value={st}>{st}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Officership Status *</label>
                  <select
                    value={addMemberForm.officership_status}
                    onChange={(e) => setAddMemberForm({ ...addMemberForm, officership_status: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 text-xs bg-white outline-none focus:border-[#00205B]"
                  >
                    {OFFICERSHIP_OPTIONS.filter((o) => o !== 'Other').map((role) => (
                      <option key={role} value={role}>{role}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">PENSA Department / Committee *</label>
                  <select
                    value={addMemberForm.department}
                    onChange={(e) => setAddMemberForm({ ...addMemberForm, department: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 text-xs bg-white outline-none focus:border-[#00205B]"
                  >
                    {CHURCH_DEPARTMENTS.map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Family Unit (Optional)</label>
                  <select
                    value={addMemberForm.family_unit_id}
                    onChange={(e) => setAddMemberForm({ ...addMemberForm, family_unit_id: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 text-xs bg-white outline-none focus:border-[#00205B]"
                  >
                    <option value="">Unassigned</option>
                    {familyUnits.map((u) => (
                      <option key={u.id} value={u.id}>{u.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddMemberModal(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={addingMember}
                  className="px-5 py-2.5 rounded-xl bg-[#00205B] hover:bg-[#0038A8] text-white font-bold text-xs shadow flex items-center gap-1.5 disabled:opacity-50"
                >
                  {addingMember && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>Save Member</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ===================== MODAL: BULK ASSIGN TO FAMILY UNIT ===================== */}
      {showBulkModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-extrabold text-lg text-[#00205B]">Bulk Assign to Family Unit</h3>
              <button
                onClick={() => setShowBulkModal(false)}
                className="text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-600 mb-4">
              Assign <strong>{selectedMemberIds.length}</strong> selected member(s) to a Family Unit / Home Cell:
            </p>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Select Target Family Unit
                </label>
                <select
                  value={bulkTargetUnit}
                  onChange={(e) => setBulkTargetUnit(e.target.value)}
                  className="w-full p-3 rounded-xl border border-slate-300 text-sm outline-none focus:border-[#00205B]"
                >
                  <option value="">-- Choose Family Unit --</option>
                  <option value="UNASSIGN">&bull; Set to Unassigned</option>
                  {familyUnits.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.name} (Leader: {u.leader_name})
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowBulkModal(false)}
                  className="px-4 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={bulkLoading || !bulkTargetUnit}
                  onClick={handleBulkAssign}
                  className="px-5 py-2.5 rounded-xl bg-[#00205B] hover:bg-[#0038A8] text-white font-bold text-xs shadow disabled:opacity-50 flex items-center gap-2"
                >
                  {bulkLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                  <span>Apply Assignment</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===================== MODAL: CREATE / EDIT FAMILY UNIT ===================== */}
      {showFamilyModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-extrabold text-lg text-[#00205B]">
                {editingFamilyUnit ? 'Edit Family Unit' : 'Create New Family Unit'}
              </h3>
              <button
                onClick={() => setShowFamilyModal(false)}
                className="text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveFamilyUnit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Cell / Unit Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. KT Hall Family Unit or Aboso Cell"
                  value={familyForm.name}
                  onChange={(e) => setFamilyForm({ ...familyForm, name: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-slate-300 text-sm outline-none focus:border-[#00205B]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Cell Leader Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Eld. Emmanuel Ofori"
                  value={familyForm.leader_name}
                  onChange={(e) => setFamilyForm({ ...familyForm, leader_name: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-slate-300 text-sm outline-none focus:border-[#00205B]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Leader Phone Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. 024XXXXXXX"
                  value={familyForm.leader_phone}
                  onChange={(e) => setFamilyForm({ ...familyForm, leader_phone: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-slate-300 text-sm outline-none focus:border-[#00205B]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Meeting Time / Location
                </label>
                <input
                  type="text"
                  placeholder="e.g. Sundays 4:30 PM @ KT Hall Lounge"
                  value={familyForm.meeting_info}
                  onChange={(e) => setFamilyForm({ ...familyForm, meeting_info: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-slate-300 text-sm outline-none focus:border-[#00205B]"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowFamilyModal(false)}
                  className="px-4 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingFamily}
                  className="px-5 py-2.5 rounded-xl bg-[#00205B] hover:bg-[#0038A8] text-white font-bold text-xs shadow flex items-center gap-2"
                >
                  {savingFamily ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                  <span>Save Family Unit</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ===================== DRAWER / MODAL: MEMBER DETAIL & EDIT ===================== */}
      {viewingMember && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 animate-in fade-in">
          <div className="bg-white rounded-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl border border-slate-200">
            {/* Drawer Header */}
            <div className="flex items-start justify-between pb-4 border-b border-slate-200">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-yellow-500 bg-yellow-50 px-2 py-0.5 rounded-md border border-yellow-200">
                  {viewingMember.membership_status}
                </span>
                <h2 className="text-xl font-black text-[#00205B] mt-1.5">{viewingMember.full_name}</h2>
                <p className="text-xs text-slate-500">{viewingMember.year_level} &bull; {viewingMember.programme}</p>
              </div>
              <button
                onClick={() => {
                  setViewingMember(null);
                  setIsEditingMember(false);
                }}
                className="text-slate-400 hover:text-slate-700 p-1"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Quick Outreach Action Bar */}
            <div className="my-4 p-3 bg-slate-50 rounded-xl flex items-center justify-between gap-2 border border-slate-200/80">
              <div className="flex items-center gap-2">
                <a
                  href={`tel:${viewingMember.phone}`}
                  className="px-3.5 py-1.5 rounded-lg bg-blue-50 text-[#00205B] hover:bg-blue-100 text-xs font-bold border border-blue-200 flex items-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5 text-blue-600" />
                  <span>Call {viewingMember.phone}</span>
                </a>
                <a
                  href={getWhatsAppLink(viewingMember.phone, viewingMember.full_name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-1.5 rounded-lg bg-red-50 text-red-800 hover:bg-red-100 text-xs font-bold border border-red-200 flex items-center gap-1.5"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-red-600" />
                  <span>WhatsApp</span>
                </a>
              </div>

              {!isEditingMember ? (
                <button
                  onClick={() => startEditMember(viewingMember)}
                  className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-100 flex items-center gap-1"
                >
                  <Edit className="w-3.5 h-3.5" />
                  <span>Edit Profile</span>
                </button>
              ) : (
                <button
                  onClick={() => setIsEditingMember(false)}
                  className="text-xs font-semibold text-slate-500 hover:underline"
                >
                  Cancel Edit
                </button>
              )}
            </div>

            {/* VIEW MODE vs EDIT MODE */}
            {!isEditingMember ? (
              <div className="space-y-4 text-xs sm:text-sm">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-3 bg-slate-50/60 rounded-xl border border-slate-100">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Hall / Hostel</span>
                    <span className="font-semibold text-slate-800">{viewingMember.hostel}</span>
                  </div>

                  <div className="p-3 bg-slate-50/60 rounded-xl border border-slate-100">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Room Number / Label</span>
                    <span className="font-semibold text-slate-800">{viewingMember.room_number || '—'}</span>
                  </div>

                  <div className="p-3 bg-slate-50/60 rounded-xl border border-slate-100">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Date of Birth (DD/MM)</span>
                    <span className="font-semibold text-slate-800">{viewingMember.dob}</span>
                  </div>

                  <div className="p-3 bg-slate-50/60 rounded-xl border border-slate-100">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">CoP Minister&apos;s Child</span>
                    <span className="font-semibold text-slate-800">{viewingMember.is_cop_minister_child || 'No'}</span>
                  </div>

                  <div className="p-3 bg-slate-50/60 rounded-xl border border-slate-100">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Officership Status</span>
                    <span className="font-semibold text-[#00205B]">{viewingMember.officership_status || 'None'}</span>
                  </div>

                  <div className="p-3 bg-slate-50/60 rounded-xl border border-slate-100">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">PENSA Department / Wing</span>
                    <span className="font-semibold text-[#00205B]">{viewingMember.department}</span>
                  </div>

                  <div className="p-3 bg-slate-50/60 rounded-xl border border-slate-100 sm:col-span-2">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Assigned Family Unit</span>
                    <span className="font-semibold text-[#00205B]">
                      {viewingMember.family_unit_name || 'Unassigned'}
                    </span>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
                  <button
                    onClick={() => handleDeleteMember(viewingMember.id)}
                    className="text-xs font-semibold text-red-600 hover:text-red-700 flex items-center gap-1"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>Delete Member</span>
                  </button>

                  <button
                    onClick={() => setViewingMember(null)}
                    className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold"
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : (
              /* EDIT FORM */
              <div className="space-y-3 text-xs sm:text-sm">
                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Full Name</label>
                  <input
                    type="text"
                    value={editForm.full_name || ''}
                    onChange={(e) => setEditForm({ ...editForm, full_name: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 text-xs outline-none focus:border-[#00205B]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Contact</label>
                    <input
                      type="text"
                      value={editForm.phone || ''}
                      onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-slate-300 text-xs outline-none focus:border-[#00205B]"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">DOB (DD/MM)</label>
                    <input
                      type="text"
                      value={editForm.dob || ''}
                      onChange={(e) => setEditForm({ ...editForm, dob: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-slate-300 text-xs outline-none focus:border-[#00205B]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Hostel / Hall</label>
                    <input
                      type="text"
                      value={editForm.hostel || ''}
                      onChange={(e) => setEditForm({ ...editForm, hostel: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-slate-300 text-xs outline-none focus:border-[#00205B]"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Room Number / Label</label>
                    <input
                      type="text"
                      value={editForm.room_number || ''}
                      onChange={(e) => setEditForm({ ...editForm, room_number: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-slate-300 text-xs outline-none focus:border-[#00205B]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Programme</label>
                    <input
                      type="text"
                      list="edit-member-programmes"
                      value={editForm.programme || ''}
                      onChange={(e) => setEditForm({ ...editForm, programme: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-slate-300 text-xs outline-none focus:border-[#00205B]"
                    />
                    <datalist id="edit-member-programmes">
                      {SUGGESTED_PROGRAMMES.map((p) => (
                        <option key={p} value={p} />
                      ))}
                    </datalist>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Level / Year</label>
                    <select
                      value={editForm.year_level || ''}
                      onChange={(e) => setEditForm({ ...editForm, year_level: e.target.value as any })}
                      className="w-full p-2.5 rounded-xl border border-slate-300 text-xs outline-none focus:border-[#00205B]"
                    >
                      {YEAR_LEVELS.map((lvl) => (
                        <option key={lvl} value={lvl}>{lvl}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Status</label>
                    <select
                      value={editForm.membership_status || ''}
                      onChange={(e) => setEditForm({ ...editForm, membership_status: e.target.value as any })}
                      className="w-full p-2.5 rounded-xl border border-slate-300 text-xs outline-none focus:border-[#00205B]"
                    >
                      {MEMBERSHIP_STATUSES.map((st) => (
                        <option key={st} value={st}>{st}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">CoP Minister&apos;s Child</label>
                    <select
                      value={editForm.is_cop_minister_child || 'No'}
                      onChange={(e) => setEditForm({ ...editForm, is_cop_minister_child: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-slate-300 text-xs outline-none focus:border-[#00205B]"
                    >
                      <option value="No">No</option>
                      <option value="Yes">Yes</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Officership Status</label>
                    <input
                      type="text"
                      value={editForm.officership_status || 'None'}
                      onChange={(e) => setEditForm({ ...editForm, officership_status: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-slate-300 text-xs outline-none focus:border-[#00205B]"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">PENSA Department</label>
                    <select
                      value={editForm.department || ''}
                      onChange={(e) => setEditForm({ ...editForm, department: e.target.value as any })}
                      className="w-full p-2.5 rounded-xl border border-slate-300 text-xs outline-none focus:border-[#00205B]"
                    >
                      {CHURCH_DEPARTMENTS.map((dept) => (
                        <option key={dept} value={dept}>{dept}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Assign Family Unit</label>
                  <select
                    value={editForm.family_unit_id || ''}
                    onChange={(e) => setEditForm({ ...editForm, family_unit_id: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 text-xs outline-none focus:border-[#00205B]"
                  >
                    <option value="">Unassigned</option>
                    {familyUnits.map((u) => (
                      <option key={u.id} value={u.id}>{u.name}</option>
                    ))}
                  </select>
                </div>

                <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setIsEditingMember(false)}
                    className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    disabled={savingMember}
                    onClick={handleSaveMember}
                    className="px-5 py-2 rounded-xl bg-[#00205B] hover:bg-[#0038A8] text-white font-bold text-xs shadow flex items-center gap-1.5"
                  >
                    {savingMember && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                    <span>Save Changes</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
