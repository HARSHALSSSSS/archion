'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import Navbar from '@/components/sections/navbar';
import Footer from '@/components/sections/footer';

/* ─── Types ────────────────────────────────────────────── */
interface ContactFormData {
  name: string;
  email: string;
  company?: string;
  role: string;
  subject: string;
  message: string;
}

const ROLES = [
  { value: '', label: 'Select your role' },
  { value: 'architect', label: 'Architect' },
  { value: 'client', label: 'Client / Developer' },
  { value: 'institution', label: 'Institution' },
  { value: 'developer', label: 'Developer' },
  { value: 'other', label: 'Other' },
];

/* ─── Decorative grid SVG ──────────────────────────────── */
const GridPattern = () => (
  <svg
    className="absolute inset-0 h-full w-full opacity-[0.03]"
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <pattern id="contact-grid" width="60" height="60" patternUnits="userSpaceOnUse">
        <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="0.5" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#contact-grid)" />
  </svg>
);

/* ─── Contact Page ─────────────────────────────────────── */
export default function ContactPage() {
  const [submitState, setSubmitState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>();

  const onSubmit = async (data: ContactFormData) => {
    setSubmitState('submitting');
    setErrorMessage('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error || 'Something went wrong.');
      }

      setSubmitState('success');
      reset();
    } catch (err) {
      setSubmitState('error');
      setErrorMessage(err instanceof Error ? err.message : 'Submission failed. Please try again.');
    }
  };

  /* ─── Shared input classes ─────────────────────────────── */
  const inputBase =
    'w-full bg-[#0d0d0d] border border-white/[0.12] rounded-lg px-4 py-3.5 text-[13px] text-white placeholder:text-white/45 font-sans tracking-[-0.01em] transition-all duration-200 focus:outline-none focus:border-[#FFFFFF]/40 focus:ring-1 focus:ring-[#FFFFFF]/20';
  const labelBase =
    'block font-mono text-[10px] tracking-[0.18em] text-white/60 uppercase mb-2.5';
  const errorBase = 'mt-1.5 text-[11px] text-red-400/80 font-sans';

  return (
    <div className="flex min-h-screen flex-col bg-black font-sans text-white">
      <Navbar />

      {/* ════════════════════════════════════════════════════════
          HERO
      ════════════════════════════════════════════════════════ */}
      <section className="relative w-full overflow-hidden pt-40 pb-20 sm:pt-48 sm:pb-28 lg:pt-56 lg:pb-32">
        {/* Background decoration */}
        <GridPattern />
        <div
          className="pointer-events-none absolute top-0 right-0 h-[600px] w-[600px] opacity-[0.04]"
          style={{
            background: 'radial-gradient(circle at center, #FFFFFF 0%, transparent 70%)',
          }}
        />

        <div className="relative z-10 px-5 sm:px-10 lg:px-14 max-w-[1280px] mx-auto">
          <p className="font-mono text-[10px] tracking-[0.28em] text-white/50 uppercase mb-8">
            Get in Touch
          </p>
          <h1
            className="font-serif italic text-white leading-[1.05] tracking-[-0.03em]"
            style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.8rem)' }}
          >
            Let&apos;s Build Something<br />
            Remarkable.
          </h1>
          <p className="mt-6 max-w-[480px] text-[14px] leading-[1.8] text-white/60 font-light tracking-[0.005em]">
            Whether you are an architect looking to compete, a client with a vision,
            or an institution shaping the built environment — we would like to hear from you.
          </p>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════
          MAIN CONTENT — Two columns
      ════════════════════════════════════════════════════════ */}
      <section className="relative w-full px-5 sm:px-10 lg:px-14 pb-24 lg:pb-36">
        <div className="mx-auto max-w-[1280px]">
          {/* Divider */}
          <div className="mb-16 h-px w-full bg-white/[0.06]" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20">

            {/* ── LEFT COLUMN: Contact info ── */}
            <div className="lg:col-span-4 flex flex-col gap-14">

              {/* General Inquiries */}
              <div>
                <p className="font-mono text-[10px] tracking-[0.28em] text-white/50 uppercase mb-4">
                  General Inquiries
                </p>
                <a
                  href="mailto:hello@archion.io"
                  className="text-[15px] text-white/85 hover:text-[#FFFFFF] transition-colors duration-300 font-light tracking-[-0.01em]"
                >
                  hello@archion.io
                </a>
              </div>

              {/* Partnerships */}
              <div>
                <p className="font-mono text-[10px] tracking-[0.28em] text-white/50 uppercase mb-4">
                  Partnerships
                </p>
                <a
                  href="mailto:partnerships@archion.io"
                  className="text-[15px] text-white/85 hover:text-[#FFFFFF] transition-colors duration-300 font-light tracking-[-0.01em]"
                >
                  partnerships@archion.io
                </a>
              </div>

              {/* Press */}
              <div>
                <p className="font-mono text-[10px] tracking-[0.28em] text-white/50 uppercase mb-4">
                  Press
                </p>
                <a
                  href="mailto:press@archion.io"
                  className="text-[15px] text-white/85 hover:text-[#FFFFFF] transition-colors duration-300 font-light tracking-[-0.01em]"
                >
                  press@archion.io
                </a>
              </div>

              {/* Social links */}
              <div>
                <p className="font-mono text-[10px] tracking-[0.28em] text-white/50 uppercase mb-5">
                  Connect
                </p>
                <div className="flex flex-col gap-3.5">
                  {[
                    { label: 'LinkedIn', href: 'https://linkedin.com/company/archion' },
                    { label: 'X / Twitter', href: 'https://x.com/archion_hq' },
                    { label: 'Instagram', href: 'https://instagram.com/archion.io' },
                  ].map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-3 text-[13px] text-white/70 hover:text-white transition-colors duration-300"
                    >
                      <span className="inline-block h-px w-4 bg-white/20 group-hover:w-6 group-hover:bg-[#FFFFFF] transition-all duration-300" />
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>

              {/* Office location hint */}
              <div className="mt-2 rounded-2xl border border-white/[0.12] bg-[#141414] p-6">
                <p className="font-mono text-[10px] tracking-[0.28em] text-white/50 uppercase mb-3">
                  Headquarters
                </p>
                <p className="text-[13px] text-white/70 leading-[1.7] font-light">
                  London, United Kingdom<br />
                  Operating globally across<br />
                  80+ countries
                </p>
              </div>
            </div>

            {/* ── RIGHT COLUMN: Contact form ── */}
            <div className="lg:col-span-8">
              <div className="rounded-2xl border border-white/[0.12] bg-[#141414] p-6 sm:p-10 lg:p-12">

                {/* Form header */}
                <div className="mb-10">
                  <p className="font-mono text-[10px] tracking-[0.28em] text-white/50 uppercase mb-3">
                    Send a Message
                  </p>
                  <p className="text-[13px] text-white/60 font-light leading-[1.7]">
                    Fill out the form below and our team will respond within 2 business days.
                  </p>
                </div>

                {/* Success state */}
                {submitState === 'success' ? (
                  <div className="flex flex-col items-center justify-center py-16 text-center">
                    {/* Checkmark circle */}
                    <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-[#FFFFFF]/30 bg-[#FFFFFF]/[0.06]">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path
                          d="M6 12.5L10.5 17L18 7"
                          stroke="#FFFFFF"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                    <h3
                      className="font-serif italic text-white leading-[1.15] tracking-[-0.02em] mb-3"
                      style={{ fontSize: 'clamp(1.3rem, 2vw, 1.7rem)' }}
                    >
                      Message Received.
                    </h3>
                    <p className="text-[13px] text-white/60 font-light max-w-[360px] leading-[1.7]">
                      Thank you for reaching out. Our team will review your message
                      and get back to you within 2 business days.
                    </p>
                    <button
                      onClick={() => setSubmitState('idle')}
                      className="mt-8 text-[11px] tracking-[0.18em] uppercase text-white/60 hover:text-white transition-colors duration-300 font-sans"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  /* ── Form ── */
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-7">

                    {/* Row: Name + Email */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="name" className={labelBase}>Name</label>
                        <input
                          id="name"
                          type="text"
                          placeholder="Your full name"
                          className={inputBase}
                          {...register('name', { required: 'Name is required.' })}
                        />
                        {errors.name && <p className={errorBase}>{errors.name.message}</p>}
                      </div>
                      <div>
                        <label htmlFor="email" className={labelBase}>Email</label>
                        <input
                          id="email"
                          type="email"
                          placeholder="you@example.com"
                          className={inputBase}
                          {...register('email', {
                            required: 'Email is required.',
                            pattern: {
                              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                              message: 'Enter a valid email address.',
                            },
                          })}
                        />
                        {errors.email && <p className={errorBase}>{errors.email.message}</p>}
                      </div>
                    </div>

                    {/* Row: Company + Role */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="company" className={labelBase}>
                          Company <span className="text-white/40">(optional)</span>
                        </label>
                        <input
                          id="company"
                          type="text"
                          placeholder="Organization or firm"
                          className={inputBase}
                          {...register('company')}
                        />
                      </div>
                      <div>
                        <label htmlFor="role" className={labelBase}>Role</label>
                        <div className="relative">
                          <select
                            id="role"
                            className={`${inputBase} appearance-none cursor-pointer pr-10`}
                            defaultValue=""
                            {...register('role', { required: 'Please select a role.' })}
                          >
                            {ROLES.map((r) => (
                              <option
                                key={r.value}
                                value={r.value}
                                disabled={r.value === ''}
                                className="bg-[#141414] text-white"
                              >
                                {r.label}
                              </option>
                            ))}
                          </select>
                          {/* Chevron icon */}
                          <svg
                            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-white/50"
                            viewBox="0 0 16 16"
                            fill="none"
                          >
                            <path
                              d="M4 6L8 10L12 6"
                              stroke="currentColor"
                              strokeWidth="1.3"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </div>
                        {errors.role && <p className={errorBase}>{errors.role.message}</p>}
                      </div>
                    </div>

                    {/* Subject */}
                    <div>
                      <label htmlFor="subject" className={labelBase}>Subject</label>
                      <input
                        id="subject"
                        type="text"
                        placeholder="What is this regarding?"
                        className={inputBase}
                        {...register('subject', { required: 'Subject is required.' })}
                      />
                      {errors.subject && <p className={errorBase}>{errors.subject.message}</p>}
                    </div>

                    {/* Message */}
                    <div>
                      <label htmlFor="message" className={labelBase}>Message</label>
                      <textarea
                        id="message"
                        rows={6}
                        placeholder="Tell us about your project, question, or proposal..."
                        className={`${inputBase} resize-none`}
                        {...register('message', {
                          required: 'Message is required.',
                          minLength: { value: 10, message: 'Please provide more detail (min 10 characters).' },
                        })}
                      />
                      {errors.message && <p className={errorBase}>{errors.message.message}</p>}
                    </div>

                    {/* Error banner */}
                    {submitState === 'error' && (
                      <div className="rounded-lg border border-red-500/20 bg-red-500/[0.06] px-4 py-3">
                        <p className="text-[12px] text-red-400/90 font-light">{errorMessage}</p>
                      </div>
                    )}

                    {/* Submit */}
                    <div className="flex items-center justify-between pt-2">
                      <p className="hidden sm:block text-[11px] text-white/40 font-light">
                        All fields marked are required unless noted.
                      </p>
                      <button
                        type="submit"
                        disabled={submitState === 'submitting'}
                        className="group inline-flex items-center gap-3 bg-[#FFFFFF] hover:bg-[#d4e211] disabled:opacity-50 disabled:cursor-not-allowed text-black text-[11px] tracking-[0.18em] uppercase font-sans font-semibold px-8 py-4 rounded-full transition-all duration-300"
                      >
                        {submitState === 'submitting' ? (
                          <>
                            <span className="inline-block h-3.5 w-3.5 animate-spin rounded-full border-2 border-black/30 border-t-black" />
                            Sending
                          </>
                        ) : (
                          <>
                            Send Message
                            <svg
                              width="11"
                              height="11"
                              viewBox="0 0 12 12"
                              fill="none"
                              className="transition-transform duration-300 group-hover:translate-x-0.5"
                            >
                              <path
                                d="M1.5 6H10.5M7 2.5L10.5 6L7 9.5"
                                stroke="currentColor"
                                strokeWidth="1.3"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════
          BOTTOM CTA STRIP
      ════════════════════════════════════════════════════════ */}
      <section className="w-full border-t border-white/[0.10] bg-[#0a0a0a] px-5 sm:px-10 lg:px-14 py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8">
          <div>
            <p className="font-mono text-[10px] tracking-[0.28em] text-white/50 uppercase mb-3">
              Prefer to compete?
            </p>
            <p className="text-[14px] text-white/70 font-light leading-[1.7] max-w-[400px]">
              Explore active architecture competitions and submit your vision to the world.
            </p>
          </div>
          <a
            href="/products"
            className="inline-flex items-center gap-3 border border-white/[0.18] hover:border-white/[0.55] text-white/70 hover:text-white text-[11px] tracking-[0.18em] uppercase font-sans px-8 py-4 rounded-full transition-all duration-300 shrink-0"
          >
            View Competitions
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
              <path
                d="M1.5 6H10.5M7 2.5L10.5 6L7 9.5"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
