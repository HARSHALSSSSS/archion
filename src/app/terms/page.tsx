import Link from 'next/link';

export const metadata = {
  title: 'Terms of Service',
  description: 'ARCHION Terms of Service — the rules and guidelines for using our platform.',
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <div className="mx-auto max-w-[800px] px-6 py-32 sm:py-40">
        <p className="font-mono text-[9px] tracking-[0.25em] uppercase text-white/25 mb-4">LEGAL</p>
        <h1 className="text-[36px] sm:text-[48px] font-light tracking-[-0.03em] text-white leading-[1.1] mb-3">
          Terms of Service
        </h1>
        <p className="text-[14px] text-white/25 mb-12">Last updated: April 2026</p>

        <div className="prose prose-invert max-w-none space-y-8">
          <section>
            <h2 className="text-[18px] font-semibold text-white mb-3">1. Acceptance of Terms</h2>
            <p className="text-[14px] text-white/40 leading-relaxed">
              By accessing or using ARCHION (&quot;the Platform&quot;), you agree to be bound by these Terms of Service. If you do not agree to these terms, do not use the Platform.
            </p>
          </section>

          <section>
            <h2 className="text-[18px] font-semibold text-white mb-3">2. Platform Description</h2>
            <p className="text-[14px] text-white/40 leading-relaxed">
              ARCHION is an AI-powered architecture competition platform that connects architects with project opportunities through competitive design processes. The Platform facilitates competition hosting, submission management, jury evaluation, and post-competition commissions.
            </p>
          </section>

          <section>
            <h2 className="text-[18px] font-semibold text-white mb-3">3. User Accounts</h2>
            <p className="text-[14px] text-white/40 leading-relaxed">
              You must provide accurate information when creating an account. You are responsible for maintaining the confidentiality of your account credentials and for all activities under your account. Users may register as Architects, Clients, or Jury members, each with distinct platform capabilities and responsibilities.
            </p>
          </section>

          <section>
            <h2 className="text-[18px] font-semibold text-white mb-3">4. Competition Rules</h2>
            <p className="text-[14px] text-white/40 leading-relaxed">
              Each competition on ARCHION may have specific rules, deadlines, and evaluation criteria set by the organizing Client. By submitting an entry, you agree to the specific competition terms. Submissions are anonymized during jury evaluation to ensure fair assessment. ARCHION reserves the right to remove any submission that violates platform policies.
            </p>
          </section>

          <section>
            <h2 className="text-[18px] font-semibold text-white mb-3">5. Intellectual Property</h2>
            <p className="text-[14px] text-white/40 leading-relaxed">
              You retain ownership of all content you submit to the Platform, including designs, drawings, and written materials. By submitting content, you grant ARCHION a limited license to display, distribute, and process your content as necessary to operate the Platform and facilitate competitions. Competition-specific IP terms may be defined by the organizing Client.
            </p>
          </section>

          <section>
            <h2 className="text-[18px] font-semibold text-white mb-3">6. Commissions and Payments</h2>
            <p className="text-[14px] text-white/40 leading-relaxed">
              ARCHION facilitates commission agreements between Clients and Architects following competitions. ARCHION charges a platform fee on commission transactions. Payment terms, milestones, and deliverables are agreed between commission parties, with ARCHION providing escrow and milestone tracking services.
            </p>
          </section>

          <section>
            <h2 className="text-[18px] font-semibold text-white mb-3">7. Limitation of Liability</h2>
            <p className="text-[14px] text-white/40 leading-relaxed">
              ARCHION provides the Platform &quot;as is&quot; without warranties of any kind. We are not liable for any indirect, incidental, or consequential damages arising from your use of the Platform. Our total liability shall not exceed the fees paid by you to ARCHION in the twelve months preceding the claim.
            </p>
          </section>

          <section>
            <h2 className="text-[18px] font-semibold text-white mb-3">8. Termination</h2>
            <p className="text-[14px] text-white/40 leading-relaxed">
              Either party may terminate the account at any time. ARCHION reserves the right to suspend or terminate accounts that violate these Terms. Upon termination, your right to use the Platform ceases, though provisions regarding IP, liability, and dispute resolution survive.
            </p>
          </section>

          <section>
            <h2 className="text-[18px] font-semibold text-white mb-3">9. Contact</h2>
            <p className="text-[14px] text-white/40 leading-relaxed">
              For questions about these Terms, contact us at <a href="mailto:legal@archion.io" className="text-[#EBFA13]/70 hover:text-[#EBFA13]">legal@archion.io</a>.
            </p>
          </section>
        </div>

        <div className="mt-12 pt-8 border-t border-white/[0.06]">
          <Link href="/" className="inline-flex items-center gap-2 text-[13px] text-white/30 hover:text-white/50 transition-colors">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M8.5 3L4.5 7l4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
