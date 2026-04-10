import Link from 'next/link';

export const metadata = {
  title: 'Privacy Policy',
  description: 'ARCHION Privacy Policy — how we collect, use, and protect your data.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <div className="mx-auto max-w-[800px] px-6 py-32 sm:py-40">
        <p className="font-mono text-[9px] tracking-[0.25em] uppercase text-white/25 mb-4">LEGAL</p>
        <h1 className="text-[36px] sm:text-[48px] font-light tracking-[-0.03em] text-white leading-[1.1] mb-3">
          Privacy Policy
        </h1>
        <p className="text-[14px] text-white/25 mb-12">Last updated: April 2026</p>

        <div className="prose prose-invert max-w-none space-y-8">
          <section>
            <h2 className="text-[18px] font-semibold text-white mb-3">1. Information We Collect</h2>
            <p className="text-[14px] text-white/40 leading-relaxed">
              When you create an account on ARCHION, we collect your name, email address, and role type. If you complete a profile, we may also collect your organization name, location, professional specializations, portfolio projects, and profile images. When you submit entries to competitions, we collect the submission content, metadata, and any associated files.
            </p>
          </section>

          <section>
            <h2 className="text-[18px] font-semibold text-white mb-3">2. How We Use Your Information</h2>
            <p className="text-[14px] text-white/40 leading-relaxed">
              We use your information to operate the platform, facilitate competition participation, match architects with project opportunities, process commissions, provide customer support, send relevant notifications, and improve our services. Submission data may be anonymized for jury evaluation processes.
            </p>
          </section>

          <section>
            <h2 className="text-[18px] font-semibold text-white mb-3">3. Information Sharing</h2>
            <p className="text-[14px] text-white/40 leading-relaxed">
              We do not sell your personal information. We share data only as necessary to operate the platform: with competition organizers (clients) when you submit entries, with jury members in anonymized form for evaluation, and with commission counterparties when projects proceed to engagement. We may share data with service providers who assist in platform operations.
            </p>
          </section>

          <section>
            <h2 className="text-[18px] font-semibold text-white mb-3">4. Data Security</h2>
            <p className="text-[14px] text-white/40 leading-relaxed">
              We implement appropriate technical and organizational measures to protect your personal data against unauthorized access, alteration, disclosure, or destruction. Competition submissions are anonymized during evaluation to protect participant identity.
            </p>
          </section>

          <section>
            <h2 className="text-[18px] font-semibold text-white mb-3">5. Your Rights</h2>
            <p className="text-[14px] text-white/40 leading-relaxed">
              You have the right to access, correct, or delete your personal data. You can update your profile information through your dashboard settings, or contact us at <a href="mailto:privacy@archion.io" className="text-[#EBFA13]/70 hover:text-[#EBFA13]">privacy@archion.io</a> for data requests.
            </p>
          </section>

          <section>
            <h2 className="text-[18px] font-semibold text-white mb-3">6. Cookies</h2>
            <p className="text-[14px] text-white/40 leading-relaxed">
              We use essential cookies and local storage to maintain your session and preferences. We do not use third-party tracking or advertising cookies.
            </p>
          </section>

          <section>
            <h2 className="text-[18px] font-semibold text-white mb-3">7. Contact</h2>
            <p className="text-[14px] text-white/40 leading-relaxed">
              For any questions about this Privacy Policy, please contact us at <a href="mailto:privacy@archion.io" className="text-[#EBFA13]/70 hover:text-[#EBFA13]">privacy@archion.io</a>.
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
