'use client';

import React, { useEffect, useState, useRef, useCallback } from 'react';
import { useAuth } from '@/lib/auth';

/* ─── Types ─── */
interface Competition {
  id: string;
  slug: string;
  title: string;
  description: string;
  type: string;
  status: string;
  submissionDeadline: string;
  entryFee: number;
  prizeCurrency: string;
  prizeTotal: number | null;
  requirements: string | null;
  anonymized: boolean;
  eligibility: string | null;
  organizerName: string | null;
}

interface FileMeta {
  name: string;
  size: number;
  type: string;
  addedAt: string;
}

/* ─── Constants ─── */
const STEPS = [
  { num: 1, label: 'Entry Details' },
  { num: 2, label: 'Upload Files' },
  { num: 3, label: 'Review' },
  { num: 4, label: 'Confirm' },
];

const ACCEPTED_TYPES = [
  'application/pdf',
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/tiff',
];

const ACCEPTED_EXTENSIONS = '.pdf,.jpg,.jpeg,.png,.webp,.tiff,.tif';

/* ─── Helpers ─── */
function formatBytes(bytes: number): string {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
}

function formatDeadline(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function deadlineCountdown(dateStr: string): { text: string; urgent: boolean } {
  const diff = new Date(dateStr).getTime() - Date.now();
  if (diff <= 0) return { text: 'Deadline passed', urgent: true };
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  if (days > 7) return { text: `${days} days remaining`, urgent: false };
  if (days > 0) return { text: `${days}d ${hours}h remaining`, urgent: days <= 3 };
  const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  return { text: `${hours}h ${mins}m remaining`, urgent: true };
}

function fileTypeLabel(type: string): string {
  if (type === 'application/pdf') return 'PDF';
  if (type.startsWith('image/')) return type.replace('image/', '').toUpperCase();
  return 'FILE';
}

/* ─── Inline SVG Icons ─── */
const ChevronLeftIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="15 18 9 12 15 6" />
  </svg>
);

const ChevronRightIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

const UploadCloudIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-white/40">
    <path d="M16 16l-4-4-4 4" />
    <path d="M12 12v9" />
    <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3" />
    <path d="M16 16l-4-4-4 4" />
  </svg>
);

const TrashIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
  </svg>
);

const FileIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
  </svg>
);

const CheckCircleIcon = ({ className }: { className?: string }) => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </svg>
);

const ClockIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
    <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
  </svg>
);

const ShieldIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);

const AlertIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="8" x2="12" y2="12" />
    <line x1="12" y1="16" x2="12.01" y2="16" />
  </svg>
);

/* ─── Step Indicator ─── */
function StepIndicator({ currentStep }: { currentStep: number }) {
  return (
    <div className="flex items-center justify-center gap-0 mb-10">
      {STEPS.map((step, i) => {
        const isActive = step.num === currentStep;
        const isCompleted = step.num < currentStep;
        const isPending = step.num > currentStep;

        return (
          <React.Fragment key={step.num}>
            {/* Connector line before (not for first) */}
            {i > 0 && (
              <div
                className={`h-px w-10 sm:w-16 transition-colors duration-300 ${
                  isCompleted || isActive ? 'bg-green-500/50' : 'bg-white/[0.08]'
                }`}
              />
            )}

            {/* Step circle + label */}
            <div className="flex flex-col items-center gap-1.5">
              <div
                className={`flex items-center justify-center w-8 h-8 rounded-full text-[11px] font-semibold transition-all duration-300 ${
                  isActive
                    ? 'bg-[#FFFFFF] text-black ring-4 ring-[#FFFFFF]/20'
                    : isCompleted
                    ? 'bg-green-500 text-white'
                    : 'bg-white/[0.06] text-white/45 border border-white/[0.12]'
                }`}
              >
                {isCompleted ? (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                ) : (
                  step.num
                )}
              </div>
              <span
                className={`text-[9px] font-medium tracking-[0.04em] whitespace-nowrap transition-colors duration-300 ${
                  isActive
                    ? 'text-[#FFFFFF]'
                    : isCompleted
                    ? 'text-green-400/60'
                    : 'text-white/40'
                }`}
              >
                {step.label}
              </span>
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
}

/* ─── Competition Sidebar ─── */
function CompetitionSidebar({ competition }: { competition: Competition }) {
  const countdown = deadlineCountdown(competition.submissionDeadline);

  return (
    <div className="rounded-xl border border-white/[0.10] bg-[#111111] p-5 space-y-5">
      {/* Title */}
      <div>
        <p className="font-mono text-[9px] tracking-[0.22em] text-white/45 uppercase mb-2">
          Competition
        </p>
        <h3 className="text-[15px] font-semibold text-white leading-[1.35] tracking-[-0.01em]">
          {competition.title}
        </h3>
        {competition.organizerName && (
          <p className="text-[11px] text-white/50 font-light mt-1">
            by {competition.organizerName}
          </p>
        )}
      </div>

      {/* Deadline */}
      <div className="rounded-lg bg-white/[0.03] border border-white/[0.12] p-3">
        <div className="flex items-center gap-2 mb-1.5">
          <ClockIcon />
          <span className="font-mono text-[9px] tracking-[0.18em] text-white/45 uppercase">
            Deadline
          </span>
        </div>
        <p className="text-[12px] text-white/80 font-light mb-1">
          {formatDeadline(competition.submissionDeadline)}
        </p>
        <p className={`text-[11px] font-semibold ${countdown.urgent ? 'text-red-400' : 'text-[#FFFFFF]/80'}`}>
          {countdown.text}
        </p>
      </div>

      {/* Requirements */}
      {competition.requirements && (
        <div>
          <p className="font-mono text-[9px] tracking-[0.18em] text-white/45 uppercase mb-2">
            Requirements
          </p>
          <p className="text-[11px] text-white/60 font-light leading-[1.6]">
            {competition.requirements}
          </p>
        </div>
      )}

      {/* Eligibility */}
      {competition.eligibility && (
        <div>
          <p className="font-mono text-[9px] tracking-[0.18em] text-white/45 uppercase mb-2">
            Eligibility
          </p>
          <p className="text-[11px] text-white/60 font-light leading-[1.6]">
            {competition.eligibility}
          </p>
        </div>
      )}

      {/* Entry fee */}
      <div className="flex items-center justify-between pt-3 border-t border-white/[0.10]">
        <span className="text-[11px] text-white/50">Entry fee</span>
        <span className="text-[12px] font-medium text-white/85">
          {competition.entryFee > 0
            ? `${competition.prizeCurrency} ${competition.entryFee}`
            : 'Free'}
        </span>
      </div>

      {/* Anonymization notice */}
      {competition.anonymized && (
        <div className="flex items-start gap-2 rounded-lg bg-[#FFFFFF]/[0.05] border border-[#FFFFFF]/[0.1] p-3">
          <ShieldIcon />
          <p className="text-[10px] text-[#FFFFFF]/60 leading-[1.5]">
            This competition uses anonymous judging. Your identity will be hidden from the review panel.
          </p>
        </div>
      )}
    </div>
  );
}

/* ─── Loading Skeleton ─── */
function PageSkeleton() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] p-6 sm:p-8 lg:p-10 animate-pulse">
      <div className="max-w-[1100px] mx-auto">
        <div className="h-4 w-32 bg-white/[0.04] rounded mb-8" />
        <div className="flex justify-center gap-4 mb-10">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-white/[0.06]" />
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-8">
          <div className="rounded-xl border border-white/[0.10] bg-[#111111] h-[400px]" />
          <div className="rounded-xl border border-white/[0.10] bg-[#111111] h-[300px]" />
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   STEP 1: Entry Details
═══════════════════════════════════════════════════ */
function Step1EntryDetails({
  title,
  setTitle,
  description,
  setDescription,
}: {
  title: string;
  setTitle: (v: string) => void;
  description: string;
  setDescription: (v: string) => void;
}) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-[18px] font-semibold text-white tracking-[-0.01em] mb-1">
          Entry Details
        </h2>
        <p className="text-[12px] text-white/50 font-light">
          Provide a title and description for your submission
        </p>
      </div>

      {/* Title */}
      <div>
        <label className="block font-mono text-[9px] tracking-[0.18em] text-white/50 uppercase mb-2">
          Entry Title
        </label>
        <input
          type="text"
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="Give your entry a descriptive title..."
          maxLength={200}
          className="w-full bg-[#0a0a0a] border border-white/[0.12] rounded-lg px-4 py-3 text-[14px] text-white placeholder:text-white/40 focus:outline-none focus:border-[#FFFFFF]/40 focus:ring-1 focus:ring-[#FFFFFF]/20 transition-all"
        />
        <p className="text-[10px] text-white/30 mt-1.5 text-right">
          {title.length}/200
        </p>
      </div>

      {/* Description */}
      <div>
        <label className="block font-mono text-[9px] tracking-[0.18em] text-white/50 uppercase mb-2">
          Description
        </label>
        <textarea
          value={description}
          onChange={e => setDescription(e.target.value)}
          placeholder="What makes your design unique? Describe your concept, approach, and key design decisions..."
          rows={8}
          maxLength={5000}
          className="w-full bg-[#0a0a0a] border border-white/[0.12] rounded-lg px-4 py-3 text-[14px] text-white placeholder:text-white/40 focus:outline-none focus:border-[#FFFFFF]/40 focus:ring-1 focus:ring-[#FFFFFF]/20 transition-all resize-y leading-[1.6]"
        />
        <p className="text-[10px] text-white/30 mt-1.5 text-right">
          {description.length}/5000
        </p>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   STEP 2: Upload Files
═══════════════════════════════════════════════════ */
function Step2UploadFiles({
  files,
  setFiles,
}: {
  files: FileMeta[];
  setFiles: (v: FileMeta[]) => void;
}) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);

  const handleFiles = useCallback(
    (fileList: FileList) => {
      const newFiles: FileMeta[] = [];
      for (let i = 0; i < fileList.length; i++) {
        const f = fileList[i];
        if (!ACCEPTED_TYPES.includes(f.type)) continue;
        // Prevent duplicates by name
        if (files.some(existing => existing.name === f.name && existing.size === f.size)) continue;
        newFiles.push({
          name: f.name,
          size: f.size,
          type: f.type,
          addedAt: new Date().toISOString(),
        });
      }
      if (newFiles.length > 0) {
        setFiles([...files, ...newFiles]);
      }
    },
    [files, setFiles]
  );

  const removeFile = (index: number) => {
    setFiles(files.filter((_, i) => i !== index));
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-[18px] font-semibold text-white tracking-[-0.01em] mb-1">
          Upload Files
        </h2>
        <p className="text-[12px] text-white/50 font-light">
          Add PDFs and images for your submission. Accepted formats: PDF, JPEG, PNG, WebP, TIFF.
        </p>
      </div>

      {/* Drop zone */}
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={() => fileInputRef.current?.click()}
        className={`relative flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed bg-[#111] py-14 px-6 cursor-pointer transition-all duration-200 ${
          dragOver
            ? 'border-[#FFFFFF]/50 bg-[#FFFFFF]/[0.03]'
            : 'border-white/[0.12] hover:border-[#FFFFFF]/30 hover:bg-white/[0.015]'
        }`}
      >
        <UploadCloudIcon />
        <div className="text-center">
          <p className="text-[13px] text-white/70 font-medium mb-1">
            Drag files here or click to browse
          </p>
          <p className="text-[10px] text-white/40 font-light">
            PDF, JPEG, PNG, WebP, TIFF
          </p>
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept={ACCEPTED_EXTENSIONS}
          multiple
          onChange={e => {
            if (e.target.files) handleFiles(e.target.files);
            e.target.value = '';
          }}
          className="hidden"
        />
      </div>

      {/* File list */}
      {files.length > 0 && (
        <div className="space-y-0 rounded-xl border border-white/[0.10] overflow-hidden">
          <div className="px-4 py-2.5 bg-white/[0.02] border-b border-white/[0.12]">
            <span className="font-mono text-[9px] tracking-[0.18em] text-white/45 uppercase">
              {files.length} file{files.length !== 1 ? 's' : ''} selected
            </span>
          </div>
          {files.map((file, i) => (
            <div
              key={`${file.name}-${i}`}
              className="flex items-center gap-3 px-4 py-3 border-b border-white/[0.12] last:border-b-0 hover:bg-white/[0.015] transition-colors"
            >
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-white/[0.04] shrink-0">
                <FileIcon />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[12px] text-white/85 font-medium truncate">
                  {file.name}
                </p>
                <p className="text-[10px] text-white/45 font-light">
                  {formatBytes(file.size)} -- {fileTypeLabel(file.type)}
                </p>
              </div>
              <button
                onClick={() => removeFile(i)}
                className="flex items-center justify-center w-7 h-7 rounded-md bg-transparent hover:bg-red-500/15 text-white/40 hover:text-red-400 transition-all"
                title="Remove file"
              >
                <TrashIcon />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Empty hint */}
      {files.length === 0 && (
        <div className="flex items-start gap-2 px-1">
          <AlertIcon />
          <p className="text-[11px] text-white/45 leading-[1.5]">
            No files selected yet. You need at least one file to submit your entry.
          </p>
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   STEP 3: Review
═══════════════════════════════════════════════════ */
function Step3Review({
  competition,
  title,
  description,
  files,
}: {
  competition: Competition;
  title: string;
  description: string;
  files: FileMeta[];
}) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-[18px] font-semibold text-white tracking-[-0.01em] mb-1">
          Review Submission
        </h2>
        <p className="text-[12px] text-white/50 font-light">
          Double-check everything before confirming
        </p>
      </div>

      {/* Summary card */}
      <div className="rounded-xl border border-white/[0.10] bg-[#111111] divide-y divide-white/[0.04]">
        {/* Competition */}
        <div className="px-5 py-4">
          <p className="font-mono text-[9px] tracking-[0.18em] text-white/45 uppercase mb-1.5">
            Competition
          </p>
          <p className="text-[14px] text-white/90 font-medium">{competition.title}</p>
        </div>

        {/* Entry title */}
        <div className="px-5 py-4">
          <p className="font-mono text-[9px] tracking-[0.18em] text-white/45 uppercase mb-1.5">
            Entry Title
          </p>
          <p className="text-[14px] text-white/90 font-medium">{title || '--'}</p>
        </div>

        {/* Description */}
        <div className="px-5 py-4">
          <p className="font-mono text-[9px] tracking-[0.18em] text-white/45 uppercase mb-1.5">
            Description
          </p>
          <p className="text-[12px] text-white/70 font-light leading-[1.6] line-clamp-6">
            {description || '--'}
          </p>
        </div>

        {/* Files */}
        <div className="px-5 py-4">
          <p className="font-mono text-[9px] tracking-[0.18em] text-white/45 uppercase mb-1.5">
            Files
          </p>
          <p className="text-[13px] text-white/80">
            {files.length} file{files.length !== 1 ? 's' : ''} attached
          </p>
          {files.length > 0 && (
            <div className="mt-2 space-y-1">
              {files.map((f, i) => (
                <div key={i} className="flex items-center gap-2 text-[11px] text-white/50">
                  <FileIcon />
                  <span className="truncate">{f.name}</span>
                  <span className="shrink-0">({formatBytes(f.size)})</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Rules reminder */}
      <div className="rounded-xl border border-white/[0.10] bg-[#111111] p-5 space-y-3">
        <p className="font-mono text-[9px] tracking-[0.18em] text-white/45 uppercase">
          Submission Rules
        </p>
        <ul className="space-y-2.5">
          {competition.anonymized && (
            <li className="flex items-start gap-2">
              <ShieldIcon />
              <span className="text-[11px] text-white/60 leading-[1.5]">
                Anonymous judging is enabled. Do not include your name, firm, or any identifying
                marks in your submission files.
              </span>
            </li>
          )}
          <li className="flex items-start gap-2">
            <ClockIcon />
            <span className="text-[11px] text-white/60 leading-[1.5]">
              Deadline: {formatDeadline(competition.submissionDeadline)}. Late submissions will
              not be accepted.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <AlertIcon />
            <span className="text-[11px] text-white/60 leading-[1.5]">
              By submitting, you confirm this is original work and you have the rights to all
              included materials.
            </span>
          </li>
        </ul>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   STEP 4: Confirm
═══════════════════════════════════════════════════ */
function Step4Confirm({
  submitting,
  onSubmit,
}: {
  submitting: boolean;
  onSubmit: () => void;
}) {
  return (
    <div className="flex flex-col items-center text-center py-6 space-y-6">
      <div className="w-16 h-16 rounded-full bg-[#FFFFFF]/10 flex items-center justify-center">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 2L11 13" />
          <path d="M22 2L15 22L11 13L2 9L22 2Z" />
        </svg>
      </div>

      <div>
        <h2 className="text-[20px] font-semibold text-white tracking-[-0.01em] mb-2">
          Ready to Submit
        </h2>
        <p className="text-[13px] text-white/55 font-light max-w-md leading-[1.6]">
          Once submitted, your entry will be locked for review. You will receive an anonymous
          submission code that you can use to track your entry status.
        </p>
      </div>

      <button
        onClick={onSubmit}
        disabled={submitting}
        className={`inline-flex items-center gap-2 rounded-lg px-8 py-3.5 text-[13px] font-semibold tracking-[0.04em] transition-all duration-200 ${
          submitting
            ? 'bg-[#FFFFFF]/40 text-black/50 cursor-not-allowed'
            : 'bg-[#FFFFFF] hover:bg-[#d4e211] text-black hover:shadow-[0_0_30px_rgba(255,255,255,0.15)]'
        }`}
      >
        {submitting ? (
          <>
            <svg className="animate-spin" width="14" height="14" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeDasharray="31.4 31.4" strokeLinecap="round" />
            </svg>
            Submitting...
          </>
        ) : (
          'Submit Entry'
        )}
      </button>

      <p className="text-[10px] text-white/30">
        This action cannot be undone
      </p>
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   SUCCESS SCREEN
═══════════════════════════════════════════════════ */
function SuccessScreen({ anonymousCode }: { anonymousCode: string }) {
  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center p-6">
      <div className="max-w-md w-full text-center space-y-8">
        <div className="flex justify-center">
          <CheckCircleIcon className="text-green-400" />
        </div>

        <div>
          <h1 className="text-[24px] font-semibold text-white tracking-[-0.02em] mb-2">
            Entry Submitted
          </h1>
          <p className="text-[13px] text-white/55 font-light leading-[1.6]">
            Your submission has been received and is now under review. You can track its status
            from the submissions dashboard.
          </p>
        </div>

        {/* Anonymous code */}
        <div className="rounded-xl border border-white/[0.10] bg-[#111111] p-6">
          <p className="font-mono text-[9px] tracking-[0.22em] text-white/45 uppercase mb-3">
            Anonymous Submission Code
          </p>
          <div className="bg-[#0a0a0a] rounded-lg border border-white/[0.10] px-5 py-4">
            <p className="font-mono text-[18px] text-[#FFFFFF] tracking-[0.15em] select-all">
              {anonymousCode}
            </p>
          </div>
          <p className="text-[10px] text-white/40 mt-2">
            Save this code. It identifies your entry during anonymous review.
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href="/dashboard/submissions"
            className="inline-flex items-center gap-2 rounded-lg bg-[#FFFFFF] hover:bg-[#d4e211] text-black text-[12px] font-semibold tracking-[0.04em] px-6 py-2.5 transition-all duration-200"
          >
            View Submissions
            <ChevronRightIcon />
          </a>
          <a
            href="/dashboard/competitions"
            className="inline-flex items-center gap-2 rounded-lg bg-white/[0.06] hover:bg-white/[0.1] text-white/80 hover:text-white/90 text-[12px] font-medium px-6 py-2.5 transition-all duration-200"
          >
            Back to Competitions
          </a>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   MAIN PAGE
═══════════════════════════════════════════════════ */
export default function CompetitionSubmitPage() {
  const { user, loading: authLoading } = useAuth();
  const [competition, setCompetition] = useState<Competition | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [competitionId, setCompetitionId] = useState<string | null>(null);

  // Form state
  const [currentStep, setCurrentStep] = useState(1);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [files, setFiles] = useState<FileMeta[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [anonymousCode, setAnonymousCode] = useState('');

  // Extract competition ID from URL
  useEffect(() => {
    const segments = window.location.pathname.split('/');
    // URL pattern: /dashboard/competitions/[id]/submit
    const submitIdx = segments.indexOf('submit');
    if (submitIdx > 0) {
      setCompetitionId(segments[submitIdx - 1]);
    }
  }, []);

  // Fetch competition
  useEffect(() => {
    if (!competitionId) return;

    fetch('/api/competitions')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch competitions');
        return res.json();
      })
      .then((data: Competition[]) => {
        const found = data.find((c: Competition) => c.id === competitionId);
        if (!found) {
          setError('Competition not found');
        } else {
          setCompetition(found);
        }
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to load competition data');
        setLoading(false);
      });
  }, [competitionId]);

  // Step navigation
  const canProceed = (step: number): boolean => {
    switch (step) {
      case 1:
        return title.trim().length > 0 && description.trim().length > 0;
      case 2:
        return files.length > 0;
      case 3:
        return true;
      default:
        return false;
    }
  };

  const nextStep = () => {
    if (currentStep < 4 && canProceed(currentStep)) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  // Submit handler
  const handleSubmit = async () => {
    if (!user || !competition) return;
    setSubmitting(true);

    try {
      // 1. Create draft submission via POST
      const createRes = await fetch('/api/submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user.id,
          competitionId: competition.id,
          title,
          description,
        }),
      });

      if (!createRes.ok) {
        throw new Error('Failed to create submission');
      }

      const submission = await createRes.json();

      // 2. Update with files and change status to submitted via PUT
      const updateRes = await fetch(`/api/submissions/${submission.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          files: JSON.stringify(files),
          status: 'submitted',
        }),
      });

      if (!updateRes.ok) {
        throw new Error('Failed to submit entry');
      }

      const updated = await updateRes.json();
      setAnonymousCode(updated.anonymousCode || submission.anonymousCode || submission.id);
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Submission failed. Please try again.');
      setSubmitting(false);
    }
  };

  // ─── Render states ───

  if (authLoading || loading) {
    return <PageSkeleton />;
  }

  if (submitted) {
    return <SuccessScreen anonymousCode={anonymousCode} />;
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center p-6">
        <div className="max-w-sm w-full text-center space-y-5">
          <div className="w-14 h-14 mx-auto rounded-full border border-red-500/20 flex items-center justify-center">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-red-400">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
          </div>
          <div>
            <h2 className="text-[16px] font-semibold text-white mb-1">Something went wrong</h2>
            <p className="text-[12px] text-white/55 font-light">{error}</p>
          </div>
          <a
            href="/dashboard/competitions"
            className="inline-flex items-center gap-2 rounded-lg bg-white/[0.06] hover:bg-white/[0.1] text-white/80 hover:text-white/90 text-[12px] font-medium px-5 py-2.5 transition-all"
          >
            <ChevronLeftIcon />
            Back to Competitions
          </a>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center p-6">
        <div className="text-center space-y-4">
          <p className="text-[14px] text-white/70">You must be signed in to submit an entry.</p>
          <a
            href="/auth/signin"
            className="inline-flex items-center gap-2 rounded-lg bg-[#FFFFFF] hover:bg-[#d4e211] text-black text-[12px] font-semibold px-5 py-2.5 transition-all"
          >
            Sign In
          </a>
        </div>
      </div>
    );
  }

  if (!competition) {
    return <PageSkeleton />;
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] p-6 sm:p-8 lg:p-10">
      <div className="max-w-[1100px] mx-auto">

        {/* Back link */}
        <a
          href="/dashboard/competitions"
          className="inline-flex items-center gap-1.5 text-[11px] text-white/50 hover:text-white/80 font-medium mb-8 transition-colors"
        >
          <ChevronLeftIcon />
          Back to Competitions
        </a>

        {/* Step indicator */}
        <StepIndicator currentStep={currentStep} />

        {/* Main layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-8">

          {/* Content area */}
          <div className="rounded-xl border border-white/[0.10] bg-[#111111] p-6 sm:p-8">
            {currentStep === 1 && (
              <Step1EntryDetails
                title={title}
                setTitle={setTitle}
                description={description}
                setDescription={setDescription}
              />
            )}
            {currentStep === 2 && (
              <Step2UploadFiles files={files} setFiles={setFiles} />
            )}
            {currentStep === 3 && (
              <Step3Review
                competition={competition}
                title={title}
                description={description}
                files={files}
              />
            )}
            {currentStep === 4 && (
              <Step4Confirm submitting={submitting} onSubmit={handleSubmit} />
            )}

            {/* Navigation (not shown on step 4) */}
            {currentStep < 4 && (
              <div className="flex items-center justify-between mt-10 pt-6 border-t border-white/[0.10]">
                <button
                  onClick={prevStep}
                  disabled={currentStep === 1}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-5 py-2.5 text-[12px] font-medium transition-all duration-200 ${
                    currentStep === 1
                      ? 'text-white/30 cursor-not-allowed'
                      : 'bg-white/[0.06] hover:bg-white/[0.1] text-white/80 hover:text-white/90'
                  }`}
                >
                  <ChevronLeftIcon />
                  Previous
                </button>

                <button
                  onClick={nextStep}
                  disabled={!canProceed(currentStep)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-6 py-2.5 text-[12px] font-semibold tracking-[0.04em] transition-all duration-200 ${
                    canProceed(currentStep)
                      ? 'bg-[#FFFFFF] hover:bg-[#d4e211] text-black'
                      : 'bg-white/[0.06] text-white/40 cursor-not-allowed'
                  }`}
                >
                  {currentStep === 3 ? 'Proceed to Confirm' : 'Continue'}
                  <ChevronRightIcon />
                </button>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="hidden lg:block">
            <div className="sticky top-8">
              <CompetitionSidebar competition={competition} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
