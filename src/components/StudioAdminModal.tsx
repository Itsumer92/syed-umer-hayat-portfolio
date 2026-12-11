import { FormEvent, useEffect, useState } from 'react';
import { Check, Copy, Plus, Star, Trash2, X } from 'lucide-react';
import {
  InquiryRecord,
  PortfolioProject,
  ProjectDiscipline,
  SYEDCORE_THEME_TOKENS,
} from '../data/portfolioData';
import {
  createProjectFromDraft,
  ProjectDraftErrors,
  validateProjectDraft,
} from '../utils/portfolioLogic';

interface StudioAdminModalProps {
  open: boolean;
  onClose: () => void;
  projects: PortfolioProject[];
  inquiries: InquiryRecord[];
  onAddProject: (project: PortfolioProject) => void;
  onToggleFeatured: (projectId: string) => void;
  onDeleteProject: (projectId: string) => void;
  onUpdateInquiryStatus: (inquiryId: string, status: InquiryRecord['status']) => void;
}

type AdminTab = 'projects' | 'inquiries' | 'tokens';

const DISCIPLINES: ProjectDiscipline[] = [
  'Systems',
  'Product',
  'Interactive',
  'Architecture',
];

export function StudioAdminModal({
  open,
  onClose,
  projects,
  inquiries,
  onAddProject,
  onToggleFeatured,
  onDeleteProject,
  onUpdateInquiryStatus,
}: StudioAdminModalProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>('projects');
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const [title, setTitle] = useState('');
  const [client, setClient] = useState('');
  const [year, setYear] = useState('2026');
  const [discipline, setDiscipline] = useState<ProjectDiscipline>('Systems');
  const [role, setRole] = useState('Principal Architect');
  const [outcomeMetric, setOutcomeMetric] = useState('');
  const [summary, setSummary] = useState('');
  const [stackText, setStackText] = useState('TypeScript, React, Three.js');
  const [featured, setFeatured] = useState(false);
  const [draftErrors, setDraftErrors] = useState<ProjectDraftErrors>({});
  const [publishNotice, setPublishNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handlePublishProject = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateProjectDraft({
      title,
      client,
      year,
      discipline,
      role,
      outcomeMetric,
      summary,
      stackText,
      featured,
    });
    setDraftErrors(validation);

    if (Object.keys(validation).length > 0) {
      return;
    }

    const created = createProjectFromDraft(
      {
        title,
        client,
        year,
        discipline,
        role,
        outcomeMetric,
        summary,
        stackText,
        featured,
      },
      projects.map((p) => p.slug)
    );

    onAddProject(created);
    setPublishNotice(`Published "${created.title}" to Featured Projects.`);
    setTitle('');
    setClient('');
    setYear('2026');
    setOutcomeMetric('');
    setSummary('');
    setFeatured(false);
    setDraftErrors({});
  };

  const handleCopyHex = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      window.setTimeout(() => setCopiedHex(null), 1600);
    } catch {
      setCopiedHex(null);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="studio-admin-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#090312]/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-2xl border border-[#693B93]/60 bg-[#1A0B2E] text-[#E6E0F3] shadow-[0_24px_80px_rgba(0,0,0,0.7)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-4 px-6 py-4 bg-[#1A0B2E] border-b border-white/[0.08]">
          <div className="space-y-0.5">
            <h2
              id="studio-admin-title"
              className="font-display text-xl font-medium text-white"
            >
              SYEDCORE Studio Admin
            </h2>
            <p className="text-xs text-[#A89EC2]">
              Manage portfolio entries, recorded inquiries, and palette specifications
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Studio Admin"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/10 bg-[#11071F] text-[#E6E0F3] hover:text-white hover:border-[#A362FF] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="px-6 pt-5 pb-4 border-b border-white/[0.08]">
          <div
            role="tablist"
            aria-label="Studio Admin sections"
            className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#11071F] border border-white/[0.08]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'projects'}
              onClick={() => setActiveTab('projects')}
              className={`px-4 py-2 min-h-[38px] text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'projects'
                  ? 'bg-[#2C1250] text-white border border-[#693B93]'
                  : 'text-[#B8AED0] hover:text-white'
              }`}
            >
              Case Studies ({projects.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'inquiries'}
              onClick={() => setActiveTab('inquiries')}
              className={`px-4 py-2 min-h-[38px] text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'inquiries'
                  ? 'bg-[#2C1250] text-white border border-[#693B93]'
                  : 'text-[#B8AED0] hover:text-white'
              }`}
            >
              Inquiries ({inquiries.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'tokens'}
              onClick={() => setActiveTab('tokens')}
              className={`px-4 py-2 min-h-[38px] text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'tokens'
                  ? 'bg-[#2C1250] text-white border border-[#693B93]'
                  : 'text-[#B8AED0] hover:text-white'
              }`}
            >
              Theme Tokens
            </button>
          </div>
        </div>

        {/* Tab Panel Content */}
        <div className="p-6 md:p-8">
          {activeTab === 'projects' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-6 space-y-4">
                <h3 className="font-display text-base font-medium text-white">
                  Published Case Studies
                </h3>

                <div className="divide-y divide-white/[0.08] border-t border-b border-white/[0.08]">
                  {projects.map((project) => (
                    <div
                      key={project.id}
                      className="py-4 flex items-start justify-between gap-4"
                    >
                      <div className="space-y-1 min-w-0">
                        <p className="text-sm font-medium text-white truncate">
                          {project.title}
                        </p>
                        <p className="text-xs text-[#A89EC2]">
                          {project.client} · {project.year} · {project.discipline}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => onToggleFeatured(project.id)}
                          aria-label={
                            project.featured
                              ? `Remove featured status from ${project.title}`
                              : `Mark ${project.title} as featured`
                          }
                          className={`inline-flex items-center gap-1 px-2.5 py-1.5 min-h-[36px] text-xs rounded-lg border transition-colors cursor-pointer ${
                            project.featured
                              ? 'border-[#A362FF]/70 text-[#D8BEFF] bg-[#2C1250]'
                              : 'border-white/10 text-[#B8AED0] hover:text-white'
                          }`}
                        >
                          <Star className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{project.featured ? 'Featured' : 'Feature'}</span>
                        </button>

                        {project.isCustom && (
                          <button
                            type="button"
                            onClick={() => onDeleteProject(project.id)}
                            aria-label={`Delete ${project.title}`}
                            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/10 text-[#B8AED0] hover:text-[#FCA5A5] hover:border-[#FCA5A5]/50 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6 space-y-4">
                <h3 className="font-display text-base font-medium text-white">
                  Publish New Case Study
                </h3>

                {publishNotice && (
                  <p
                    role="status"
                    className="text-xs text-[#C59BFF] py-2 border-b border-white/[0.08]"
                  >
                    {publishNotice}
                  </p>
                )}

                <form onSubmit={handlePublishProject} noValidate className="space-y-4">
                  <div className="space-y-1.5">
                    <label htmlFor="cms-title" className="block text-xs font-medium text-[#E6E0F3]">
                      Project Title
                    </label>
                    <input
                      id="cms-title"
                      type="text"
                      value={title}
                      onChange={(e) => {
                        setTitle(e.target.value);
                        if (draftErrors.title) {
                          setDraftErrors((prev) => ({ ...prev, title: undefined }));
                        }
                      }}
                      placeholder="e.g. Obsidian Telemetry Grid"
                      className="w-full px-3 py-2 min-h-[40px] rounded-lg bg-[#11071F] border border-[#693B93]/40 text-sm text-white focus:border-[#A362FF] focus:outline-none"
                    />
                    {draftErrors.title && (
                      <p className="text-xs text-[#FCA5A5]" role="alert">
                        {draftErrors.title}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="cms-client" className="block text-xs font-medium text-[#E6E0F3]">
                        Client / Organization
                      </label>
                      <input
                        id="cms-client"
                        type="text"
                        value={client}
                        onChange={(e) => {
                          setClient(e.target.value);
                          if (draftErrors.client) {
                            setDraftErrors((prev) => ({ ...prev, client: undefined }));
                          }
                        }}
                        placeholder="e.g. Vertex Robotics"
                        className="w-full px-3 py-2 min-h-[40px] rounded-lg bg-[#11071F] border border-[#693B93]/40 text-sm text-white focus:border-[#A362FF] focus:outline-none"
                      />
                      {draftErrors.client && (
                        <p className="text-xs text-[#FCA5A5]" role="alert">
                          {draftErrors.client}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="cms-year" className="block text-xs font-medium text-[#E6E0F3]">
                        Year
                      </label>
                      <input
                        id="cms-year"
                        type="text"
                        value={year}
                        onChange={(e) => {
                          setYear(e.target.value);
                          if (draftErrors.year) {
                            setDraftErrors((prev) => ({ ...prev, year: undefined }));
                          }
                        }}
                        placeholder="2026"
                        className="w-full px-3 py-2 min-h-[40px] rounded-lg bg-[#11071F] border border-[#693B93]/40 text-sm font-mono text-white focus:border-[#A362FF] focus:outline-none"
                      />
                      {draftErrors.year && (
                        <p className="text-xs text-[#FCA5A5]" role="alert">
                          {draftErrors.year}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="cms-discipline"
                        className="block text-xs font-medium text-[#E6E0F3]"
                      >
                        Discipline
                      </label>
                      <select
                        id="cms-discipline"
                        value={discipline}
                        onChange={(e) => setDiscipline(e.target.value as ProjectDiscipline)}
                        className="w-full px-3 py-2 min-h-[40px] rounded-lg bg-[#11071F] border border-[#693B93]/40 text-sm text-white focus:border-[#A362FF] focus:outline-none"
                      >
                        {DISCIPLINES.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="cms-role" className="block text-xs font-medium text-[#E6E0F3]">
                        Role
                      </label>
                      <input
                        id="cms-role"
                        type="text"
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        className="w-full px-3 py-2 min-h-[40px] rounded-lg bg-[#11071F] border border-[#693B93]/40 text-sm text-white focus:border-[#A362FF] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="cms-outcome"
                      className="block text-xs font-medium text-[#E6E0F3]"
                    >
                      Measured Outcome
                    </label>
                    <input
                      id="cms-outcome"
                      type="text"
                      value={outcomeMetric}
                      onChange={(e) => {
                        setOutcomeMetric(e.target.value);
                        if (draftErrors.outcomeMetric) {
                          setDraftErrors((prev) => ({ ...prev, outcomeMetric: undefined }));
                        }
                      }}
                      placeholder="e.g. Reduced cold start latency by 64% across EU edge nodes"
                      className="w-full px-3 py-2 min-h-[40px] rounded-lg bg-[#11071F] border border-[#693B93]/40 text-sm text-white focus:border-[#A362FF] focus:outline-none"
                    />
                    {draftErrors.outcomeMetric && (
                      <p className="text-xs text-[#FCA5A5]" role="alert">
                        {draftErrors.outcomeMetric}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="cms-summary"
                      className="block text-xs font-medium text-[#E6E0F3]"
                    >
                      Executive Summary
                    </label>
                    <textarea
                      id="cms-summary"
                      rows={3}
                      value={summary}
                      onChange={(e) => {
                        setSummary(e.target.value);
                        if (draftErrors.summary) {
                          setDraftErrors((prev) => ({ ...prev, summary: undefined }));
                        }
                      }}
                      placeholder="Concise description of the architectural problem and delivered system."
                      className="w-full px-3 py-2 rounded-lg bg-[#11071F] border border-[#693B93]/40 text-sm text-white focus:border-[#A362FF] focus:outline-none"
                    />
                    {draftErrors.summary && (
                      <p className="text-xs text-[#FCA5A5]" role="alert">
                        {draftErrors.summary}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="cms-stack" className="block text-xs font-medium text-[#E6E0F3]">
                      Technologies (comma separated)
                    </label>
                    <input
                      id="cms-stack"
                      type="text"
                      value={stackText}
                      onChange={(e) => setStackText(e.target.value)}
                      className="w-full px-3 py-2 min-h-[40px] rounded-lg bg-[#11071F] border border-[#693B93]/40 text-sm font-mono text-white focus:border-[#A362FF] focus:outline-none"
                    />
                  </div>

                  <label className="inline-flex items-center gap-2.5 text-xs text-[#E6E0F3] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={featured}
                      onChange={(e) => setFeatured(e.target.checked)}
                      className="w-4 h-4 rounded accent-[#A362FF]"
                    />
                    <span>Highlight as Featured Project</span>
                  </label>

                  <div>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] text-sm font-semibold text-white bg-[#693B93] hover:bg-[#7E48B3] border border-[#A362FF]/50 rounded-lg transition-colors cursor-pointer"
                    >
                      <Plus className="w-4 h-4" aria-hidden="true" />
                      <span>Publish Case Study</span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {activeTab === 'inquiries' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-base font-medium text-white">
                  Recorded Project Briefs
                </h3>
                <p className="text-xs text-[#A89EC2] font-mono tabular-nums">
                  {inquiries.length} total
                </p>
              </div>

              {inquiries.length === 0 ? (
                <p className="py-10 text-sm text-[#A89EC2] text-center border-t border-b border-white/[0.08]">
                  No project inquiries submitted yet.
                </p>
              ) : (
                <div className="divide-y divide-white/[0.08] border-t border-b border-white/[0.08]">
                  {inquiries.map((inq) => (
                    <div
                      key={inq.id}
                      className="py-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-start"
                    >
                      <div className="md:col-span-4 space-y-1">
                        <p className="text-sm font-medium text-white">{inq.name}</p>
                        <p className="text-xs font-mono text-[#C59BFF]">{inq.email}</p>
                        {inq.channelOrStoreUrl && (
                          <p className="text-xs font-mono text-[#D4CBE7] truncate">
                            {inq.channelOrStoreUrl}
                          </p>
                        )}
                        <p className="text-xs text-[#A89EC2]">
                          {inq.scope} ·{' '}
                          <span className="font-mono tabular-nums">{inq.submittedAt}</span>
                        </p>
                      </div>

                      <p className="md:col-span-5 text-sm text-[#E6E0F3]/90 leading-relaxed">
                        {inq.message}
                      </p>

                      <div className="md:col-span-3 flex md:justify-end">
                        <label className="sr-only" htmlFor={`status-${inq.id}`}>
                          Status for {inq.name}
                        </label>
                        <select
                          id={`status-${inq.id}`}
                          value={inq.status}
                          onChange={(e) =>
                            onUpdateInquiryStatus(
                              inq.id,
                              e.target.value as InquiryRecord['status']
                            )
                          }
                          className="px-3 py-2 min-h-[38px] rounded-lg bg-[#11071F] border border-[#693B93]/40 text-xs text-white focus:border-[#A362FF] focus:outline-none"
                        >
                          <option value="New">Status: New</option>
                          <option value="Reviewed">Status: Reviewed</option>
                          <option value="Scheduled">Status: Scheduled</option>
                        </select>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'tokens' && (
            <div className="space-y-6">
              <div className="space-y-1">
                <h3 className="font-display text-base font-medium text-white">
                  SYEDCORE Violet Identity Palette
                </h3>
                <p className="text-xs text-[#A89EC2]">
                  Midnight Void canvas with radial violet focal lighting
                </p>
              </div>

              <div className="divide-y divide-white/[0.08] border-t border-b border-white/[0.08]">
                {SYEDCORE_THEME_TOKENS.map((token) => (
                  <div
                    key={token.slug}
                    className="py-4 flex flex-wrap items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className="w-10 h-10 rounded-lg border border-white/15 shrink-0"
                        style={{ backgroundColor: token.hex }}
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-sm font-medium text-white">
                          {token.name}{' '}
                          <span className="text-xs font-mono text-[#A89EC2]">
                            (--color-{token.slug})
                          </span>
                        </p>
                        <p className="text-xs text-[#A89EC2]">{token.role}</p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopyHex(token.hex)}
                      aria-label={`Copy ${token.name} hex color ${token.hex}`}
                      className="inline-flex items-center gap-2 px-3 py-1.5 min-h-[36px] rounded-lg bg-[#11071F] border border-white/10 text-xs font-mono text-[#E6E0F3] hover:text-white hover:border-[#A362FF] transition-colors cursor-pointer"
                    >
                      <span>{token.hex}</span>
                      {copiedHex === token.hex ? (
                        <Check className="w-3.5 h-3.5 text-[#C59BFF]" aria-hidden="true" />
                      ) : (
                        <Copy className="w-3.5 h-3.5 text-[#A89EC2]" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
