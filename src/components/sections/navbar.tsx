'use client';

import React, { useState } from 'react';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/lib/auth';

const LINKS = [
  { label: 'Home',         href: '/'              },
  { label: 'Platform',     href: '/products'      },
  { label: 'Competitions', href: '/competitions'  },
  { label: 'News',         href: '/news'          },
  { label: 'About',        href: '/about'         },
];

function getDashboardUrl(role: string) {
  if (role === 'admin') return '/admin';
  if (role === 'client') return '/client';
  return '/dashboard';
}

const Navbar = () => {
  const pathname = usePathname();
  const { user, isAuthenticated, signOut } = useAuth();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <nav className="absolute left-0 right-0 z-50 flex w-full items-center justify-between bg-transparent px-4 py-10 sm:px-8 sm:py-16">

      {/* Logo */}
      <div className="flex items-center">
        <a href="/" className="inline-flex items-center gap-2.5 select-none">
          <svg width="20" height="22" viewBox="0 0 20 22" fill="none" overflow="visible" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M10 1L1 4.6V11.2C1 16.28 5.08 21.02 10 22C14.92 21.02 19 16.28 19 11.2V4.6L10 1Z"
              stroke="white" strokeWidth="1.4" strokeLinejoin="round"
            />
            <path
              d="M6.5 11l2.8 2.8L14 8"
              stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"
            />
          </svg>
          <span
            style={{ fontFamily: "'Inter', system-ui, sans-serif", letterSpacing: '0.3em' }}
            className="text-white text-[12px] font-bold uppercase drop-shadow-[0_0_14px_rgba(255,255,255,0.85)]"
          >
            ARCHION
          </span>
        </a>
      </div>

      {/* Desktop Menu */}
      <div className="hidden items-center space-x-6 sm:flex sm:space-x-10">
        {LINKS.map(({ label, href }) => {
          const active = isActive(href);
          return (
            <div key={href} className="group relative">
              <a
                href={href}
                className="flex items-center text-[14px] font-normal leading-normal text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] transition-colors duration-300 hover:text-white/70"
              >
                {active && (
                  <span className="mr-2 h-1.5 w-1.5 rounded-full bg-white shrink-0" />
                )}
                {label}
              </a>
              <div
                className={`absolute -bottom-1 left-0 right-0 h-[1px] bg-white transition-transform duration-300 origin-left ${
                  active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                }`}
              />
            </div>
          );
        })}

        {/* Auth buttons */}
        {isAuthenticated && user ? (
          <div className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center gap-2.5 rounded-full border border-white/20 bg-white/[0.06] pl-3 pr-1.5 py-1 transition-all duration-300 hover:border-white/40 hover:bg-white/[0.1]"
            >
              <span className="text-[11px] font-medium text-white/80 uppercase tracking-[0.06em]">
                {user.name.split(' ')[0]}
              </span>
              {user.avatarUrl ? (
                <img src={user.avatarUrl} alt="" className="h-6 w-6 rounded-full object-cover" />
              ) : (
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#EBFA13] text-[10px] font-bold text-black">
                  {user.name.charAt(0).toUpperCase()}
                </span>
              )}
            </button>

            {/* Dropdown */}
            {showUserMenu && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setShowUserMenu(false)} />
                <div className="absolute right-0 top-full mt-2 z-50 w-[200px] rounded-xl border border-white/[0.1] bg-[#111111] shadow-2xl overflow-hidden">
                  <div className="px-4 py-3 border-b border-white/[0.06]">
                    <p className="text-[12px] text-white font-medium truncate">{user.name}</p>
                    <p className="text-[10px] text-white/40 truncate">{user.email}</p>
                    <span className="mt-1.5 inline-flex items-center rounded-full bg-white/[0.06] border border-white/[0.1] px-2 py-0.5 text-[8px] font-semibold uppercase tracking-[0.1em] text-white/50">
                      {user.role}
                    </span>
                  </div>
                  <div className="py-1">
                    <a href={getDashboardUrl(user.role)} className="flex items-center gap-2 px-4 py-2.5 text-[12px] text-white/70 hover:bg-white/[0.04] hover:text-white transition-colors">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>
                      Dashboard
                    </a>
                    {user.role === 'architect' && (
                      <a href="/dashboard/profile" className="flex items-center gap-2 px-4 py-2.5 text-[12px] text-white/70 hover:bg-white/[0.04] hover:text-white transition-colors">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="8" r="4"/><path d="M20 21a8 8 0 1 0-16 0"/></svg>
                        Profile
                      </a>
                    )}
                    <a href="/dashboard/settings" className="flex items-center gap-2 px-4 py-2.5 text-[12px] text-white/70 hover:bg-white/[0.04] hover:text-white transition-colors">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
                      Settings
                    </a>
                  </div>
                  <div className="border-t border-white/[0.06] py-1">
                    <button
                      onClick={() => { signOut(); setShowUserMenu(false); window.location.href = '/'; }}
                      className="flex w-full items-center gap-2 px-4 py-2.5 text-[12px] text-white/50 hover:bg-white/[0.04] hover:text-white/80 transition-colors"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
                      Sign Out
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <a href="/auth/signin" className="flex items-center rounded-full border border-white bg-transparent px-3.5 py-1.5 text-[10px] font-medium tracking-widest text-white transition-all duration-300 hover:bg-white hover:text-black uppercase">
              Sign In
            </a>
            <a href="/contact" className="flex items-center rounded-full border border-white bg-white px-3.5 py-1.5 text-[10px] font-medium tracking-widest text-black transition-all duration-300 hover:bg-[#EBFA13] hover:border-[#EBFA13] uppercase">
              Contact
            </a>
          </div>
        )}
      </div>

      {/* Mobile Menu Button */}
      <button
        className="flex items-center text-white sm:hidden"
        aria-label="Toggle mobile menu"
        onClick={() => setShowMobileMenu(!showMobileMenu)}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          {showMobileMenu ? (
            <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>
          ) : (
            <><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></>
          )}
        </svg>
      </button>

      {/* Mobile Menu */}
      {showMobileMenu && (
        <div className="absolute left-0 right-0 top-full z-50 bg-black/95 backdrop-blur-xl border-b border-white/[0.06] sm:hidden">
          <div className="flex flex-col px-6 py-6 gap-4">
            {LINKS.map(({ label, href }) => (
              <a key={href} href={href} className="text-[14px] text-white/70 hover:text-white transition-colors">{label}</a>
            ))}
            <div className="h-px bg-white/[0.06] my-2" />
            {isAuthenticated && user ? (
              <>
                <a href={getDashboardUrl(user.role)} className="text-[14px] text-[#EBFA13] font-medium">Dashboard</a>
                {user.role === 'architect' && <a href="/dashboard/profile" className="text-[14px] text-white/70">Profile</a>}
                <a href={`${getDashboardUrl(user.role)}/settings`} className="text-[14px] text-white/70">Settings</a>
                <button onClick={() => { signOut(); window.location.href = '/'; }} className="text-[14px] text-white/40 text-left">Sign Out</button>
              </>
            ) : (
              <>
                <a href="/auth/signin" className="text-[14px] text-white/70">Sign In</a>
                <a href="/contact" className="text-[14px] text-white/70">Contact</a>
                <a href="/auth/signup" className="text-[14px] text-[#EBFA13] font-medium">Get Started</a>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
