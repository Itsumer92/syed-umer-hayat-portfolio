import { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { PortfolioProject } from '../data/portfolioData';

interface CaseStudyModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onInquireSimilar: (projectTitle: string) => void;
}

export function CaseStudyModal({
  project,
  onClose,
  onInquireSimilar,
}: CaseStudyModalProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#090312]/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border border-[#693B93]/60 bg-[#1A0B2E] text-[#E6E0F3] shadow-[0_24px_80px_rgba(0,0,0,0.7)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 md:px-8 py-4 bg-[#1A0B2E] border-b border-white/[0.08]">
          <div className="flex items-center gap-2 text-xs text-[#B8AED0] truncate">
            <span className="text-white">{project.client}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{project.year}</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#C59BFF]">{project.discipline}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study modal"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/10 bg-[#11071F] text-[#E6E0F3] hover:text-white hover:border-[#A362FF] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Visual Media Header */}
        {project.imageUrl && !imgFailed && (
          <div className="w-full aspect-[16/9] max-h-[360px] bg-[#11071F] border-b border-white/[0.08] overflow-hidden">
            <img
              src={project.imageUrl}
              alt={`${project.title} full architectural view`}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Modal Body */}
        <div className="p-6 md:p-8 space-y-8">
          <div className="space-y-3">
            <h2
              id="case-study-modal-title"
              className="font-display text-3xl md:text-4xl font-semibold text-white tracking-[-0.02em]"
            >
              {project.title}
            </h2>
            <p className="text-base text-[#CFC7E3] leading-relaxed max-w-3xl">
              {project.summary}
            </p>
          </div>

          {/* Meta-Box Specification Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 py-6 border-y border-white/[0.08]">
            <div>
              <p className="text-xs text-[#A89EC2] mb-1">Role</p>
              <p className="text-sm font-medium text-white">{project.role}</p>
            </div>
            <div>
              <p className="text-xs text-[#A89EC2] mb-1">Timeline</p>
              <p className="text-sm font-medium text-white font-mono tabular-nums">
                {project.timeline}
              </p>
            </div>
            <div className="sm:col-span-2">
              <p className="text-xs text-[#A89EC2] mb-1">Measured Outcome</p>
              <p className="text-sm font-medium text-[#C59BFF] font-mono tabular-nums">
                {project.outcomeMetric}
              </p>
            </div>
          </div>

          {/* Challenge & Architecture Narrative */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2.5">
              <h3 className="font-display text-lg font-medium text-white">
                The Challenge
              </h3>
              <p className="text-sm text-[#CFC7E3] leading-relaxed">
                {project.challenge}
              </p>
            </div>

            <div className="space-y-2.5">
              <h3 className="font-display text-lg font-medium text-white">
                Architectural Approach
              </h3>
              <p className="text-sm text-[#CFC7E3] leading-relaxed">
                {project.architecture}
              </p>
            </div>
          </div>

          {/* Deliverables & Technical Stack */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-white/[0.08]">
            <div className="space-y-2.5">
              <h3 className="font-display text-sm font-medium text-white">
                Key Deliverables
              </h3>
              <ul className="space-y-1.5 text-sm text-[#CFC7E3]">
                {project.deliverables.map((item) => (
                  <li key={item} className="flex items-baseline gap-2">
                    <span className="text-[#A362FF]" aria-hidden="true">
                      –
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2.5">
              <h3 className="font-display text-sm font-medium text-white">
                Core Technologies
              </h3>
              <p className="text-sm font-mono text-[#E6E0F3] leading-relaxed">
                {project.stack.join(' · ')}
              </p>
            </div>
          </div>

          {/* Footer Action Row */}
          <div className="pt-6 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => {
                onClose();
                onInquireSimilar(project.title);
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] text-sm font-semibold text-white bg-[#693B93] hover:bg-[#7E48B3] border border-[#A362FF]/50 rounded-lg transition-colors cursor-pointer"
            >
              <span>Discuss a Similar Architecture</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 min-h-[44px] text-sm font-medium text-[#E6E0F3] hover:text-white transition-colors cursor-pointer"
            >
              Return to Portfolio
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
