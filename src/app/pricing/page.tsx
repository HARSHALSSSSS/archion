'use client';

import React, { useState } from 'react';
import Navbar from '@/components/sections/navbar';
import Footer from '@/components/sections/footer';

/* ─── Plan data ──────────────────────────────────────────── */
const ARCHITECT_PLANS = [
  {
    name: 'Free',
    price: '$0',
    period: 'forever',
    description: 'For architects exploring the platform and building a presence.',
    features: [
      'Browse all active competitions',
      '3 portfolio projects',
      '1 competition entry per year',
      'Public architect profile',
      'Community access',
    ],
    cta: 'Get Started',
    ctaHref: '/auth/signup',
    highlighted: false,
  },
  {
    name: 'Pro',
    price: '$29',
    period: '/mo',
    description: 'For serious practitioners ready to compete, connect, and get commissioned.',
    features: [
      'Unlimited competition entries',
      'Unlimited portfolio projects',
      'AI feedback on submissions',
      'Direct client messaging',
      'Performance analytics dashboard',
      'Priority smart matching',
      'Early access to new competitions',
      'Commission pipeline tools',
    ],
    cta: 'Start Pro Trial',
    ctaHref: '/auth/signup',
    highlighted: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    description: 'For firms managing multiple architects and large-scale competition programs.',
    features: [
      'Everything in Pro',
      'Unlimited team seats',
      'Dedicated account manager',
      'API access & integrations',
      'Custom branding on submissions',
      'Bulk entry management',
      'Advanced analytics & reporting',
      'Priority support SLA',
    ],
    cta: 'Contact Sales',
    ctaHref: '/contact?inquiry=enterprise',
    highlighted: false,
  },
];

const CLIENT_FEATURES = [
  {
    label: 'AI Brief Builder',
    description: 'Generate competition briefs from project parameters. Our AI structures scope, criteria, and deliverables based on typology, budget, and jurisdiction.',
  },
  {
    label: 'Developer Tools',
    description: 'Invite jurors, manage conflicts of interest, coordinate anonymous evaluation rounds, and generate structured scoring reports.',
  },
  {
    label: 'Smart Architect Matching',
    description: 'AI parses 10,000+ architect profiles to surface the most relevant talent for your brief — by typology, scale, climate context, and design language.',
  },
  {
    label: 'Commission Pipeline',
    description: 'From winner announcement to signed contract. Milestone tracking, payment escrow, and structured communication through construction administration.',
  },
  {
    label: 'Compliance Engine',
    description: 'Automated submission compliance checking against your brief requirements. Reject non-conforming entries before they reach the review panel.',
  },
  {
    label: 'Dedicated Support',
    description: 'A named account manager handles your competition end-to-end. White-glove onboarding, timeline management, and post-competition follow-through.',
  },
];

const COMPARISON_FEATURES = [
  { feature: 'Browse competitions',            free: true,    pro: true,       enterprise: true  },
  { feature: 'Portfolio projects',              free: '3',     pro: 'Unlimited', enterprise: 'Unlimited' },
  { feature: 'Competition entries / year',      free: '1',     pro: 'Unlimited', enterprise: 'Unlimited' },
  { feature: 'Public architect profile',        free: true,    pro: true,       enterprise: true  },
  { feature: 'AI submission feedback',          free: false,   pro: true,       enterprise: true  },
  { feature: 'Direct client messaging',         free: false,   pro: true,       enterprise: true  },
  { feature: 'Performance analytics',           free: false,   pro: true,       enterprise: true  },
  { feature: 'Priority smart matching',         free: false,   pro: true,       enterprise: true  },
  { feature: 'Commission pipeline tools',       free: false,   pro: true,       enterprise: true  },
  { feature: 'Team seats',                      free: '1',     pro: '1',        enterprise: 'Unlimited' },
  { feature: 'Dedicated account manager',       free: false,   pro: false,      enterprise: true  },
  { feature: 'API access',                      free: false,   pro: false,      enterprise: true  },
  { feature: 'Custom integrations',             free: false,   pro: false,      enterprise: true  },
  { feature: 'Advanced reporting',              free: false,   pro: false,      enterprise: true  },
  { feature: 'Priority support SLA',            free: false,   pro: false,      enterprise: true  },
];

const FAQ_ITEMS = [
  {
    q: 'Can I switch between plans at any time?',
    a: 'Yes. Upgrade to Pro instantly and your billing starts immediately. Downgrade at any time and you will retain Pro access until the end of your current billing period. No lock-in, no cancellation fees.',
  },
  {
    q: 'What happens to my entries if I downgrade from Pro?',
    a: 'All submitted entries remain on the platform and in active competitions. You will not be able to submit new entries beyond the Free tier limit until you re-upgrade. Your portfolio and profile stay intact.',
  },
  {
    q: 'How does the AI feedback on submissions work?',
    a: 'Before you submit, our AI reviews your entry against the competition brief, evaluating compliance, visual presentation quality, and narrative clarity. It provides specific, actionable feedback — not generic suggestions. This is a Pro-only feature.',
  },
  {
    q: 'What is included in the $15K-$75K client competition fee?',
    a: 'The fee scales based on competition scope, expected submissions, and service level. It covers platform access, AI Brief Builder, developer hiring tools, architect matching, submission infrastructure, compliance engine, and a dedicated account manager. Payment escrow and commission pipeline tools are included.',
  },
  {
    q: 'Do architects pay to enter competitions?',
    a: 'Never. Archion does not charge entry fees to architects. The platform is funded by client competition hosting fees and architect Pro/Enterprise subscriptions. We believe entry fees create barriers that exclude emerging talent.',
  },
  {
    q: 'Is there a free trial for Pro?',
    a: 'Yes. Every new account gets a 14-day Pro trial with full access to all features. No credit card required to start. If you do not upgrade, you will automatically move to the Free tier.',
  },
];

/* ─── Reusable check / cross SVGs ────────────────────────── */
const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M3.5 8.5L6.5 11.5L12.5 4.5" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const DashIcon = () => (
  <span className="block w-3 h-px bg-white/15" />
);

/* ─── Arrow SVG ──────────────────────────────────────────── */
const ArrowRight = () => (
  <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
    <path d="M1.5 6H10.5M7 2.5L10.5 6L7 9.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* ─── FAQ Item component ─────────────────────────────────── */
function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-white/[0.10]">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-6 text-left group cursor-pointer"
      >
        <span className="text-white text-[14px] sm:text-[15px] font-light tracking-[0.005em] pr-8 group-hover:text-white/90 transition-colors duration-200">
          {q}
        </span>
        <span
          className="shrink-0 w-6 h-6 flex items-center justify-center border border-white/[0.12] rounded-full transition-all duration-300"
          style={{ transform: open ? 'rotate(45deg)' : 'rotate(0deg)' }}
        >
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <line x1="5" y1="1" x2="5" y2="9" stroke="white" strokeWidth="1" strokeOpacity="0.5" strokeLinecap="round" />
            <line x1="1" y1="5" x2="9" y2="5" stroke="white" strokeWidth="1" strokeOpacity="0.5" strokeLinecap="round" />
          </svg>
        </span>
      </button>
      <div
        className="overflow-hidden transition-all duration-300"
        style={{ maxHeight: open ? '300px' : '0px', opacity: open ? 1 : 0 }}
      >
        <p className="text-white/60 text-[13px] leading-[1.8] font-light pb-6 pr-12">
          {a}
        </p>
      </div>
    </div>
  );
}

/* ─── Pricing Page ───────────────────────────────────────── */
export default function PricingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-black font-sans text-white">
      <Navbar />

      {/* ════════════════════════════════════════════════════
          HERO
      ════════════════════════════════════════════════════ */}
      <section className="relative w-full pt-40 sm:pt-48 pb-20 lg:pb-28 px-5 sm:px-10 lg:px-14 overflow-hidden">
        {/* Subtle radial glow */}
        <div
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px]"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(255,255,255,0.04) 0%, transparent 70%)',
          }}
        />

        <div className="relative z-10 max-w-[900px]">
          <p className="font-mono text-[10px] tracking-[0.28em] text-white/50 uppercase mb-8">
            Pricing
          </p>
          <h1
            className="font-serif italic text-white leading-[1.05] tracking-[-0.03em] mb-8"
            style={{ fontSize: 'clamp(2.4rem, 5vw, 4.2rem)' }}
          >
            Invest in Your Practice,<br className="hidden sm:block" />
            Not in Entry Fees.
          </h1>
          <p className="text-white/65 text-[15px] sm:text-[16px] leading-[1.8] max-w-[560px] font-light tracking-[0.005em]">
            Architects never pay to enter competitions on Archion. Choose a plan that
            matches your ambition — from free exploration to full platform access.
          </p>
        </div>

        {/* Bottom border */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-white/[0.06]" />
      </section>

      {/* ════════════════════════════════════════════════════
          FOR ARCHITECTS  —  three pricing cards
      ════════════════════════════════════════════════════ */}
      <section className="w-full bg-[#0a0a0a] px-5 sm:px-10 lg:px-14 py-20 lg:py-28">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-14">
          <div>
            <p className="font-mono text-[10px] tracking-[0.28em] text-white/50 uppercase mb-5">
              For Architects
            </p>
            <h2
              className="font-serif text-white leading-[1.12] tracking-[-0.025em]"
              style={{ fontSize: 'clamp(1.6rem, 3vw, 2.4rem)' }}
            >
              Plans Built for Every Stage of Your Career
            </h2>
          </div>
          <p className="text-white/50 text-[12px] font-mono tracking-[0.05em] uppercase shrink-0">
            No entry fees. Ever.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
          {ARCHITECT_PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col rounded-2xl border overflow-hidden transition-all duration-300 ${
                plan.highlighted
                  ? 'border-[#FFFFFF]/30 bg-[#141414]'
                  : 'border-white/[0.12] bg-[#141414]'
              }`}
            >
              {/* Highlighted badge */}
              {plan.highlighted && (
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-[#FFFFFF]" />
              )}

              <div className="p-7 sm:p-8 flex flex-col flex-1">
                {/* Plan label */}
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-[10px] tracking-[0.28em] text-white/50 uppercase">
                    {plan.name}
                  </span>
                  {plan.highlighted && (
                    <span className="text-[10px] tracking-[0.14em] uppercase font-medium text-black bg-[#FFFFFF] px-2.5 py-1 rounded-full">
                      Most Popular
                    </span>
                  )}
                </div>

                {/* Price */}
                <div className="flex items-baseline gap-1 mb-2">
                  <span
                    className="font-sans font-semibold tracking-[-0.04em] leading-none"
                    style={{ fontSize: plan.price === 'Custom' ? 'clamp(2rem, 3vw, 2.6rem)' : 'clamp(2.6rem, 4vw, 3.4rem)' }}
                  >
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span className="text-white/50 text-[14px] font-light">
                      {plan.period}
                    </span>
                  )}
                </div>

                {/* Description */}
                <p className="text-white/60 text-[13px] leading-[1.7] font-light mb-8 min-h-[44px]">
                  {plan.description}
                </p>

                {/* Divider */}
                <div className="h-px bg-white/[0.06] mb-7" />

                {/* Features */}
                <ul className="flex flex-col gap-3.5 mb-10 flex-1">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <span className="mt-0.5 shrink-0">
                        <CheckIcon />
                      </span>
                      <span className="text-white/55 text-[13px] leading-[1.55] font-light">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <a
                  href={plan.ctaHref}
                  className={`inline-flex items-center justify-center gap-3 text-[11px] tracking-[0.18em] uppercase font-semibold px-6 py-3.5 rounded-full transition-all duration-300 text-center w-full ${
                    plan.highlighted
                      ? 'bg-[#FFFFFF] hover:bg-white text-black'
                      : 'border border-white/[0.15] hover:border-white/[0.45] text-white/70 hover:text-white'
                  }`}
                >
                  {plan.cta}
                  <ArrowRight />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          FOR CLIENTS  —  competition hosting
      ════════════════════════════════════════════════════ */}
      <section className="w-full bg-black border-t border-white/[0.10] px-5 sm:px-10 lg:px-14 py-20 lg:py-28">
        <div className="flex flex-col lg:flex-row lg:items-start gap-14 lg:gap-0">
          {/* Left column */}
          <div className="lg:w-[42%] flex flex-col gap-6">
            <p className="font-mono text-[10px] tracking-[0.28em] text-white/50 uppercase">
              For Clients
            </p>
            <h2
              className="font-serif text-white leading-[1.12] tracking-[-0.025em]"
              style={{ fontSize: 'clamp(1.6rem, 3vw, 2.4rem)' }}
            >
              Run World-Class<br />
              Architecture Competitions
            </h2>
            <p className="text-white/65 text-[14px] leading-[1.8] max-w-[400px] font-light tracking-[0.005em]">
              For developers, institutions, governments, and cultural organizations
              commissioning landmark projects through competitive design processes.
            </p>

            {/* Pricing range */}
            <div className="mt-4 flex flex-col gap-4">
              <div className="flex items-baseline gap-2">
                <span
                  className="font-sans font-semibold tracking-[-0.04em] leading-none"
                  style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)', color: '#FFFFFF' }}
                >
                  $15K
                </span>
                <span className="text-white/45 text-[18px] font-light mx-1">&mdash;</span>
                <span
                  className="font-sans font-semibold tracking-[-0.04em] leading-none"
                  style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)', color: '#FFFFFF' }}
                >
                  $75K
                </span>
              </div>
              <span className="text-white/50 text-[12px] font-mono tracking-[0.08em] uppercase">
                Per competition, scaled to scope
              </span>
            </div>

            <a
              href="/contact?inquiry=client"
              className="inline-flex items-center gap-3 bg-[#FFFFFF] hover:bg-white text-black text-[11px] tracking-[0.18em] uppercase font-sans font-semibold px-8 py-4 rounded-full transition-all duration-300 w-fit mt-4"
            >
              Request a Proposal
              <ArrowRight />
            </a>
          </div>

          {/* Right column — feature cards */}
          <div className="lg:w-[58%] grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CLIENT_FEATURES.map((f, i) => (
              <div
                key={f.label}
                className="relative flex flex-col gap-3 p-6 rounded-xl border border-white/[0.10] bg-[#0c0c0c] hover:border-white/[0.12] transition-colors duration-300"
              >
                <span className="font-mono text-[10px] tracking-[0.22em] text-white/40 uppercase">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="text-white text-[14px] font-medium tracking-[-0.01em]">
                  {f.label}
                </h3>
                <p className="text-white/55 text-[12px] leading-[1.75] font-light">
                  {f.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          FEATURE COMPARISON GRID
      ════════════════════════════════════════════════════ */}
      <section className="w-full bg-[#0a0a0a] border-t border-white/[0.10] px-5 sm:px-10 lg:px-14 py-20 lg:py-28">
        <p className="font-mono text-[10px] tracking-[0.28em] text-white/50 uppercase mb-5">
          Compare Plans
        </p>
        <h2
          className="font-serif text-white leading-[1.12] tracking-[-0.025em] mb-14"
          style={{ fontSize: 'clamp(1.5rem, 2.8vw, 2.2rem)' }}
        >
          Everything You Need, at Every Level
        </h2>

        {/* Table wrapper */}
        <div className="w-full overflow-x-auto -mx-5 sm:-mx-0 px-5 sm:px-0">
          <table className="w-full min-w-[600px]">
            {/* Header */}
            <thead>
              <tr className="border-b border-white/[0.12]">
                <th className="text-left pb-5 pr-4 w-[40%]">
                  <span className="font-mono text-[10px] tracking-[0.22em] text-white/40 uppercase font-medium">
                    Feature
                  </span>
                </th>
                <th className="text-center pb-5 px-2 w-[20%]">
                  <span className="font-mono text-[10px] tracking-[0.22em] text-white/40 uppercase font-medium">
                    Free
                  </span>
                </th>
                <th className="text-center pb-5 px-2 w-[20%]">
                  <span className="font-mono text-[10px] tracking-[0.22em] uppercase font-medium" style={{ color: '#FFFFFF' }}>
                    Pro
                  </span>
                </th>
                <th className="text-center pb-5 pl-2 w-[20%]">
                  <span className="font-mono text-[10px] tracking-[0.22em] text-white/40 uppercase font-medium">
                    Enterprise
                  </span>
                </th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON_FEATURES.map((row) => (
                <tr key={row.feature} className="border-b border-white/[0.12] hover:bg-white/[0.015] transition-colors duration-150">
                  <td className="py-4 pr-4">
                    <span className="text-white/55 text-[13px] font-light">
                      {row.feature}
                    </span>
                  </td>
                  {(['free', 'pro', 'enterprise'] as const).map((tier) => {
                    const val = row[tier];
                    return (
                      <td key={tier} className="py-4 px-2 text-center">
                        {val === true ? (
                          <span className="inline-flex justify-center"><CheckIcon /></span>
                        ) : val === false ? (
                          <span className="inline-flex justify-center"><DashIcon /></span>
                        ) : (
                          <span className={`text-[13px] font-mono tracking-[0.02em] ${tier === 'pro' ? 'text-white/85' : 'text-white/60'}`}>
                            {val}
                          </span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          FAQ
      ════════════════════════════════════════════════════ */}
      <section className="w-full bg-[#0c0c0c] border-t border-white/[0.10] px-5 sm:px-10 lg:px-14 py-20 lg:py-28">
        <div className="flex flex-col lg:flex-row lg:gap-20">
          {/* Left — sticky heading */}
          <div className="lg:w-[36%] mb-10 lg:mb-0 lg:sticky lg:top-28 lg:self-start">
            <p className="font-mono text-[10px] tracking-[0.28em] text-white/50 uppercase mb-5">
              Questions
            </p>
            <h2
              className="font-serif text-white leading-[1.12] tracking-[-0.025em]"
              style={{ fontSize: 'clamp(1.5rem, 2.8vw, 2.2rem)' }}
            >
              Frequently Asked
            </h2>
          </div>

          {/* Right — accordion */}
          <div className="lg:w-[64%]">
            {FAQ_ITEMS.map((item) => (
              <FAQItem key={item.q} q={item.q} a={item.a} />
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          BOTTOM CTA
      ════════════════════════════════════════════════════ */}
      <section className="w-full bg-black border-t border-white/[0.10] px-5 sm:px-10 lg:px-14 py-20 lg:py-28">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-12">
          <div className="flex flex-col gap-5">
            <p className="font-mono text-[10px] tracking-[0.28em] text-white/50 uppercase">
              Start Competing Today
            </p>
            <h4
              className="font-serif text-white leading-[1.12] tracking-[-0.03em]"
              style={{ fontSize: 'clamp(1.7rem, 3.2vw, 2.8rem)' }}
            >
              Your next commission begins<br className="hidden sm:block" /> with your next competition.
            </h4>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <a
              href="/auth/signup"
              className="inline-flex items-center gap-3 bg-[#FFFFFF] hover:bg-white text-black text-[11px] tracking-[0.18em] uppercase font-sans font-semibold px-8 py-4 rounded-full transition-all duration-300"
            >
              Create Free Account
              <ArrowRight />
            </a>
            <a
              href="/contact"
              className="inline-flex items-center justify-center gap-3 border border-white/[0.18] hover:border-white/[0.55] text-white/70 hover:text-white text-[11px] tracking-[0.18em] uppercase font-sans px-8 py-4 rounded-full transition-all duration-300"
            >
              Talk to Sales
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
