import { useEffect, useState } from 'react';
import { ArrowUpRight, Download, X } from 'lucide-react';
import {
  CERTIFICATIONS,
  CV_PDF_URL,
  EXPERIENCE_TIMELINE,
  ExperienceItem,
} from '../data/portfolioData';

export function ExperienceSection() {
  const [selectedItem, setSelectedItem] = useState<ExperienceItem | null>(null);

  useEffect(() => {
    if (!selectedItem) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedItem(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedItem]);

  return (
    <div className="relative w-full max-w-[1120px] mx-auto px-6 md:px-8">
      {/* Experience / Career Timeline */}
      <section
        id="experience"
        aria-labelledby="experience-heading"
        className="py-16 md:py-22"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="space-y-2">
            <p className="text-xs sm:text-sm font-medium text-[#A362FF]">Experience</p>
            <h2
              id="experience-heading"
              className="font-display text-3xl sm:text-[36px] font-medium tracking-[-0.02em] text-white"
            >
              Career Timeline
            </h2>
            <p className="text-sm sm:text-base text-[#C7BDD9]">
              7+ years of professional excellence across industries.
            </p>
          </div>

          <a
            href={CV_PDF_URL}
            download="Syed_Umer_Hayat_CV.pdf"
            className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-lg bg-[#1A0B2E] hover:bg-[#2A134A] border border-white/[0.12] text-xs font-medium text-[#E6E0F3] hover:text-white transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <Download className="w-3.5 h-3.5 text-[#C59BFF]" aria-hidden="true" />
            <span>Download Full Resume</span>
          </a>
        </div>

        {/* Clean Hairline Career Ledger */}
        <div className="divide-y divide-white/[0.08] border-t border-b border-white/[0.08]">
          {EXPERIENCE_TIMELINE.map((item) => (
            <article
              key={item.id}
              className="py-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
            >
              <div className="md:col-span-3 space-y-1">
                <p className="font-mono text-sm font-medium text-[#C59BFF] tabular-nums">
                  {item.period}
                </p>
                <p className="text-xs text-[#A89EC2]">{item.location}</p>
              </div>

              <div className="md:col-span-7 space-y-2">
                <div>
                  <h3 className="font-display text-xl font-semibold text-white leading-snug">
                    {item.role}
                  </h3>
                  <p className="text-sm font-medium text-[#D4CBE7] mt-0.5">
                    {item.organization}
                  </p>
                </div>
                <p className="text-sm text-[#BFB5D4] leading-[1.7] max-w-[65ch]">
                  {item.summary}
                </p>
              </div>

              <div className="md:col-span-2 flex md:justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  aria-label={`Inspect details for ${item.role} at ${item.organization}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg bg-[#1A0B2E] hover:bg-[#2C1250] border border-white/[0.1] hover:border-[#A362FF]/50 text-xs font-medium text-[#E6E0F3] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Details</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#C59BFF]" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Certifications / Verified Credentials */}
      <section
        id="certifications"
        aria-labelledby="certifications-heading"
        className="py-14 md:py-20 border-t border-white/[0.06]"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="space-y-2">
            <p className="text-xs sm:text-sm font-medium text-[#A362FF]">Certifications</p>
            <h2
              id="certifications-heading"
              className="font-display text-3xl sm:text-[36px] font-medium tracking-[-0.02em] text-white"
            >
              Verified Credentials
            </h2>
          </div>
          <p className="text-xs sm:text-sm font-mono text-[#B8AED0] tabular-nums">
            {CERTIFICATIONS.length} Verified Programs · Logic Gigs · DigiSkills.pk · Udemy
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 divide-y divide-white/[0.07] border-y border-white/[0.07]">
          {CERTIFICATIONS.map((cert, index) => (
            <div
              key={cert.id}
              className={`py-4 flex items-baseline justify-between gap-4 ${
                index === 1 ? 'md:border-t-0' : ''
              }`}
            >
              <div className="flex items-baseline gap-3 min-w-0">
                <span className="font-mono text-xs text-[#9E92B8] tabular-nums shrink-0">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <p className="text-sm sm:text-[15px] font-medium text-white truncate">
                  {cert.title}
                </p>
              </div>
              <span className="text-xs sm:text-[13px] text-[#C59BFF] whitespace-nowrap shrink-0">
                {cert.issuer}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Experience Detail Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="experience-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#090312]/80 backdrop-blur-sm"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl border border-[#693B93]/60 bg-[#1A0B2E] text-[#E6E0F3] shadow-[0_24px_80px_rgba(0,0,0,0.65)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-[#1A0B2E] border-b border-white/[0.08]">
              <p className="text-xs font-mono text-[#C59BFF] tabular-nums">
                {selectedItem.period} · {selectedItem.location}
              </p>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close experience details"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/10 bg-[#11071F] text-[#E6E0F3] hover:text-white hover:border-[#A362FF] transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 md:p-8 space-y-6">
              <div className="space-y-1.5">
                <h3
                  id="experience-modal-title"
                  className="font-display text-2xl sm:text-3xl font-semibold text-white"
                >
                  {selectedItem.role}
                </h3>
                <p className="text-sm font-medium text-[#C59BFF]">
                  {selectedItem.organization}
                </p>
              </div>

              <p className="text-sm sm:text-base text-[#DDD6EE] leading-relaxed">
                {selectedItem.summary}
              </p>

              <div className="rounded-xl bg-[#11071F] border border-white/[0.08] p-4">
                <p className="text-xs font-medium text-[#A362FF] mb-1">Key Impact</p>
                <p className="text-sm text-white leading-relaxed">{selectedItem.impact}</p>
              </div>

              <div className="space-y-2.5">
                <h4 className="font-display text-sm font-semibold text-white">
                  Responsibilities &amp; Contributions
                </h4>
                <ul className="space-y-2 text-sm text-[#CFC7E3]">
                  {selectedItem.highlights.map((bullet) => (
                    <li key={bullet} className="flex items-baseline gap-2.5">
                      <span className="text-[#A362FF]" aria-hidden="true">
                        –
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-white/[0.08] flex justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  className="px-5 py-2.5 min-h-[42px] rounded-lg bg-[#2C1250] hover:bg-[#3F1B72] border border-[#693B93] text-sm font-medium text-white transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
