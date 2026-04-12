'use client';

import { useAuth } from '@/lib/auth';
import { useState, useEffect } from 'react';
import { format, formatDistanceToNow } from 'date-fns';

/* ═══════════════════════════════════════════════════
   TYPES
   ═══════════════════════════════════════════════════ */

interface User {
  id: string;
  name: string | null;
  email: string;
  avatarUrl: string | null;
  role: string;
  status: string;
  subscriptionTier: string;
  onboardingDone: boolean;
  createdAt: string;
  lastLoginAt: string | null;
}

/* ═══════════════════════════════════════════════════
   INLINE SVG ICONS
   ═══════════════════════════════════════════════════ */

function SearchIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white/45">
      <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
    </svg>
  );
}

function ChevronDownIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function DotsIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="7" cy="3.5" r="1" fill="currentColor"/>
      <circle cx="7" cy="7" r="1" fill="currentColor"/>
      <circle cx="7" cy="10.5" r="1" fill="currentColor"/>
    </svg>
  );
}

/* ═══════════════════════════════════════════════════
   HELPERS
   ═══════════════════════════════════════════════════ */

function roleBadgeClass(role: string) {
  switch (role) {
    case 'architect': return 'bg-cyan-500/15 text-cyan-400 border-cyan-500/30';
    case 'client': return 'bg-purple-500/15 text-purple-400 border-purple-500/30';
    case 'developer': return 'bg-amber-500/15 text-amber-400 border-amber-500/30';
    case 'admin': return 'bg-red-500/15 text-red-400 border-red-500/30';
    default: return 'bg-white/10 text-white/60 border-white/20';
  }
}

function statusBadgeClass(status: string) {
  switch (status) {
    case 'active': return 'bg-green-500/15 text-green-400';
    case 'suspended': return 'bg-red-500/15 text-red-400';
    case 'pending': return 'bg-yellow-500/15 text-yellow-400';
    default: return 'bg-white/10 text-white/60';
  }
}

/* ═══════════════════════════════════════════════════
   SKELETON
   ═══════════════════════════════════════════════════ */

function Skeleton({ className = '' }: { className?: string }) {
  return <div className={`animate-pulse rounded bg-white/[0.06] ${className}`} />;
}

/* ═══════════════════════════════════════════════════
   MAIN PAGE
   ═══════════════════════════════════════════════════ */

export default function AdminUsersPage() {
  const { user: authUser } = useAuth();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filters
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  // Action dropdown
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  // Fetch users
  useEffect(() => {
    fetchUsers();
  }, [roleFilter, statusFilter]);

  function fetchUsers() {
    setLoading(true);
    const params = new URLSearchParams();
    if (roleFilter !== 'all') params.set('role', roleFilter);
    if (statusFilter !== 'all') params.set('status', statusFilter);
    if (search.trim()) params.set('search', search.trim());

    fetch(`/api/admin/users?${params.toString()}`)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load users');
        return res.json();
      })
      .then((data) => {
        setUsers(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }

  // Handle search submit
  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    fetchUsers();
  }

  // Action handlers
  async function handleAction(userId: string, action: string) {
    setOpenDropdown(null);
    try {
      let body: Record<string, string> = { id: userId };

      if (action === 'suspend') {
        body.status = 'suspended';
      } else if (action === 'activate') {
        body.status = 'active';
      } else if (action === 'make_architect') {
        body.role = 'architect';
      } else if (action === 'make_client') {
        body.role = 'client';
      } else if (action === 'make_developer') {
        body.role = 'developer';
      } else if (action === 'make_admin') {
        body.role = 'admin';
      }

      const res = await fetch('/api/admin/users', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      if (!res.ok) throw new Error('Failed to update user');

      // Refresh list
      fetchUsers();
    } catch (err) {
      console.error('Action failed:', err);
    }
  }

  /* Error state */
  if (error) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center space-y-3">
          <p className="text-white/60 text-sm">{error}</p>
          <button
            onClick={() => { setError(null); fetchUsers(); }}
            className="text-[#FFFFFF] text-sm hover:underline"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[1280px] mx-auto py-2 space-y-6">

      {/* ─── HEADER ─── */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[22px] font-light text-white tracking-[-0.02em]">
            User Management
          </h1>
          {!loading && (
            <p className="font-mono text-[11px] tracking-[0.08em] text-white/45 uppercase mt-1">
              {users.length} user{users.length !== 1 ? 's' : ''} total
            </p>
          )}
        </div>
      </div>

      {/* ─── FILTER BAR ─── */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
        {/* Search */}
        <form onSubmit={handleSearchSubmit} className="relative w-full sm:max-w-[300px]">
          <div className="absolute left-3 top-1/2 -translate-y-1/2">
            <SearchIcon />
          </div>
          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-[#141414] border border-white/[0.12] rounded-lg pl-9 pr-3 py-2 text-[13px] text-white placeholder:text-white/45 focus:outline-none focus:border-white/[0.2] transition-colors"
          />
        </form>

        {/* Role filter */}
        <div className="relative">
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="appearance-none bg-[#141414] border border-white/[0.12] rounded-lg pl-3 pr-8 py-2 text-[13px] text-white/80 focus:outline-none focus:border-white/[0.2] transition-colors cursor-pointer"
          >
            <option value="all">All Roles</option>
            <option value="architect">Architect</option>
            <option value="client">Client</option>
            <option value="developer">Developer</option>
            <option value="admin">Admin</option>
          </select>
          <div className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-white/50">
            <ChevronDownIcon />
          </div>
        </div>

        {/* Status filter */}
        <div className="relative">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="appearance-none bg-[#141414] border border-white/[0.12] rounded-lg pl-3 pr-8 py-2 text-[13px] text-white/80 focus:outline-none focus:border-white/[0.2] transition-colors cursor-pointer"
          >
            <option value="all">All Statuses</option>
            <option value="active">Active</option>
            <option value="suspended">Suspended</option>
            <option value="pending">Pending</option>
          </select>
          <div className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-white/50">
            <ChevronDownIcon />
          </div>
        </div>
      </div>

      {/* ─── USERS TABLE ─── */}
      <div className="bg-[#111111] border border-white/[0.10] rounded-xl overflow-hidden">

        {/* Table header */}
        <div className="grid grid-cols-[40px_1fr_1.3fr_80px_70px_70px_85px_75px_40px] gap-3 px-5 py-3 border-b border-white/[0.12]">
          <span className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/45" />
          <span className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/45">Name</span>
          <span className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/45">Email</span>
          <span className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/45">Role</span>
          <span className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/45">Status</span>
          <span className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/45">Tier</span>
          <span className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/45">Joined</span>
          <span className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/45">Last Active</span>
          <span />
        </div>

        {/* Loading */}
        {loading && (
          <div className="p-5 space-y-3">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="grid grid-cols-[40px_1fr_1.3fr_80px_70px_70px_85px_75px_40px] gap-3 items-center">
                <Skeleton className="h-8 w-8 rounded-full" />
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-4 w-36" />
                <Skeleton className="h-5 w-16 rounded-full" />
                <Skeleton className="h-5 w-14 rounded-full" />
                <Skeleton className="h-4 w-12" />
                <Skeleton className="h-4 w-16" />
                <Skeleton className="h-4 w-14" />
                <div />
              </div>
            ))}
          </div>
        )}

        {/* Rows */}
        {!loading && users.map((u) => {
          const initial = (u.name || u.email || 'U').charAt(0).toUpperCase();
          const isDropdownOpen = openDropdown === u.id;

          return (
            <div
              key={u.id}
              className="grid grid-cols-[40px_1fr_1.3fr_80px_70px_70px_85px_75px_40px] gap-3 px-5 py-3 border-b border-white/[0.12] last:border-b-0 hover:bg-white/[0.02] transition-colors items-center"
            >
              {/* Avatar */}
              <div className="flex items-center justify-center">
                {u.avatarUrl ? (
                  <img
                    src={u.avatarUrl}
                    alt=""
                    className="h-8 w-8 rounded-full object-cover"
                  />
                ) : (
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/[0.08] text-[11px] font-semibold text-white/80">
                    {initial}
                  </div>
                )}
              </div>

              {/* Name */}
              <span className="text-[13px] text-white/90 truncate">{u.name || 'Unnamed'}</span>

              {/* Email */}
              <span className="text-[12px] text-white/50 truncate">{u.email}</span>

              {/* Role badge */}
              <span>
                <span className={`inline-block rounded-full border px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.1em] ${roleBadgeClass(u.role)}`}>
                  {u.role}
                </span>
              </span>

              {/* Status badge */}
              <span>
                <span className={`inline-block rounded-full px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.1em] ${statusBadgeClass(u.status)}`}>
                  {u.status}
                </span>
              </span>

              {/* Tier */}
              <span className="font-mono text-[10px] text-white/50 capitalize truncate">
                {u.subscriptionTier}
              </span>

              {/* Joined */}
              <span className="font-mono text-[10px] text-white/40">
                {format(new Date(u.createdAt), 'MMM d, yy')}
              </span>

              {/* Last Active */}
              <span className="font-mono text-[10px] text-white/40 truncate">
                {u.lastLoginAt
                  ? formatDistanceToNow(new Date(u.lastLoginAt), { addSuffix: true }).replace('about ', '')
                  : 'Never'}
              </span>

              {/* Actions dropdown */}
              <div className="relative">
                <button
                  onClick={() => setOpenDropdown(isDropdownOpen ? null : u.id)}
                  className="rounded-md p-1 text-white/45 hover:text-white/80 hover:bg-white/[0.04] transition-colors"
                >
                  <DotsIcon />
                </button>

                {isDropdownOpen && (
                  <>
                    {/* Click-away overlay */}
                    <div
                      className="fixed inset-0 z-40"
                      onClick={() => setOpenDropdown(null)}
                    />

                    {/* Dropdown menu */}
                    <div className="absolute right-0 top-8 z-50 w-44 rounded-lg border border-white/[0.12] bg-[#1a1a1a] py-1 shadow-xl">
                      {u.status !== 'suspended' && (
                        <button
                          onClick={() => handleAction(u.id, 'suspend')}
                          className="w-full px-3 py-2 text-left text-[12px] text-red-400 hover:bg-white/[0.04] transition-colors"
                        >
                          Suspend
                        </button>
                      )}
                      {u.status !== 'active' && (
                        <button
                          onClick={() => handleAction(u.id, 'activate')}
                          className="w-full px-3 py-2 text-left text-[12px] text-green-400 hover:bg-white/[0.04] transition-colors"
                        >
                          Activate
                        </button>
                      )}

                      <div className="border-t border-white/[0.10] my-1" />

                      <div className="px-3 py-1.5">
                        <span className="font-mono text-[9px] tracking-[0.15em] uppercase text-white/40">
                          Change Role
                        </span>
                      </div>

                      {['architect', 'client', 'developer', 'admin'].filter(r => r !== u.role).map((role) => (
                        <button
                          key={role}
                          onClick={() => handleAction(u.id, `make_${role}`)}
                          className="w-full px-3 py-2 text-left text-[12px] text-white/80 hover:bg-white/[0.04] transition-colors capitalize"
                        >
                          {role}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>
          );
        })}

        {/* Empty state */}
        {!loading && users.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="h-14 w-14 rounded-full border border-white/[0.12] flex items-center justify-center mb-5">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-white/40">
                <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
              </svg>
            </div>
            <p className="text-white/70 text-[14px] font-medium mb-1">No users found</p>
            <p className="text-white/45 text-[12px] font-light">Try adjusting your filters or search query</p>
          </div>
        )}
      </div>
    </div>
  );
}
