import Link from 'next/link';

export const metadata = {
  title: 'Careers',
  description: 'Join the ARCHION team — help us transform architecture competitions with AI.',
};

export default function CareersPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <div className="mx-auto max-w-[800px] px-6 py-32 sm:py-40">
        <p className="font-mono text-[9px] tracking-[0.25em] uppercase text-white/45 mb-4">CAREERS</p>
        <h1 className="text-[36px] sm:text-[48px] font-light tracking-[-0.03em] text-white leading-[1.1] mb-6">
          Build the future of<br />architecture with us
        </h1>
        <p className="text-[16px] text-white/60 leading-relaxed max-w-[600px] mb-12">
          ARCHION is transforming how the world&apos;s most ambitious architectural projects find their designers. We&apos;re building AI-powered tools that connect visionary architects with landmark commissions.
        </p>

        <div className="rounded-xl border border-white/[0.10] bg-[#111111] p-8 mb-8">
          <h2 className="text-[18px] font-semibold text-white mb-2">No open positions right now</h2>
          <p className="text-[14px] text-white/50 leading-relaxed mb-6">
            We&apos;re a small, focused team and don&apos;t have any open roles at the moment. But we&apos;re always interested in hearing from exceptional people.
          </p>
          <p className="text-[14px] text-white/50 leading-relaxed">
            If you&apos;re passionate about architecture, AI, or building beautiful products, send us a note at{' '}
            <a href="mailto:careers@archion.io" className="text-[#FFFFFF]/80 hover:text-[#FFFFFF] transition-colors">
              careers@archion.io
            </a>
          </p>
        </div>

        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[13px] text-white/50 hover:text-white/70 transition-colors"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M8.5 3L4.5 7l4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Back to Home
        </Link>
      </div>
    </div>
  );
}
