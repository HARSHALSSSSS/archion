'use client';

import { useAuth } from '@/lib/auth';
import { useState, useCallback } from 'react';
import Link from 'next/link';

/* ═══════════════════════════════════════════════════
   TYPES
   ═══════════════════════════════════════════════════ */

interface FormData {
  /* Step 1: Basics */
  title: string;
  type: string;
  description: string;
  /* Step 2: Details */
  location: string;
  discipline: string;
  prizeTotal: string;
  prizeBreakdown1st: string;
  prizeBreakdown2nd: string;
  prizeBreakdown3rd: string;
  prizeCurrency: string;
  entryFee: string;
  /* Step 3: Timeline */
  registrationOpens: string;
  submissionDeadline: string;
  resultsDate: string;
  /* Step 4: Requirements */
  fileTypes: string;
  maxFileSize: string;
  boardSpecs: string;
  anonymized: boolean;
}

const INITIAL_FORM: FormData = {
  title: '',
  type: 'ideas',
  description: '',
  location: '',
  discipline: '',
  prizeTotal: '',
  prizeBreakdown1st: '',
  prizeBreakdown2nd: '',
  prizeBreakdown3rd: '',
  prizeCurrency: 'USD',
  entryFee: '',
  registrationOpens: '',
  submissionDeadline: '',
  resultsDate: '',
  fileTypes: 'PDF, DWG, JPG',
  maxFileSize: '50',
  boardSpecs: 'A1 Landscape',
  anonymized: true,
};

/* ═══════════════════════════════════════════════════
   STEP CONFIG
   ═══════════════════════════════════════════════════ */

const STEPS = [
  { number: 1, label: 'Basics' },
  { number: 2, label: 'Details' },
  { number: 3, label: 'Timeline' },
  { number: 4, label: 'Requirements' },
  { number: 5, label: 'Review' },
];

const COMPETITION_TYPES = [
  { value: 'ideas', label: 'Ideas Competition', description: 'Open call for conceptual design proposals' },
  { value: 'student', label: 'Student Competition', description: 'For students and recent graduates' },
  { value: 'realization', label: 'Realization Competition', description: 'For projects intended to be built' },
  { value: 'invited', label: 'Invited Competition', description: 'Select architects invited to participate' },
];

const DISCIPLINES = [
  'Architecture', 'Urban Design', 'Landscape', 'Interior Design',
  'Mixed-Use', 'Housing', 'Cultural', 'Educational', 'Healthcare', 'Infrastructure',
];

const CURRENCIES = ['USD', 'EUR', 'GBP', 'CHF', 'JPY', 'AUD', 'CAD'];

/* ═══════════════════════════════════════════════════
   SVG ICONS
   ═══════════════════════════════════════════════════ */

const ChevronLeftIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path d="M9 3L5 7l4 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ChevronRightIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path d="M5 3l4 4-4 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CheckIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path d="M3 7.5l3 3 5-6.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const SuccessIcon = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
    <circle cx="24" cy="24" r="22" stroke="#EBFA13" strokeWidth="1.5" />
    <path d="M15 24.5l6 6L33 18" stroke="#EBFA13" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* ═══════════════════════════════════════════════════
   TOGGLE COMPONENT
   ═══════════════════════════════════════════════════ */

function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="relative inline-flex h-[22px] w-[40px] shrink-0 cursor-pointer items-center rounded-full transition-colors duration-200"
      style={{ backgroundColor: checked ? '#EBFA13' : 'rgba(255,255,255,0.1)' }}
    >
      <span
        className="inline-block h-[16px] w-[16px] rounded-full bg-white shadow-sm transition-transform duration-200"
        style={{ transform: checked ? 'translateX(20px)' : 'translateX(3px)' }}
      />
    </button>
  );
}

/* ═══════════════════════════════════════════════════
   HELPERS
   ═══════════════════════════════════════════════════ */

function formatCurrency(amount: string, currency: string): string {
  const num = parseFloat(amount);
  if (!num) return '--';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(num);
}

/* ═══════════════════════════════════════════════════
   MAIN PAGE
   ═══════════════════════════════════════════════════ */

export default function CreateCompetitionPage() {
  const { user } = useAuth();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<FormData>(INITIAL_FORM);
  const [publishing, setPublishing] = useState(false);
  const [published, setPublished] = useState(false);

  const updateField = useCallback(<K extends keyof FormData>(key: K, value: FormData[K]) => {
    setForm(prev => ({ ...prev, [key]: value }));
  }, []);

  const canAdvance = useCallback(() => {
    switch (step) {
      case 1: return form.title.trim().length > 0 && form.type && form.description.trim().length > 10;
      case 2: return form.prizeTotal.trim().length > 0;
      case 3: return form.submissionDeadline.trim().length > 0;
      case 4: return true;
      case 5: return true;
      default: return false;
    }
  }, [step, form]);

  const handlePublish = async () => {
    setPublishing(true);
    try {
      const prizeBreakdown = [
        { place: '1st', amount: parseFloat(form.prizeBreakdown1st) || 0 },
        { place: '2nd', amount: parseFloat(form.prizeBreakdown2nd) || 0 },
        { place: '3rd', amount: parseFloat(form.prizeBreakdown3rd) || 0 },
      ].filter(p => p.amount > 0);

      const res = await fetch('/api/competitions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          creatorId: user?.id,
          title: form.title,
          type: form.type,
          description: form.description,
          location: form.location,
          discipline: form.discipline,
          prizeTotal: form.prizeTotal,
          prizeCurrency: form.prizeCurrency,
          prizeBreakdown,
          entryFee: form.entryFee,
          registrationOpens: form.registrationOpens || null,
          submissionDeadline: form.submissionDeadline,
          resultsDate: form.resultsDate || null,
          requirements: {
            file_types: form.fileTypes.split(',').map((t: string) => t.trim()).filter(Boolean),
            max_size_mb: parseInt(form.maxFileSize) || 50,
            boards: form.boardSpecs || null,
          },
          anonymized: form.anonymized,
        }),
      });

      if (!res.ok) throw new Error('Failed to create competition');

      setPublishing(false);
      setPublished(true);
    } catch (err) {
      console.error('Publish error:', err);
      setPublishing(false);
    }
  };

  /* Published success state */
  if (published) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <div className="text-center space-y-6 max-w-[420px]">
          <SuccessIcon />
          <div className="space-y-2">
            <h2 className="text-[22px] font-semibold text-white tracking-[-0.02em]">
              Competition Published
            </h2>
            <p className="text-[13px] text-white/40 leading-[1.7]">
              Your competition &ldquo;{form.title}&rdquo; has been created and is now live on the platform.
            </p>
          </div>
          <div className="flex items-center justify-center gap-3">
            <Link
              href="/client/competitions"
              className="inline-flex items-center gap-2 rounded-lg border border-white/[0.12] bg-white/[0.04] px-5 py-2.5 text-[12px] font-medium text-white/60 transition-all hover:border-white/[0.2] hover:text-white"
            >
              View All Competitions
            </Link>
            <Link
              href="/client"
              className="inline-flex items-center gap-2 rounded-lg bg-[#EBFA13] px-5 py-2.5 text-[12px] font-semibold text-black transition-all hover:bg-[#d9e812]"
            >
              Back to Dashboard
            </Link>
          </div>
        </div>
      </div>
    );
  }

  /* Input field styling */
  const inputClass = 'w-full rounded-lg border border-white/[0.08] bg-[#141414] px-4 py-2.5 text-[13px] text-white placeholder:text-white/25 outline-none transition-colors focus:border-white/[0.2]';
  const selectClass = 'w-full appearance-none rounded-lg border border-white/[0.08] bg-[#141414] px-4 py-2.5 text-[13px] text-white outline-none transition-colors focus:border-white/[0.2]';
  const labelClass = 'mb-1.5 block text-[12px] font-medium text-white/50';

  return (
    <div className="min-h-screen bg-[#0a0a0a] p-6 sm:p-8 lg:p-10">
      <div className="max-w-[720px] mx-auto">

        {/* Header */}
        <div className="mb-8">
          <Link
            href="/client/competitions"
            className="inline-flex items-center gap-1 text-[12px] text-white/30 hover:text-white/50 transition-colors mb-4"
          >
            <ChevronLeftIcon />
            Back to Competitions
          </Link>
          <p className="font-mono text-[9px] tracking-[0.22em] text-white/25 uppercase mb-2">
            New Competition
          </p>
          <h1 className="text-[22px] sm:text-[26px] font-semibold text-white tracking-[-0.02em]">
            Create Competition
          </h1>
        </div>

        {/* Step indicator */}
        <div className="mb-10">
          <div className="flex items-center justify-between mb-3">
            {STEPS.map((s, idx) => {
              const isActive = step === s.number;
              const isCompleted = step > s.number;
              return (
                <div key={s.number} className="flex items-center flex-1 last:flex-none">
                  <button
                    onClick={() => { if (isCompleted) setStep(s.number); }}
                    disabled={!isCompleted && !isActive}
                    className={`flex items-center gap-2 shrink-0 ${isCompleted ? 'cursor-pointer' : isActive ? 'cursor-default' : 'cursor-not-allowed'}`}
                  >
                    <div
                      className={`flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-semibold transition-all ${
                        isCompleted
                          ? 'bg-[#EBFA13] text-black'
                          : isActive
                          ? 'bg-white/[0.1] text-white border border-white/[0.2]'
                          : 'bg-white/[0.04] text-white/20'
                      }`}
                    >
                      {isCompleted ? <CheckIcon /> : s.number}
                    </div>
                    <span className={`hidden sm:block text-[11px] font-medium ${isActive ? 'text-white' : isCompleted ? 'text-white/50' : 'text-white/20'}`}>
                      {s.label}
                    </span>
                  </button>
                  {idx < STEPS.length - 1 && (
                    <div className={`flex-1 h-px mx-3 transition-colors ${isCompleted ? 'bg-[#EBFA13]/40' : 'bg-white/[0.06]'}`} />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Step content */}
        <div className="rounded-xl border border-white/[0.06] bg-[#111111] p-6 lg:p-8 mb-6">

          {/* ── STEP 1: Basics ── */}
          {step === 1 && (
            <div className="space-y-6">
              <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/25 mb-2">
                Step 1 -- Basic Information
              </p>

              <div>
                <label className={labelClass}>Competition Title</label>
                <input
                  type="text"
                  value={form.title}
                  onChange={e => updateField('title', e.target.value)}
                  placeholder="e.g. Future Housing Challenge 2026"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Competition Type</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {COMPETITION_TYPES.map(t => (
                    <button
                      key={t.value}
                      type="button"
                      onClick={() => updateField('type', t.value)}
                      className={`text-left rounded-xl border p-4 transition-all ${
                        form.type === t.value
                          ? 'border-[#EBFA13]/50 bg-[#EBFA13]/[0.05]'
                          : 'border-white/[0.06] bg-white/[0.02] hover:border-white/[0.12]'
                      }`}
                    >
                      <p className={`text-[13px] font-medium mb-1 ${form.type === t.value ? 'text-white' : 'text-white/60'}`}>
                        {t.label}
                      </p>
                      <p className="text-[11px] text-white/25 leading-[1.5]">{t.description}</p>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-[12px] font-medium text-white/50">Description</label>
                  <span className={`text-[11px] font-mono ${form.description.length > 1800 ? 'text-red-400/70' : 'text-white/20'}`}>
                    {form.description.length}/2000
                  </span>
                </div>
                <textarea
                  value={form.description}
                  onChange={e => { if (e.target.value.length <= 2000) updateField('description', e.target.value); }}
                  placeholder="Describe the competition brief, goals, context, and what you're looking for from participants..."
                  rows={6}
                  className={`${inputClass} resize-none leading-[1.7]`}
                />
              </div>
            </div>
          )}

          {/* ── STEP 2: Details ── */}
          {step === 2 && (
            <div className="space-y-6">
              <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/25 mb-2">
                Step 2 -- Competition Details
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className={labelClass}>Location</label>
                  <input
                    type="text"
                    value={form.location}
                    onChange={e => updateField('location', e.target.value)}
                    placeholder="e.g. London, UK"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Discipline</label>
                  <select
                    value={form.discipline}
                    onChange={e => updateField('discipline', e.target.value)}
                    className={selectClass}
                  >
                    <option value="" className="bg-[#141414]">Select discipline...</option>
                    {DISCIPLINES.map(d => (
                      <option key={d} value={d} className="bg-[#141414]">{d}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="border-t border-white/[0.06] my-2" />

              <div>
                <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/25 mb-4">
                  Prize Information
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                  <div>
                    <label className={labelClass}>Total Prize Pool</label>
                    <div className="flex gap-2">
                      <input
                        type="number"
                        min="0"
                        value={form.prizeTotal}
                        onChange={e => updateField('prizeTotal', e.target.value)}
                        placeholder="50000"
                        className={`${inputClass} flex-1`}
                      />
                      <select
                        value={form.prizeCurrency}
                        onChange={e => updateField('prizeCurrency', e.target.value)}
                        className={`${selectClass} w-[90px]`}
                      >
                        {CURRENCIES.map(c => (
                          <option key={c} value={c} className="bg-[#141414]">{c}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className={labelClass}>Entry Fee</label>
                    <input
                      type="number"
                      min="0"
                      value={form.entryFee}
                      onChange={e => updateField('entryFee', e.target.value)}
                      placeholder="0 (free entry)"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div>
                    <label className={labelClass}>1st Prize</label>
                    <input
                      type="number"
                      min="0"
                      value={form.prizeBreakdown1st}
                      onChange={e => updateField('prizeBreakdown1st', e.target.value)}
                      placeholder="25000"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>2nd Prize</label>
                    <input
                      type="number"
                      min="0"
                      value={form.prizeBreakdown2nd}
                      onChange={e => updateField('prizeBreakdown2nd', e.target.value)}
                      placeholder="15000"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>3rd Prize</label>
                    <input
                      type="number"
                      min="0"
                      value={form.prizeBreakdown3rd}
                      onChange={e => updateField('prizeBreakdown3rd', e.target.value)}
                      placeholder="10000"
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ── STEP 3: Timeline ── */}
          {step === 3 && (
            <div className="space-y-6">
              <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/25 mb-2">
                Step 3 -- Timeline
              </p>

              <div className="grid grid-cols-1 gap-5">
                <div>
                  <label className={labelClass}>Registration Opens</label>
                  <input
                    type="date"
                    value={form.registrationOpens}
                    onChange={e => updateField('registrationOpens', e.target.value)}
                    className={inputClass}
                  />
                  <p className="text-[10px] text-white/20 mt-1.5">When participants can start registering</p>
                </div>

                <div>
                  <label className={labelClass}>Submission Deadline</label>
                  <input
                    type="date"
                    value={form.submissionDeadline}
                    onChange={e => updateField('submissionDeadline', e.target.value)}
                    className={inputClass}
                  />
                  <p className="text-[10px] text-white/20 mt-1.5">Final date for entries to be submitted</p>
                </div>

                <div>
                  <label className={labelClass}>Results Announcement Date</label>
                  <input
                    type="date"
                    value={form.resultsDate}
                    onChange={e => updateField('resultsDate', e.target.value)}
                    className={inputClass}
                  />
                  <p className="text-[10px] text-white/20 mt-1.5">When winners will be announced</p>
                </div>
              </div>

              {/* Timeline visual */}
              {(form.registrationOpens || form.submissionDeadline || form.resultsDate) && (
                <div className="mt-4 rounded-xl border border-white/[0.04] bg-white/[0.02] p-5">
                  <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/25 mb-4">Timeline Preview</p>
                  <div className="flex items-center gap-0">
                    {[
                      { label: 'Registration', date: form.registrationOpens },
                      { label: 'Deadline', date: form.submissionDeadline },
                      { label: 'Results', date: form.resultsDate },
                    ].map((item, idx) => (
                      <div key={idx} className="flex items-center flex-1 last:flex-none">
                        <div className="flex flex-col items-center shrink-0">
                          <div className={`w-3 h-3 rounded-full ${item.date ? 'bg-[#EBFA13]' : 'bg-white/[0.1]'}`} />
                          <p className="text-[10px] text-white/40 mt-2 font-medium">{item.label}</p>
                          <p className="text-[9px] text-white/20 font-mono">{item.date || '--'}</p>
                        </div>
                        {idx < 2 && (
                          <div className={`flex-1 h-px mx-2 ${item.date ? 'bg-[#EBFA13]/30' : 'bg-white/[0.06]'}`} />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ── STEP 4: Requirements ── */}
          {step === 4 && (
            <div className="space-y-6">
              <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/25 mb-2">
                Step 4 -- Submission Requirements
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className={labelClass}>Accepted File Types</label>
                  <input
                    type="text"
                    value={form.fileTypes}
                    onChange={e => updateField('fileTypes', e.target.value)}
                    placeholder="PDF, DWG, JPG"
                    className={inputClass}
                  />
                  <p className="text-[10px] text-white/20 mt-1.5">Comma-separated list of file extensions</p>
                </div>
                <div>
                  <label className={labelClass}>Max File Size (MB)</label>
                  <input
                    type="number"
                    min="1"
                    value={form.maxFileSize}
                    onChange={e => updateField('maxFileSize', e.target.value)}
                    placeholder="50"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>Board Specifications</label>
                <input
                  type="text"
                  value={form.boardSpecs}
                  onChange={e => updateField('boardSpecs', e.target.value)}
                  placeholder="e.g. A1 Landscape, 2 boards max"
                  className={inputClass}
                />
                <p className="text-[10px] text-white/20 mt-1.5">Presentation board size and format requirements</p>
              </div>

              <div className="border-t border-white/[0.06] my-2" />

              <div className="flex items-center justify-between py-2">
                <div className="pr-6">
                  <h4 className="text-[13px] font-medium text-white mb-1">
                    Anonymous Submissions
                  </h4>
                  <p className="text-[11px] text-white/25 leading-[1.5]">
                    Require all entries to be anonymized with no identifying information visible to judges during review.
                  </p>
                </div>
                <Toggle
                  checked={form.anonymized}
                  onChange={v => updateField('anonymized', v)}
                />
              </div>
            </div>
          )}

          {/* ── STEP 5: Review ── */}
          {step === 5 && (
            <div className="space-y-6">
              <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/25 mb-2">
                Step 5 -- Review & Publish
              </p>

              <p className="text-[13px] text-white/40 leading-[1.7]">
                Please review all details before publishing. Your competition will go live immediately.
              </p>

              {/* Basics summary */}
              <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/25">Basics</p>
                  <button onClick={() => setStep(1)} className="text-[11px] text-[#EBFA13]/70 hover:text-[#EBFA13] transition-colors">Edit</button>
                </div>
                <div className="space-y-2">
                  <div className="flex items-start gap-4">
                    <span className="text-[11px] text-white/25 w-20 shrink-0">Title</span>
                    <span className="text-[13px] text-white/80">{form.title || '--'}</span>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="text-[11px] text-white/25 w-20 shrink-0">Type</span>
                    <span className="text-[13px] text-white/80 capitalize">{form.type || '--'}</span>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="text-[11px] text-white/25 w-20 shrink-0">Description</span>
                    <span className="text-[13px] text-white/60 line-clamp-3">{form.description || '--'}</span>
                  </div>
                </div>
              </div>

              {/* Details summary */}
              <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/25">Details</p>
                  <button onClick={() => setStep(2)} className="text-[11px] text-[#EBFA13]/70 hover:text-[#EBFA13] transition-colors">Edit</button>
                </div>
                <div className="space-y-2">
                  <div className="flex items-start gap-4">
                    <span className="text-[11px] text-white/25 w-20 shrink-0">Location</span>
                    <span className="text-[13px] text-white/80">{form.location || '--'}</span>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="text-[11px] text-white/25 w-20 shrink-0">Discipline</span>
                    <span className="text-[13px] text-white/80">{form.discipline || '--'}</span>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="text-[11px] text-white/25 w-20 shrink-0">Prize Total</span>
                    <span className="text-[13px] text-[#EBFA13]/80 font-mono">
                      {formatCurrency(form.prizeTotal, form.prizeCurrency)}
                    </span>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="text-[11px] text-white/25 w-20 shrink-0">Entry Fee</span>
                    <span className="text-[13px] text-white/80">
                      {form.entryFee && parseFloat(form.entryFee) > 0 ? formatCurrency(form.entryFee, form.prizeCurrency) : 'Free'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Timeline summary */}
              <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/25">Timeline</p>
                  <button onClick={() => setStep(3)} className="text-[11px] text-[#EBFA13]/70 hover:text-[#EBFA13] transition-colors">Edit</button>
                </div>
                <div className="space-y-2">
                  <div className="flex items-start gap-4">
                    <span className="text-[11px] text-white/25 w-20 shrink-0">Registration</span>
                    <span className="text-[13px] text-white/80">{form.registrationOpens || '--'}</span>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="text-[11px] text-white/25 w-20 shrink-0">Deadline</span>
                    <span className="text-[13px] text-white/80">{form.submissionDeadline || '--'}</span>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="text-[11px] text-white/25 w-20 shrink-0">Results</span>
                    <span className="text-[13px] text-white/80">{form.resultsDate || '--'}</span>
                  </div>
                </div>
              </div>

              {/* Requirements summary */}
              <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/25">Requirements</p>
                  <button onClick={() => setStep(4)} className="text-[11px] text-[#EBFA13]/70 hover:text-[#EBFA13] transition-colors">Edit</button>
                </div>
                <div className="space-y-2">
                  <div className="flex items-start gap-4">
                    <span className="text-[11px] text-white/25 w-20 shrink-0">File Types</span>
                    <span className="text-[13px] text-white/80">{form.fileTypes || '--'}</span>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="text-[11px] text-white/25 w-20 shrink-0">Max Size</span>
                    <span className="text-[13px] text-white/80">{form.maxFileSize ? `${form.maxFileSize} MB` : '--'}</span>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="text-[11px] text-white/25 w-20 shrink-0">Board Specs</span>
                    <span className="text-[13px] text-white/80">{form.boardSpecs || '--'}</span>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="text-[11px] text-white/25 w-20 shrink-0">Anonymized</span>
                    <span className="text-[13px] text-white/80">{form.anonymized ? 'Yes' : 'No'}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Navigation buttons */}
        <div className="flex items-center justify-between">
          <div>
            {step > 1 && (
              <button
                onClick={() => setStep(step - 1)}
                className="inline-flex items-center gap-2 rounded-lg border border-white/[0.12] bg-white/[0.04] px-5 py-2.5 text-[12px] font-medium text-white/60 transition-all hover:border-white/[0.2] hover:text-white"
              >
                <ChevronLeftIcon />
                Back
              </button>
            )}
          </div>

          <div>
            {step < 5 ? (
              <button
                onClick={() => setStep(step + 1)}
                disabled={!canAdvance()}
                className="inline-flex items-center gap-2 rounded-lg bg-[#EBFA13] px-6 py-2.5 text-[12px] font-semibold tracking-[0.04em] text-black transition-all hover:bg-[#d9e812] disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Continue
                <ChevronRightIcon />
              </button>
            ) : (
              <button
                onClick={handlePublish}
                disabled={publishing}
                className="inline-flex items-center gap-2.5 rounded-lg bg-[#EBFA13] px-7 py-3 text-[13px] font-semibold tracking-[0.04em] text-black transition-all hover:bg-[#d9e812] disabled:opacity-50"
              >
                {publishing ? (
                  <>
                    <svg className="h-3.5 w-3.5 animate-spin" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" className="opacity-20" />
                      <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                    </svg>
                    Publishing...
                  </>
                ) : (
                  <>
                    Publish Competition
                    <CheckIcon />
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
