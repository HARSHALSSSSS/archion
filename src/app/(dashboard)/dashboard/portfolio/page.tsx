'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { useAuth } from '@/lib/auth';

/* ─── Types ─── */
interface PortfolioImage {
  url: string;
  caption?: string;
  isCover?: boolean;
}

interface PortfolioProject {
  id: string;
  title: string;
  description: string | null;
  yearCompleted: number | null;
  location: string | null;
  typology: string | null;
  scale: string | null;
  areaSqm: number | null;
  materials: string | null;
  status: string;
  images: string | null;
  sortOrder: number;
}

/* ─── Config ─── */
const TYPOLOGY_OPTIONS = [
  'Residential', 'Commercial', 'Cultural', 'Educational', 'Healthcare',
  'Hospitality', 'Industrial', 'Infrastructure', 'Interior', 'Landscape',
  'Mixed-Use', 'Religious', 'Sports', 'Transport', 'Urban Design', 'Other',
];

const SCALE_OPTIONS = [
  'XS (< 100 sqm)', 'S (100-500 sqm)', 'M (500-2000 sqm)',
  'L (2000-10000 sqm)', 'XL (> 10000 sqm)',
];

/* ─── Helpers ─── */
function parseImages(imagesStr: string | null): PortfolioImage[] {
  if (!imagesStr) return [];
  try {
    const parsed = JSON.parse(imagesStr);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function getCoverImage(imagesStr: string | null): string | null {
  const images = parseImages(imagesStr);
  const cover = images.find(i => i.isCover);
  return cover?.url || images[0]?.url || null;
}

/* ─── Icons ─── */
const PlusIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const EditIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>
);

const CloseIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const LocationIcon = () => (
  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white/45 shrink-0">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const ImagePlaceholderIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" className="text-white/25">
    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
    <circle cx="8.5" cy="8.5" r="1.5" />
    <polyline points="21 15 16 10 5 21" />
  </svg>
);

const EmptyPortfolioIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" className="text-white/30">
    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
    <line x1="12" y1="11" x2="12" y2="17" /><line x1="9" y1="14" x2="15" y2="14" />
  </svg>
);

/* ─── Skeleton ─── */
const CardSkeleton = () => (
  <div className="rounded-xl border border-white/[0.10] bg-[#111111] overflow-hidden animate-pulse">
    <div className="w-full aspect-[4/3] bg-white/[0.04]" />
    <div className="p-4 space-y-2.5">
      <div className="flex items-center gap-2">
        <div className="h-4 w-16 bg-white/[0.06] rounded-full" />
        <div className="h-3 w-12 bg-white/[0.04] rounded" />
      </div>
      <div className="h-4 bg-white/[0.06] rounded w-3/4" />
      <div className="h-3 bg-white/[0.04] rounded w-full" />
      <div className="h-3 bg-white/[0.04] rounded w-1/2" />
    </div>
  </div>
);

/* ═══════════════════════════════════════════════════
   PROJECT CARD
═══════════════════════════════════════════════════ */
const ProjectCard = ({ project, onEdit }: { project: PortfolioProject; onEdit: () => void }) => {
  const coverUrl = getCoverImage(project.images);

  return (
    <div className="group relative flex flex-col rounded-xl border border-white/[0.10] bg-[#111111] overflow-hidden transition-all duration-300 hover:border-white/[0.14] hover:bg-[#141414]">
      {/* Cover image */}
      <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#0a0a0a]">
        {coverUrl ? (
          <img
            src={coverUrl}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <ImagePlaceholderIcon />
          </div>
        )}

        {/* Edit button overlay */}
        <button
          onClick={onEdit}
          className="absolute top-2.5 right-2.5 flex items-center justify-center w-8 h-8 rounded-lg bg-black/60 backdrop-blur-sm border border-white/10 text-white/80 hover:text-white hover:bg-black/80 opacity-0 group-hover:opacity-100 transition-all duration-200"
          title="Edit project"
        >
          <EditIcon />
        </button>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4">
        {/* Badges row */}
        <div className="flex items-center gap-2 mb-2">
          {project.typology && (
            <span className="inline-flex items-center rounded-full border border-[#FFFFFF]/25 bg-[#FFFFFF]/10 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.1em] text-[#FFFFFF]/80">
              {project.typology}
            </span>
          )}
          {project.yearCompleted && (
            <span className="text-[11px] font-mono text-white/45">{project.yearCompleted}</span>
          )}
        </div>

        {/* Title */}
        <h3 className="text-[15px] font-semibold text-white leading-[1.3] tracking-[-0.01em] mb-1.5">
          {project.title}
        </h3>

        {/* Location */}
        {project.location && (
          <div className="flex items-center gap-1 mb-2">
            <LocationIcon />
            <span className="text-[11px] text-white/50 font-light">{project.location}</span>
          </div>
        )}

        {/* Description */}
        {project.description && (
          <p className="text-[12px] text-white/50 font-light leading-[1.6] line-clamp-2">
            {project.description}
          </p>
        )}
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════════════
   ADD/EDIT PROJECT MODAL
═══════════════════════════════════════════════════ */
interface ModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: Record<string, string>) => Promise<void>;
  submitting: boolean;
  initialData?: Record<string, string>;
}

const EMPTY_FORM = { title: '', description: '', yearCompleted: '', location: '', typology: '', scale: '', areaSqm: '', materials: '' };

const AddProjectModal = ({ open, onClose, onSubmit, submitting, initialData }: ModalProps) => {
  const [form, setForm] = useState(EMPTY_FORM);

  useEffect(() => {
    if (open) setForm(initialData || EMPTY_FORM);
  }, [open, initialData]);

  const handleChange = (field: string, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit(form);
    setForm(EMPTY_FORM);
  };

  const isEditing = !!initialData;

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="relative w-full max-w-[540px] max-h-[90vh] mx-4 rounded-xl border border-white/[0.12] bg-[#111111] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.10]">
          <div>
            <h2 className="text-[15px] font-semibold text-white">{isEditing ? 'Edit Project' : 'Add Project'}</h2>
            <p className="text-[11px] text-white/50 font-light mt-0.5">{isEditing ? 'Update your project details' : 'Add a new project to your portfolio'}</p>
          </div>
          <button
            onClick={onClose}
            className="flex items-center justify-center w-8 h-8 rounded-lg hover:bg-white/[0.06] text-white/60 hover:text-white/90 transition-all"
          >
            <CloseIcon />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {/* Title */}
          <div>
            <label className="font-mono text-[9px] tracking-[0.22em] text-white/45 uppercase block mb-1.5">
              Project Title *
            </label>
            <input
              type="text"
              required
              value={form.title}
              onChange={e => handleChange('title', e.target.value)}
              placeholder="e.g. Skyline Residence"
              className="w-full bg-[#141414] border border-white/[0.12] rounded-lg px-3 py-2.5 text-[13px] text-white placeholder:text-white/40 focus:outline-none focus:border-white/[0.2] transition-colors"
            />
          </div>

          {/* Description */}
          <div>
            <label className="font-mono text-[9px] tracking-[0.22em] text-white/45 uppercase block mb-1.5">
              Description
            </label>
            <textarea
              value={form.description}
              onChange={e => handleChange('description', e.target.value)}
              placeholder="Brief project description..."
              rows={3}
              className="w-full bg-[#141414] border border-white/[0.12] rounded-lg px-3 py-2.5 text-[13px] text-white placeholder:text-white/40 focus:outline-none focus:border-white/[0.2] transition-colors resize-none"
            />
          </div>

          {/* Row: Year + Location */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-mono text-[9px] tracking-[0.22em] text-white/45 uppercase block mb-1.5">
                Year Completed
              </label>
              <input
                type="number"
                min="1900"
                max="2099"
                value={form.yearCompleted}
                onChange={e => handleChange('yearCompleted', e.target.value)}
                placeholder="2024"
                className="w-full bg-[#141414] border border-white/[0.12] rounded-lg px-3 py-2.5 text-[13px] text-white placeholder:text-white/40 focus:outline-none focus:border-white/[0.2] transition-colors"
              />
            </div>
            <div>
              <label className="font-mono text-[9px] tracking-[0.22em] text-white/45 uppercase block mb-1.5">
                Location
              </label>
              <input
                type="text"
                value={form.location}
                onChange={e => handleChange('location', e.target.value)}
                placeholder="City, Country"
                className="w-full bg-[#141414] border border-white/[0.12] rounded-lg px-3 py-2.5 text-[13px] text-white placeholder:text-white/40 focus:outline-none focus:border-white/[0.2] transition-colors"
              />
            </div>
          </div>

          {/* Row: Typology + Scale */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-mono text-[9px] tracking-[0.22em] text-white/45 uppercase block mb-1.5">
                Typology
              </label>
              <select
                value={form.typology}
                onChange={e => handleChange('typology', e.target.value)}
                className="w-full bg-[#141414] border border-white/[0.12] rounded-lg px-3 py-2.5 text-[13px] text-white focus:outline-none focus:border-white/[0.2] transition-colors appearance-none cursor-pointer"
              >
                <option value="" className="bg-[#141414]">Select typology</option>
                {TYPOLOGY_OPTIONS.map(t => (
                  <option key={t} value={t} className="bg-[#141414]">{t}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="font-mono text-[9px] tracking-[0.22em] text-white/45 uppercase block mb-1.5">
                Scale
              </label>
              <select
                value={form.scale}
                onChange={e => handleChange('scale', e.target.value)}
                className="w-full bg-[#141414] border border-white/[0.12] rounded-lg px-3 py-2.5 text-[13px] text-white focus:outline-none focus:border-white/[0.2] transition-colors appearance-none cursor-pointer"
              >
                <option value="" className="bg-[#141414]">Select scale</option>
                {SCALE_OPTIONS.map(s => (
                  <option key={s} value={s} className="bg-[#141414]">{s}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Row: Area + Materials */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-mono text-[9px] tracking-[0.22em] text-white/45 uppercase block mb-1.5">
                Area (sqm)
              </label>
              <input
                type="number"
                min="0"
                value={form.areaSqm}
                onChange={e => handleChange('areaSqm', e.target.value)}
                placeholder="e.g. 450"
                className="w-full bg-[#141414] border border-white/[0.12] rounded-lg px-3 py-2.5 text-[13px] text-white placeholder:text-white/40 focus:outline-none focus:border-white/[0.2] transition-colors"
              />
            </div>
            <div>
              <label className="font-mono text-[9px] tracking-[0.22em] text-white/45 uppercase block mb-1.5">
                Materials
              </label>
              <input
                type="text"
                value={form.materials}
                onChange={e => handleChange('materials', e.target.value)}
                placeholder="e.g. Concrete, Glass"
                className="w-full bg-[#141414] border border-white/[0.12] rounded-lg px-3 py-2.5 text-[13px] text-white placeholder:text-white/40 focus:outline-none focus:border-white/[0.2] transition-colors"
              />
            </div>
          </div>
        </form>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-white/[0.10]">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-[12px] font-medium text-white/70 hover:text-white/90 hover:bg-white/[0.06] transition-all"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting}
            onClick={handleSubmit}
            className="px-5 py-2 rounded-lg bg-[#FFFFFF] hover:bg-[#d4e211] text-black text-[12px] font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {submitting ? (
              <>
                <svg className="animate-spin h-3.5 w-3.5" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" className="opacity-25" />
                  <path d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" fill="currentColor" className="opacity-75" />
                </svg>
                Saving...
              </>
            ) : (
              isEditing ? 'Save Changes' : 'Add Project'
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════════════
   MAIN PAGE
═══════════════════════════════════════════════════ */
export default function DashboardPortfolioPage() {
  const { user } = useAuth();
  const [projects, setProjects] = useState<PortfolioProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const fetchProjects = useCallback(() => {
    if (!user?.id) return;
    fetch(`/api/portfolio?userId=${user.id}`)
      .then(res => res.json())
      .then(data => {
        setProjects(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [user?.id]);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  const handleAddProject = async (data: Record<string, string>) => {
    if (!user?.id) return;
    setSubmitting(true);
    try {
      const res = await fetch('/api/portfolio', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.id, ...data }),
      });
      if (res.ok) {
        setModalOpen(false);
        fetchProjects();
      }
    } catch {
      // silently fail
    } finally {
      setSubmitting(false);
    }
  };

  const [editingProject, setEditingProject] = useState<PortfolioProject | null>(null);

  const handleEditProject = (projectId: string) => {
    const project = projects.find(p => p.id === projectId);
    if (project) {
      setEditingProject(project);
      setModalOpen(true);
    }
  };

  const handleUpdateProject = async (data: Record<string, string>) => {
    if (!user?.id || !editingProject) return;
    setSubmitting(true);
    try {
      const res = await fetch('/api/portfolio', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: editingProject.id, userId: user.id, ...data }),
      });
      if (res.ok) {
        setModalOpen(false);
        setEditingProject(null);
        fetchProjects();
      }
    } catch {
      // silently fail
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] p-6 sm:p-8 lg:p-10">
      <div className="max-w-[1200px] mx-auto">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
          <div>
            <p className="font-mono text-[9px] tracking-[0.22em] text-white/45 uppercase mb-2">
              Portfolio Builder
            </p>
            <h1 className="text-[22px] sm:text-[26px] font-semibold text-white tracking-[-0.02em] mb-1">
              Portfolio
            </h1>
            <p className="text-[13px] text-white/55 font-light">
              Showcase your architectural work
            </p>
          </div>
          <button
            onClick={() => { setEditingProject(null); setModalOpen(true); }}
            className="inline-flex items-center gap-2 bg-[#FFFFFF] hover:bg-[#d4e211] text-black text-[11px] font-semibold tracking-[0.06em] px-5 py-2.5 rounded-lg transition-all duration-200 shrink-0"
          >
            <PlusIcon />
            Add Project
          </button>
        </div>

        {/* Project count */}
        {!loading && projects.length > 0 && (
          <div className="flex items-center gap-2 mb-6">
            <span className="font-mono text-[9px] tracking-[0.22em] text-white/45 uppercase">
              {projects.length} Project{projects.length !== 1 ? 's' : ''}
            </span>
            <div className="flex-1 h-px bg-white/[0.06]" />
          </div>
        )}

        {/* Loading state */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {Array.from({ length: 4 }).map((_, i) => (
              <CardSkeleton key={i} />
            ))}
          </div>
        )}

        {/* Project grid */}
        {!loading && projects.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {projects.map(p => (
              <ProjectCard
                key={p.id}
                project={p}
                onEdit={() => handleEditProject(p.id)}
              />
            ))}
          </div>
        )}

        {/* Empty state */}
        {!loading && projects.length === 0 && (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="h-16 w-16 rounded-full border border-white/[0.10] flex items-center justify-center mb-6">
              <EmptyPortfolioIcon />
            </div>
            <p className="text-white/70 text-[14px] font-medium mb-1">No projects yet</p>
            <p className="text-white/45 text-[12px] font-light mb-6 max-w-[320px]">
              Build your portfolio by adding your architectural projects. Showcase your best work to competition jurors.
            </p>
            <button
              onClick={() => { setEditingProject(null); setModalOpen(true); }}
              className="inline-flex items-center gap-2 bg-[#FFFFFF] hover:bg-[#d4e211] text-black text-[11px] font-semibold tracking-[0.06em] px-5 py-2.5 rounded-lg transition-all duration-200"
            >
              <PlusIcon />
              Add Your First Project
            </button>
          </div>
        )}
      </div>

      {/* Add/Edit Project Modal */}
      <AddProjectModal
        open={modalOpen}
        onClose={() => { setModalOpen(false); setEditingProject(null); }}
        onSubmit={editingProject ? handleUpdateProject : handleAddProject}
        submitting={submitting}
        initialData={editingProject ? {
          title: editingProject.title,
          description: editingProject.description || '',
          yearCompleted: editingProject.yearCompleted?.toString() || '',
          location: editingProject.location || '',
          typology: editingProject.typology || '',
          scale: editingProject.scale || '',
          areaSqm: editingProject.areaSqm?.toString() || '',
          materials: editingProject.materials || '',
        } : undefined}
      />
    </div>
  );
}
