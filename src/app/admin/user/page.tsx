'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Users, Search, RefreshCw, LogOut, Shield, ChevronUp, ChevronDown,
  Mail, Calendar, Clock, Filter, Download, Eye, X, CheckCircle, XCircle,
  Smartphone, Globe, UserCheck, Hash
} from 'lucide-react';
import { supabase } from '@/lib/supabase/supabase';
import { toast } from 'react-hot-toast';
import { format } from 'date-fns';

const formatDistanceToNow = (date: Date, opts?: { addSuffix?: boolean }): string => {
  const secs = Math.floor((Date.now() - date.getTime()) / 1000);
  let result: string;
  if (secs < 60) result = 'just now';
  else if (secs < 3600) result = `${Math.floor(secs / 60)} minutes`;
  else if (secs < 86400) result = `${Math.floor(secs / 3600)} hours`;
  else if (secs < 2592000) result = `${Math.floor(secs / 86400)} days`;
  else if (secs < 31536000) result = `${Math.floor(secs / 2592000)} months`;
  else result = `${Math.floor(secs / 31536000)} years`;
  return opts?.addSuffix && result !== 'just now' ? `${result} ago` : result;
};

// ─── Auth ────────────────────────────────────────────────────────────────────
const ADMIN_EMAIL = 'jaseel@medreminder.com';
const ADMIN_PASSWORD = 'Jaseel@25';

// ─── Types ───────────────────────────────────────────────────────────────────
interface AppUser {
  id: string;
  email: string;
  full_name?: string;
  phone?: string;
  created_at: string;
  last_sign_in_at?: string;
  reminder_count?: number;
  is_active?: boolean;
  avatar_url?: string;
}

type SortKey = 'full_name' | 'email' | 'created_at' | 'last_sign_in_at' | 'reminder_count';
type SortDir = 'asc' | 'desc';

// ─── Helpers ─────────────────────────────────────────────────────────────────
const avatar = (name?: string, email?: string) => {
  const src = name || email || '?';
  return src.charAt(0).toUpperCase();
};

const avatarColor = (id: string) => {
  const palette = [
    'from-violet-500 to-indigo-500',
    'from-cyan-500 to-blue-500',
    'from-emerald-500 to-teal-500',
    'from-rose-500 to-pink-500',
    'from-amber-500 to-orange-500',
    'from-fuchsia-500 to-purple-500',
  ];
  const idx = id.charCodeAt(0) % palette.length;
  return palette[idx];
};

// ─── Sub-components ──────────────────────────────────────────────────────────

function SortIcon({ col, active, dir }: { col: string; active: boolean; dir: SortDir }) {
  return active ? (
    dir === 'asc' ? <ChevronUp className="w-3.5 h-3.5 text-indigo-500" /> : <ChevronDown className="w-3.5 h-3.5 text-indigo-500" />
  ) : (
    <ChevronDown className="w-3.5 h-3.5 text-gray-300" />
  );
}

function StatPill({ icon: Icon, label, value, color }: {
  icon: React.ElementType; label: string; value: number | string; color: string;
}) {
  return (
    <div className={`flex items-center gap-3 px-5 py-3.5 rounded-2xl bg-white border border-gray-100 shadow-sm`}>
      <div className={`p-2 rounded-xl ${color}`}>
        <Icon className="w-4 h-4 text-white" />
      </div>
      <div>
        <div className="text-xl font-bold text-gray-900 leading-none">{value}</div>
        <div className="text-xs text-gray-500 mt-0.5">{label}</div>
      </div>
    </div>
  );
}

function UserDetailModal({ user, onClose }: { user: AppUser; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.92, opacity: 0, y: 16 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.92, opacity: 0, y: 16 }}
        transition={{ type: 'spring', damping: 22, stiffness: 300 }}
        className="bg-white rounded-3xl shadow-2xl border border-gray-100 w-full max-w-md overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        {/* Top banner */}
        <div className="h-24 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 relative">
          <button
            onClick={onClose}
            className="absolute top-3 right-3 p-1.5 bg-white/20 hover:bg-white/30 rounded-full text-white transition"
          >
            <X className="w-4 h-4" />
          </button>
          <div className={`absolute -bottom-8 left-6 w-16 h-16 rounded-2xl bg-gradient-to-br ${avatarColor(user.id)} flex items-center justify-center text-white text-2xl font-bold shadow-lg border-4 border-white`}>
            {avatar(user.full_name, user.email)}
          </div>
        </div>

        <div className="pt-12 px-6 pb-6">
          <h2 className="text-xl font-bold text-gray-900">{user.full_name || 'Unnamed User'}</h2>
          <p className="text-sm text-indigo-500 font-medium">{user.email}</p>

          <div className="mt-5 space-y-3">
            {[
              { icon: Hash, label: 'User ID', value: user.id.slice(0, 20) + '…' },
              { icon: Mail, label: 'Email', value: user.email },
              { icon: Calendar, label: 'Joined', value: format(new Date(user.created_at), 'PPP') },
              {
                icon: Clock, label: 'Last Active',
                value: user.last_sign_in_at
                  ? formatDistanceToNow(new Date(user.last_sign_in_at), { addSuffix: true })
                  : 'Never'
              },
              { icon: Smartphone, label: 'Phone', value: user.phone || '—' },
              { icon: CheckCircle, label: 'Reminders', value: user.reminder_count ?? 0 },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-center gap-3 text-sm">
                <Icon className="w-4 h-4 text-gray-400 shrink-0" />
                <span className="text-gray-500 w-24 shrink-0">{label}</span>
                <span className="text-gray-800 font-medium truncate">{String(value)}</span>
              </div>
            ))}
          </div>

          <button
            onClick={onClose}
            className="mt-6 w-full py-2.5 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl font-semibold text-sm hover:opacity-90 transition"
          >
            Close
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function AllUsersPage() {
  const [authed, setAuthed] = useState(false);
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loggingIn, setLoggingIn] = useState(false);

  const [users, setUsers] = useState<AppUser[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [sortKey, setSortKey] = useState<SortKey>('created_at');
  const [sortDir, setSortDir] = useState<SortDir>('desc');
  const [selectedUser, setSelectedUser] = useState<AppUser | null>(null);
  const [filterActive, setFilterActive] = useState<'all' | 'active' | 'inactive'>('all');
  const [page, setPage] = useState(1);
  const PER_PAGE = 12;

  // ── Fetch ─────────────────────────────────────────────────────────────────
  const fetchUsers = useCallback(async () => {
    setLoading(true);
    try {
      // Fetch all users
      const { data: rawUsers, error } = await supabase
        .from('custom_users')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      // Fetch reminder counts
      const { data: reminders } = await supabase
        .from('reminders')
        .select('user_id');

      const countMap: Record<string, number> = {};
      reminders?.forEach(r => {
        countMap[r.user_id] = (countMap[r.user_id] || 0) + 1;
      });

      const enriched: AppUser[] = (rawUsers || []).map(u => ({
        ...u,
        reminder_count: countMap[u.id] || 0,
      }));

      setUsers(enriched);
    } catch (err) {
      console.error(err);
      toast.error('Failed to load users');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { if (authed) fetchUsers(); }, [authed, fetchUsers]);

  // ── Derived data ───────────────────────────────────────────────────────────
  const sevenDaysAgo = new Date(Date.now() - 7 * 86400000);

  const filtered = users
    .filter(u => {
      const q = search.toLowerCase();
      const matches = u.email.toLowerCase().includes(q) ||
        (u.full_name || '').toLowerCase().includes(q) ||
        u.id.toLowerCase().includes(q);
      if (!matches) return false;
      if (filterActive === 'active') return u.last_sign_in_at && new Date(u.last_sign_in_at) > sevenDaysAgo;
      if (filterActive === 'inactive') return !u.last_sign_in_at || new Date(u.last_sign_in_at) <= sevenDaysAgo;
      return true;
    })
    .sort((a, b) => {
      const av = a[sortKey] ?? '';
      const bv = b[sortKey] ?? '';
      const cmp = String(av) < String(bv) ? -1 : String(av) > String(bv) ? 1 : 0;
      return sortDir === 'asc' ? cmp : -cmp;
    });

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const newThisWeek = users.filter(u => new Date(u.created_at) > sevenDaysAgo).length;
  const activeThisWeek = users.filter(u => u.last_sign_in_at && new Date(u.last_sign_in_at) > sevenDaysAgo).length;

  const handleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortKey(key); setSortDir('desc'); }
    setPage(1);
  };

  // ── CSV export ─────────────────────────────────────────────────────────────
  const exportCSV = () => {
    const rows = [
      ['ID', 'Email', 'Full Name', 'Phone', 'Joined', 'Last Active', 'Reminders'],
      ...filtered.map(u => [
        u.id, u.email, u.full_name || '', u.phone || '',
        format(new Date(u.created_at), 'yyyy-MM-dd'),
        u.last_sign_in_at ? format(new Date(u.last_sign_in_at), 'yyyy-MM-dd') : '',
        String(u.reminder_count || 0),
      ])
    ];
    const csv = rows.map(r => r.map(c => `"${c}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `medreminder-users-${format(new Date(), 'yyyy-MM-dd')}.csv`;
    a.click();
    toast.success('Exported!');
  };

  // ── Login screen ───────────────────────────────────────────────────────────
  if (!authed) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center p-4">
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
          className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
          <div className="text-center mb-8">
            <div className="inline-flex p-4 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl mb-4">
              <Shield className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-700 bg-clip-text text-transparent">
              Admin — All Users
            </h1>
            <p className="text-gray-500 text-sm mt-1">Sign in to view user data</p>
          </div>
          <form onSubmit={e => {
            e.preventDefault(); setLoggingIn(true);
            setTimeout(() => {
              if (email === ADMIN_EMAIL && pass === ADMIN_PASSWORD) {
                setAuthed(true); toast.success('Welcome!');
              } else {
                toast.error('Invalid credentials');
              }
              setLoggingIn(false);
            }, 900);
          }} className="space-y-4">
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} required
              placeholder="admin@medreminder.com"
              className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-indigo-500 focus:outline-none" />
            <div className="relative">
              <input type={showPass ? 'text' : 'password'} value={pass} onChange={e => setPass(e.target.value)} required
                placeholder="Password"
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-indigo-500 focus:outline-none pr-12" />
              <button type="button" onClick={() => setShowPass(s => !s)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                {showPass ? <Eye className="w-5 h-5" /> : <Eye className="w-5 h-5 opacity-40" />}
              </button>
            </div>
            <button type="submit" disabled={loggingIn}
              className="w-full py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition disabled:opacity-50">
              {loggingIn ? 'Signing in…' : 'Sign In'}
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  // ── Main dashboard ─────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-700 bg-clip-text text-transparent">
              All Users
            </h1>
            <p className="text-gray-500 text-sm mt-1">Everyone who has installed & logged into MediReminder</p>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => { fetchUsers(); toast.success('Refreshing…'); }} disabled={loading}
              className="flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-xl text-sm font-medium hover:bg-blue-200 transition disabled:opacity-50">
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
            <button onClick={exportCSV}
              className="flex items-center gap-2 px-4 py-2 bg-emerald-100 text-emerald-700 rounded-xl text-sm font-medium hover:bg-emerald-200 transition">
              <Download className="w-4 h-4" />
              Export CSV
            </button>
            <button onClick={() => { setAuthed(false); toast.success('Logged out'); }}
              className="flex items-center gap-2 px-4 py-2 bg-red-100 text-red-700 rounded-xl text-sm font-medium hover:bg-red-200 transition">
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>

        {/* Stats row */}
        <div className="flex flex-wrap gap-3 mb-8">
          <StatPill icon={Users} label="Total Users" value={users.length} color="bg-indigo-500" />
          <StatPill icon={UserCheck} label="Active (7d)" value={activeThisWeek} color="bg-emerald-500" />
          <StatPill icon={Calendar} label="New This Week" value={newThisWeek} color="bg-purple-500" />
          <StatPill icon={Filter} label="Filtered" value={filtered.length} color="bg-amber-500" />
        </div>

        {/* Controls */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 mb-4 flex flex-col md:flex-row gap-3 items-start md:items-center">
          <div className="relative flex-1 min-w-0">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              value={search}
              onChange={e => { setSearch(e.target.value); setPage(1); }}
              placeholder="Search by name, email, or user ID…"
              className="w-full pl-9 pr-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-indigo-400 focus:outline-none text-sm"
            />
          </div>
          <div className="flex gap-2">
            {(['all', 'active', 'inactive'] as const).map(f => (
              <button key={f} onClick={() => { setFilterActive(f); setPage(1); }}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
                  filterActive === f
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}>
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  {([
                    { key: 'full_name', label: 'User' },
                    { key: 'email', label: 'Email' },
                    { key: 'created_at', label: 'Joined' },
                    { key: 'last_sign_in_at', label: 'Last Active' },
                    { key: 'reminder_count', label: 'Reminders' },
                  ] as { key: SortKey; label: string }[]).map(({ key, label }) => (
                    <th key={key}
                      onClick={() => handleSort(key)}
                      className="px-5 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide cursor-pointer hover:text-indigo-600 select-none">
                      <div className="flex items-center gap-1">
                        {label}
                        <SortIcon col={key} active={sortKey === key} dir={sortDir} />
                      </div>
                    </th>
                  ))}
                  <th className="px-5 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Status</th>
                  <th className="px-5 py-3.5"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                <AnimatePresence mode="popLayout">
                  {loading ? (
                    Array.from({ length: 8 }).map((_, i) => (
                      <tr key={i} className="animate-pulse">
                        {Array.from({ length: 7 }).map((_, j) => (
                          <td key={j} className="px-5 py-4">
                            <div className="h-4 bg-gray-100 rounded w-3/4" />
                          </td>
                        ))}
                      </tr>
                    ))
                  ) : paginated.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="px-5 py-16 text-center text-gray-400">
                        <Users className="w-10 h-10 mx-auto mb-3 opacity-30" />
                        <p className="text-sm">No users found</p>
                      </td>
                    </tr>
                  ) : paginated.map(u => {
                    const isRecent = u.last_sign_in_at && new Date(u.last_sign_in_at) > sevenDaysAgo;
                    return (
                      <motion.tr key={u.id}
                        layout
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="hover:bg-indigo-50/40 transition-colors group">
                        {/* User */}
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-3">
                            <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${avatarColor(u.id)} flex items-center justify-center text-white text-sm font-bold shrink-0`}>
                              {avatar(u.full_name, u.email)}
                            </div>
                            <span className="font-medium text-gray-900 text-sm truncate max-w-[120px]">
                              {u.full_name || <span className="text-gray-400 italic">No name</span>}
                            </span>
                          </div>
                        </td>
                        {/* Email */}
                        <td className="px-5 py-3.5 text-sm text-gray-600 max-w-[180px] truncate">{u.email}</td>
                        {/* Joined */}
                        <td className="px-5 py-3.5 text-sm text-gray-500 whitespace-nowrap">
                          {format(new Date(u.created_at), 'MMM d, yyyy')}
                        </td>
                        {/* Last active */}
                        <td className="px-5 py-3.5 text-sm text-gray-500 whitespace-nowrap">
                          {u.last_sign_in_at
                            ? formatDistanceToNow(new Date(u.last_sign_in_at), { addSuffix: true })
                            : <span className="text-gray-300">Never</span>}
                        </td>
                        {/* Reminders */}
                        <td className="px-5 py-3.5">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                            (u.reminder_count || 0) > 0
                              ? 'bg-indigo-100 text-indigo-700'
                              : 'bg-gray-100 text-gray-400'
                          }`}>
                            {u.reminder_count || 0}
                          </span>
                        </td>
                        {/* Status */}
                        <td className="px-5 py-3.5">
                          {isRecent ? (
                            <span className="flex items-center gap-1.5 text-xs font-medium text-emerald-600">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block animate-pulse" />
                              Active
                            </span>
                          ) : (
                            <span className="flex items-center gap-1.5 text-xs font-medium text-gray-400">
                              <span className="w-1.5 h-1.5 rounded-full bg-gray-300 inline-block" />
                              Inactive
                            </span>
                          )}
                        </td>
                        {/* Actions */}
                        <td className="px-5 py-3.5">
                          <button
                            onClick={() => setSelectedUser(u)}
                            className="opacity-0 group-hover:opacity-100 transition p-1.5 rounded-lg bg-indigo-100 text-indigo-600 hover:bg-indigo-200">
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </motion.tr>
                    );
                  })}
                </AnimatePresence>
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {!loading && filtered.length > PER_PAGE && (
            <div className="px-5 py-4 border-t border-gray-100 flex items-center justify-between text-sm text-gray-500">
              <span>
                Showing {(page - 1) * PER_PAGE + 1}–{Math.min(page * PER_PAGE, filtered.length)} of {filtered.length}
              </span>
              <div className="flex gap-1.5">
                <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                  className="px-3 py-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition text-xs font-medium">
                  ← Prev
                </button>
                {Array.from({ length: Math.min(totalPages, 7) }, (_, i) => i + 1).map(p => (
                  <button key={p} onClick={() => setPage(p)}
                    className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition ${
                      page === p
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : 'border-gray-200 hover:bg-gray-50'
                    }`}>
                    {p}
                  </button>
                ))}
                <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
                  className="px-3 py-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition text-xs font-medium">
                  Next →
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-6 text-center text-xs text-gray-400 flex items-center justify-center gap-2">
          <Shield className="w-3.5 h-3.5" />
          Admin session · {ADMIN_EMAIL}
        </div>
      </div>

      {/* Detail modal */}
      <AnimatePresence>
        {selectedUser && (
          <UserDetailModal user={selectedUser} onClose={() => setSelectedUser(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}