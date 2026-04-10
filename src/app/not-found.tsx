import Link from 'next/link';

export const metadata = {
  title: 'Page Not Found',
};

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#0a0a0a] px-6 text-center">
      <div className="mb-8 anim-fade-in-up">
        <svg width="28" height="30" viewBox="0 0 20 22" fill="none" className="mx-auto mb-6 opacity-20 anim-float">
          <path d="M10 1L1 4.6V11.2C1 16.28 5.08 21.02 10 22C14.92 21.02 19 16.28 19 11.2V4.6L10 1Z" stroke="white" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M6.5 11l2.8 2.8L14 8" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-white/25 mb-4">ARCHION</p>
        <h1 className="text-[72px] font-light tracking-[-0.04em] text-white/[0.06] leading-none mb-4 select-none">404</h1>
        <h2 className="text-[20px] font-semibold text-white tracking-[-0.02em] mb-2">Page not found</h2>
        <p className="text-[14px] text-white/30 max-w-[400px] leading-relaxed">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
      </div>
      <div className="flex items-center gap-4 anim-fade-in anim-delay-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg bg-[#EBFA13] px-5 py-2.5 text-[12px] font-semibold text-black transition-all hover:bg-[#d9e812]"
        >
          Back to Home
        </Link>
        <Link
          href="/competitions"
          className="inline-flex items-center gap-2 rounded-lg border border-white/[0.1] bg-white/[0.04] px-5 py-2.5 text-[12px] font-medium text-white/60 transition-all hover:text-white/80 hover:bg-white/[0.06]"
        >
          Browse Competitions
        </Link>
      </div>
    </div>
  );
}
