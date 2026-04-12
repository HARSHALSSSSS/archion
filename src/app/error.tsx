'use client';

import { useEffect } from 'react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Application error:', error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#0a0a0a] px-6 text-center">
      <div className="mb-8 anim-fade-in-up">
        <svg width="28" height="30" viewBox="0 0 20 22" fill="none" className="mx-auto mb-6 opacity-20 anim-float">
          <path d="M10 1L1 4.6V11.2C1 16.28 5.08 21.02 10 22C14.92 21.02 19 16.28 19 11.2V4.6L10 1Z" stroke="white" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M6.5 11l2.8 2.8L14 8" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-white/45 mb-4">ARCHION</p>
        <h2 className="text-[20px] font-semibold text-white tracking-[-0.02em] mb-2">Something went wrong</h2>
        <p className="text-[14px] text-white/50 max-w-[400px] leading-relaxed">
          An unexpected error occurred. Please try again.
        </p>
      </div>
      <div className="flex items-center gap-4">
        <button
          onClick={reset}
          className="inline-flex items-center gap-2 rounded-lg bg-[#FFFFFF] px-5 py-2.5 text-[12px] font-semibold text-black transition-all hover:bg-[#E5E5E5]"
        >
          Try Again
        </button>
        <a
          href="/"
          className="inline-flex items-center gap-2 rounded-lg border border-white/[0.1] bg-white/[0.04] px-5 py-2.5 text-[12px] font-medium text-white/80 transition-all hover:text-white/90 hover:bg-white/[0.06]"
        >
          Back to Home
        </a>
      </div>
    </div>
  );
}
