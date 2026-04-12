'use client';

import React, { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { useRequireAuth } from '@/lib/auth';

const NAV_GROUPS = [
  {
    label: 'PLATFORM',
    items: [
      { label: 'Home', href: '/developer', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg> },
      { label: 'Submissions', href: '/developer/submissions', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="9" y1="13" x2="15" y2="13"/><line x1="9" y1="17" x2="13" y2="17"/></svg> },
      { label: 'Applications', href: '/developer/applications', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg> },
      { label: 'Projects', href: '/developer/projects', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg> },
    ],
  },
  {
    label: 'DISCOVERY',
    items: [
      { label: 'Architects', href: '/developer/architects', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg> },
      { label: 'Profile', href: '/developer/profile', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg> },
    ],
  },
  {
    label: 'COMMUNICATION',
    items: [
      { label: 'Messages', href: '/developer/messages', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg> },
    ],
  },
  {
    label: 'ACCOUNT',
    items: [
      { label: 'Settings', href: '/developer/settings', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg> },
    ],
  },
];

function getDeveloperBreadcrumb(pathname: string): { parent: string; current: string } {
  const map: Record<string, string> = {
    '/developer': '', '/developer/submissions': 'Submissions', '/developer/applications': 'Applications',
    '/developer/projects': 'Projects', '/developer/architects': 'Architects', '/developer/profile': 'Profile',
    '/developer/messages': 'Messages', '/developer/settings': 'Settings',
  };
  const current = map[pathname];
  if (current === undefined) {
    if (pathname.includes('/submit')) return { parent: 'Competitions', current: 'Submit Entry' };
    return { parent: 'Developer', current: pathname.split('/').pop() || '' };
  }
  return { parent: current ? 'Developer' : '', current: current || 'Overview' };
}

export default function DeveloperLayout({ children }: { children: React.ReactNode }) {
  const { user, loading, isAuthenticated, signOut } = useRequireAuth();
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const breadcrumb = getDeveloperBreadcrumb(pathname);

  // Remember sidebar state
  useEffect(() => {
    const saved = localStorage.getItem('archion_sidebar_developer');
    if (saved === 'closed') setSidebarOpen(false);
  }, []);

  const toggleSidebar = () => {
    const next = !sidebarOpen;
    setSidebarOpen(next);
    localStorage.setItem('archion_sidebar_developer', next ? 'open' : 'closed');
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0a0a0a]">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 border-2 border-white/10 border-t-[#FFFFFF] rounded-full animate-spin" />
        </div>
      </div>
    );
  }

  if (!isAuthenticated) return null;

  const isActive = (href: string) => href === '/developer' ? pathname === '/developer' : pathname.startsWith(href);

  // Toggle button (ChatGPT style)
  const toggleBtn = (
    <button
      onClick={toggleSidebar}
      className="flex items-center justify-center h-8 w-8 rounded-lg hover:bg-white/[0.06] text-white/60 hover:text-white/85 transition-all"
      title={sidebarOpen ? 'Close sidebar' : 'Open sidebar'}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        {sidebarOpen ? (
          <><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="9" y1="3" x2="9" y2="21"/></>
        ) : (
          <><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="9" y1="3" x2="9" y2="21"/><polyline points="14 9 17 12 14 15"/></>
        )}
      </svg>
    </button>
  );

  return (
    <div className="flex h-screen bg-[#0a0a0a] text-white overflow-hidden">
      {/* Desktop sidebar — collapsible */}
      <aside
        className={`hidden lg:flex h-full flex-col bg-[#09090b] border-r border-white/[0.12] transition-all duration-300 ease-in-out shrink-0 ${
          sidebarOpen ? 'w-[260px]' : 'w-0 overflow-hidden border-r-0'
        }`}
      >
        <div className="flex h-full w-[260px] flex-col">
          {/* Header: Logo + close */}
          <div className="flex items-center justify-between px-4 pt-5 pb-1">
            <a href="/" className="flex items-center gap-2">
              <svg width="16" height="18" viewBox="0 0 20 22" fill="none">
                <path d="M10 1L1 4.6V11.2C1 16.28 5.08 21.02 10 22C14.92 21.02 19 16.28 19 11.2V4.6L10 1Z" stroke="white" strokeWidth="1.2" strokeLinejoin="round" />
                <path d="M6.5 11l2.8 2.8L14 8" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="text-white text-[12px] font-semibold uppercase tracking-[0.18em]">Archion</span>
            </a>
            {toggleBtn}
          </div>

          <div className="px-4 pb-4">
            <span className="inline-flex items-center rounded-md px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.08em]" style={{ backgroundColor: 'rgba(245,158,11,0.1)', color: '#f59e0b' }}>
              Developer
            </span>
          </div>

          {/* Nav */}
          <nav className="flex-1 overflow-y-auto px-2 py-1">
            {NAV_GROUPS.map((group, gi) => (
              <div key={group.label} className={gi > 0 ? 'mt-4' : ''}>
                <p className="font-mono text-[10px] tracking-[0.18em] text-white/40 uppercase px-3 mb-1">{group.label}</p>
                <div className="flex flex-col gap-[2px]">
                  {group.items.map(item => {
                    const active = isActive(item.href);
                    return (
                      <a
                        key={item.href}
                        href={item.href}
                        className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-[14px] transition-all duration-150 ${
                          active
                            ? 'bg-white/[0.07] text-white font-medium'
                            : 'text-white/65 hover:text-white/85 hover:bg-white/[0.03]'
                        }`}
                      >
                        <span className={active ? 'text-[#FFFFFF]' : 'text-white/50'}>{item.icon}</span>
                        {item.label}
                      </a>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>

          {/* User */}
          <div className="border-t border-white/[0.12] px-3 py-3">
            <div className="flex items-center gap-3 rounded-lg px-2 py-2 hover:bg-white/[0.03] transition-colors">
              {user?.avatarUrl ? (
                <img src={user.avatarUrl} alt="" className="h-8 w-8 rounded-full object-cover shrink-0" />
              ) : (
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-yellow-500 text-[12px] font-bold text-white shrink-0">
                  {user?.name?.charAt(0) || '?'}
                </span>
              )}
              <div className="flex-1 min-w-0">
                <p className="text-[13px] text-white/90 font-medium truncate">{user?.name}</p>
                <p className="text-[11px] text-white/45 truncate">{user?.email}</p>
              </div>
            </div>
            <button
              onClick={() => { signOut(); window.location.href = '/'; }}
              className="w-full text-left px-2 mt-1 text-[12px] text-white/40 hover:text-white/70 transition-colors"
            >
              Sign out
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <aside className="relative h-full w-[280px] flex flex-col bg-[#09090b]">
            <div className="flex h-full w-[280px] flex-col">
              <div className="flex items-center justify-between px-4 pt-5 pb-3">
                <span className="text-white text-[12px] font-semibold uppercase tracking-[0.18em]">Archion</span>
                <button onClick={() => setMobileOpen(false)} className="text-white/60 hover:text-white/85">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                </button>
              </div>
              <nav className="flex-1 overflow-y-auto px-2 py-2">
                {NAV_GROUPS.map((group, gi) => (
                  <div key={group.label} className={gi > 0 ? 'mt-4' : ''}>
                    <p className="font-mono text-[10px] tracking-[0.18em] text-white/40 uppercase px-3 mb-1">{group.label}</p>
                    {group.items.map(item => (
                      <a key={item.href} href={item.href} className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-[14px] ${isActive(item.href) ? 'bg-white/[0.07] text-white font-medium' : 'text-white/65'}`}>
                        <span className={isActive(item.href) ? 'text-[#FFFFFF]' : 'text-white/50'}>{item.icon}</span>
                        {item.label}
                      </a>
                    ))}
                  </div>
                ))}
              </nav>
            </div>
          </aside>
        </div>
      )}

      {/* Main content */}
      <div className="flex flex-1 flex-col min-w-0">
        {/* Top bar */}
        <header className="flex h-[52px] items-center justify-between border-b border-white/[0.12] px-4 shrink-0">
          <div className="flex items-center gap-2">
            {/* Sidebar toggle — shows when sidebar is closed (desktop) or always on mobile */}
            {!sidebarOpen && <div className="hidden lg:block">{toggleBtn}</div>}
            <button className="lg:hidden text-white/60 hover:text-white/85" onClick={() => setMobileOpen(true)}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
            </button>
            <div className="text-[14px] ml-1">
              {breadcrumb.parent && <span className="text-white/45">{breadcrumb.parent} / </span>}
              <span className="text-white/90 font-medium">{breadcrumb.current}</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative text-white/50 hover:text-white/80 transition-colors">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></svg>
              <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-[#FFFFFF]" />
            </button>
            {user?.avatarUrl ? (
              <img src={user.avatarUrl} alt="" className="h-8 w-8 rounded-full object-cover" />
            ) : (
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/[0.08] text-[11px] text-white/80 font-semibold">
                {user?.name?.charAt(0)}
              </span>
            )}
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-[1200px] mx-auto px-5 lg:px-8 py-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
