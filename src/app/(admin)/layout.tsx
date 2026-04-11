'use client';

import React, { useState } from 'react';
import { usePathname } from 'next/navigation';
import { useRequireAuth } from '@/lib/auth';
import { useTheme } from '@/lib/theme';

const NAV_GROUPS = [
  {
    label: 'PLATFORM',
    items: [
      { label: 'Home', href: '/admin', icon: <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2 6.5L8 2l6 4.5V14a1 1 0 01-1 1H3a1 1 0 01-1-1V6.5z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/><path d="M6 15V9h4v6" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/></svg> },
      { label: 'Competitions', href: '/admin/competitions', icon: <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 2h8v3a4 4 0 01-8 0V2z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/><path d="M8 9v3M5 14h6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg> },
      { label: 'Submissions', href: '/admin/submissions', icon: <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M9 1H4a1 1 0 00-1 1v12a1 1 0 001 1h8a1 1 0 001-1V5L9 1z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/><path d="M9 1v4h4M6 8h4M6 11h2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg> },
      { label: 'Commissions', href: '/admin/commissions', icon: <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2 4h12a1 1 0 011 1v7a1 1 0 01-1 1H2a1 1 0 01-1-1V5a1 1 0 011-1z" stroke="currentColor" strokeWidth="1.3"/><path d="M1 7h14M4 10h3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg> },
    ],
  },
  {
    label: 'MANAGEMENT',
    items: [
      { label: 'Users', href: '/admin/users', icon: <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="6" cy="5" r="2.5" stroke="currentColor" strokeWidth="1.3"/><path d="M1 14a5 5 0 0110 0" stroke="currentColor" strokeWidth="1.3"/><circle cx="12" cy="5" r="2" stroke="currentColor" strokeWidth="1.3"/><path d="M11 14a4 4 0 014-4" stroke="currentColor" strokeWidth="1.3"/></svg> },
      { label: 'Analytics', href: '/admin/analytics', icon: <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2 14V8M6 14V4M10 14V7M14 14V2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg> },
      { label: 'Scraper', href: '/admin/scraper', icon: <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.3"/><path d="M8 5v3l2 2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg> },
    ],
  },
  {
    label: 'WORKSPACE',
    items: [
      { label: 'Portfolio', href: '/admin/portfolio', icon: <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="1" y="1" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.3"/><rect x="9" y="1" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.3"/><rect x="1" y="9" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.3"/><rect x="9" y="9" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.3"/></svg> },
      { label: 'Profile', href: '/admin/profile', icon: <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="5" r="3" stroke="currentColor" strokeWidth="1.3"/><path d="M2 14a6 6 0 0112 0" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg> },
    ],
  },
  {
    label: 'COMMUNICATION',
    items: [
      { label: 'Messages', href: '/admin/messages', icon: <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2 3h12a1 1 0 011 1v7a1 1 0 01-1 1H4l-3 3V4a1 1 0 011-1z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/></svg> },
    ],
  },
  {
    label: 'ACCOUNT',
    items: [
      { label: 'Settings', href: '/admin/settings', icon: <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="2" stroke="currentColor" strokeWidth="1.3"/><path d="M13.4 10a1.1 1.1 0 00.2 1.2l.04.04a1.33 1.33 0 11-1.89 1.89l-.04-.04a1.1 1.1 0 00-1.2-.2 1.1 1.1 0 00-.67 1.01v.11a1.33 1.33 0 11-2.67 0v-.06a1.1 1.1 0 00-.72-1.01 1.1 1.1 0 00-1.2.2l-.04.04a1.33 1.33 0 11-1.89-1.89l.04-.04a1.1 1.1 0 00.2-1.2 1.1 1.1 0 00-1.01-.67h-.11a1.33 1.33 0 110-2.67h.06a1.1 1.1 0 001.01-.72 1.1 1.1 0 00-.2-1.2l-.04-.04A1.33 1.33 0 114.96 2.6l.04.04a1.1 1.1 0 001.2.2h.05a1.1 1.1 0 00.67-1.01V1.72a1.33 1.33 0 012.67 0v.06a1.1 1.1 0 00.67 1.01 1.1 1.1 0 001.2-.2l.04-.04a1.33 1.33 0 011.89 1.89l-.04.04a1.1 1.1 0 00-.2 1.2v.05a1.1 1.1 0 001.01.67h.11a1.33 1.33 0 010 2.67h-.06a1.1 1.1 0 00-1.01.67z" stroke="currentColor" strokeWidth="1"/></svg> },
    ],
  },
];

function getAdminBreadcrumb(pathname: string): { parent: string; current: string } {
  const map: Record<string, string> = {
    '/admin': '',
    '/admin/competitions': 'Competitions',
    '/admin/submissions': 'Submissions',
    '/admin/commissions': 'Commissions',
    '/admin/portfolio': 'Portfolio',
    '/admin/profile': 'Profile',
    '/admin/messages': 'Messages',
    '/admin/settings': 'Settings',
    '/admin/analytics': 'Analytics',
    '/admin/users': 'Users',
    '/admin/scraper': 'Competition Aggregation',
  };
  const current = map[pathname];
  if (current === undefined) {
    // Dynamic route
    if (pathname.includes('/submit')) return { parent: 'Competitions', current: 'Submit Entry' };
    return { parent: 'Admin', current: pathname.split('/').pop() || '' };
  }
  return { parent: current ? 'Admin' : '', current: current || 'Overview' };
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, loading, isAuthenticated, signOut } = useRequireAuth();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const breadcrumb = getAdminBreadcrumb(pathname);
  const { theme, toggleTheme } = useTheme();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0a0a0a]">
        <div className="flex flex-col items-center gap-3">
          <div className="h-7 w-7 border-2 border-white/10 border-t-[#EBFA13] rounded-full animate-spin" />
          <span className="font-mono text-[10px] text-white/20 uppercase tracking-[0.15em]">Loading</span>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) return null;

  const isActive = (href: string) => href === '/admin' ? pathname === '/admin' : pathname.startsWith(href);

  const sidebar = (
    <aside className="flex h-full w-[260px] flex-col bg-[#09090b] border-r border-white/[0.04]" style={{ boxShadow: '1px 0 20px rgba(0,0,0,0.3)' }}>
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-5 pt-6 pb-2">
        <svg width="16" height="18" viewBox="0 0 20 22" fill="none">
          <path d="M10 1L1 4.6V11.2C1 16.28 5.08 21.02 10 22C14.92 21.02 19 16.28 19 11.2V4.6L10 1Z" stroke="white" strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M6.5 11l2.8 2.8L14 8" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="text-white text-[11px] font-semibold uppercase tracking-[0.2em]">ARCHION</span>
      </div>
      <div className="px-5 pb-4">
        <span className="inline-flex items-center rounded-md px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.1em]" style={{ backgroundColor: 'rgba(239,68,68,0.1)', color: '#ef4444' }}>
          Admin
        </span>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-2">
        {NAV_GROUPS.map((group, gi) => (
          <div key={group.label} className={gi > 0 ? 'mt-5' : ''}>
            <p className="font-mono text-[9px] tracking-[0.2em] text-white/20 uppercase px-3 mb-1.5">{group.label}</p>
            <div className="flex flex-col gap-0.5">
              {group.items.map(item => {
                const active = isActive(item.href);
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 rounded-lg px-3 py-2 text-[13px] transition-all duration-150 ${
                      active
                        ? 'bg-white/[0.06] text-white font-medium border-l-2 border-[#EBFA13] pl-[10px]'
                        : 'text-white/40 hover:text-white/60 hover:bg-white/[0.03]'
                    }`}
                  >
                    <span className={active ? 'text-white/80' : 'text-white/30'}>{item.icon}</span>
                    {item.label}
                  </a>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* User */}
      <div className="border-t border-white/[0.04] px-4 py-4">
        <div className="flex items-center gap-3">
          {user?.avatarUrl ? (
            <img src={user.avatarUrl} alt="" className="h-8 w-8 rounded-full object-cover" />
          ) : (
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-red-400 to-rose-500 text-[11px] font-bold text-white">
              {user?.name?.charAt(0) || '?'}
            </span>
          )}
          <div className="flex-1 min-w-0">
            <p className="text-[12px] text-white/70 font-medium truncate">{user?.name}</p>
            <p className="text-[10px] text-white/25 truncate">{user?.email}</p>
          </div>
        </div>
        <button
          onClick={() => { signOut(); window.location.href = '/'; }}
          className="mt-3 w-full text-left text-[11px] text-white/25 hover:text-white/50 transition-colors"
        >
          Sign out
        </button>
      </div>
    </aside>
  );

  return (
    <div className="flex h-screen bg-[#0a0a0a] text-white overflow-hidden">
      {/* Desktop sidebar */}
      <div className="hidden lg:flex h-full">{sidebar}</div>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <div className="relative h-full w-[260px]">{sidebar}</div>
        </div>
      )}

      {/* Main */}
      <div className="flex flex-1 flex-col min-w-0">
        {/* Top bar */}
        <header className="flex h-14 items-center justify-between border-b border-white/[0.04] px-6 shrink-0" style={{ boxShadow: '0 1px 12px rgba(0,0,0,0.15)' }}>
          <div className="flex items-center gap-3">
            <button className="lg:hidden text-white/40 hover:text-white/70" onClick={() => setMobileOpen(true)}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
            </button>
            <div className="text-[13px]">
              {breadcrumb.parent && <span className="text-white/25">{breadcrumb.parent} / </span>}
              <span className="text-white/80 font-medium">{breadcrumb.current}</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden sm:flex items-center rounded-md border border-white/[0.08] px-2 py-1 text-[10px] text-white/20 font-mono">
              <span className="mr-1">&#8984;</span>K
            </span>
            <button onClick={toggleTheme} className="relative text-white/30 hover:text-white/60 transition-colors" aria-label="Toggle theme" title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}>
              {theme === 'dark' ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
              )}
            </button>
            <button className="relative text-white/30 hover:text-white/60 transition-colors">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M12 5.5a4 4 0 10-8 0c0 4.5-2 5.5-2 5.5h12s-2-1-2-5.5zM9.15 13a1.5 1.5 0 01-2.3 0" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>
              <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-[#EBFA13]" style={{ boxShadow: '0 0 6px rgba(235,250,19,0.5)' }} />
            </button>
            {user?.avatarUrl ? (
              <img src={user.avatarUrl} alt="" className="h-7 w-7 rounded-full object-cover" />
            ) : (
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/[0.08] text-[10px] text-white/50 font-semibold">
                {user?.name?.charAt(0)}
              </span>
            )}
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-[1200px] px-6 lg:px-8 py-6 page-enter">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
