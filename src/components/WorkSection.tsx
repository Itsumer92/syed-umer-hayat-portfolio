import { useState } from 'react';
import { ArrowUpRight, Layers, Sparkles } from 'lucide-react';
import { PortfolioProject } from '../data/portfolioData';
import {
  DISCIPLINE_FILTERS,
  DisciplineFilter,
  filterProjects,
  getDisciplineCounts,
} from '../utils/portfolioLogic';

interface WorkSectionProps {
  projects: PortfolioProject[];
  activeFilter: DisciplineFilter;
  onFilterChange: (filter: DisciplineFilter) => void;
  onSelectProject: (project: PortfolioProject) => void;
}

function ProjectShowcaseCard({
  project,
  index,
  onSelect,
}: {
  project: PortfolioProject;
  index: number;
  onSelect: (project: PortfolioProject) => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const isReversed = index % 2 === 1;

  return (
    <article
      className={`relative flex flex-col ${
        isReversed ? 'lg:flex-row-reverse' : 'lg:flex-row'
      } items-center gap-8 lg:gap-0`}
    >
      {/* Text & Overlapping Frosted Glass Column */}
      <div
        className={`relative z-20 w-full lg:w-[54%] ${
          isReversed ? 'lg:text-right' : 'lg:text-left'
        }`}
      >
        <p className="text-xs sm:text-[13px] font-medium text-[#A362FF] tracking-wide">
          {project.featured ? 'Featured Project' : 'Selected Project'}{' '}
          <span className="text-[#9E92B8] font-normal">
            · {project.discipline} · {project.year}
          </span>
        </p>

        <h3 className="font-display text-2xl sm:text-[32px] font-semibold text-white tracking-[-0.015em] mt-1.5">
          {project.title}
        </h3>

        {/* Frosted Translucent Violet Glass Card Overlapping the Visual Frame */}
        <div
          className={`project-glass-panel relative mt-5 rounded-2xl border border-white/[0.1] p-6 sm:p-7 shadow-[0_18px_48px_rgba(7,2,18,0.58)] text-left ${
            isReversed ? 'lg:-ml-20' : 'lg:-mr-20'
          }`}
        >
          <p className="text-sm sm:text-[15px] text-[#E6E0F3] leading-[1.72]">
            {project.summary}
          </p>
          <p className="mt-3.5 pt-3 border-t border-white/[0.08] text-xs font-mono text-[#C59BFF]">
            {project.outcomeMetric}
          </p>
        </div>

        {/* Clean Action Row Beneath Glass Card */}
        <div
          className={`mt-5 flex flex-wrap items-center gap-4 ${
            isReversed ? 'lg:justify-end' : 'lg:justify-start'
          }`}
        >
          <button
            type="button"
            onClick={() => onSelect(project)}
            aria-label={`Inspect ${project.title} case study`}
            className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-lg bg-[#2C1250] hover:bg-[#3F1B72] border border-[#693B93] text-xs font-medium text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#C59BFF]" aria-hidden="true" />
            <span>Inspect Case Study</span>
          </button>

          <button
            type="button"
            onClick={() => onSelect(project)}
            aria-label={`Open architecture overview for ${project.title}`}
            className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] text-xs font-medium text-[#D2C9E5] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Layers className="w-3.5 h-3.5 text-[#A362FF]" aria-hidden="true" />
            <span>{project.stack.slice(0, 3).join(' · ')}</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#A362FF]" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Framed Project Preview Visual Column with Radial Violet Bloom */}
      <div className="relative z-10 w-full lg:w-[56%]">
        {/* Ambient Violet Aura Behind the Showcase Visual */}
        <div
          aria-hidden="true"
          className="violet-aura absolute -inset-12 sm:-inset-16 rounded-full"
        />

        <button
          type="button"
          onClick={() => onSelect(project)}
          aria-label={`View full visual and case study for ${project.title}`}
          className="group relative block w-full text-left rounded-2xl bg-[#2B0B3A] p-3 sm:p-4 border border-white/[0.08] shadow-[0_24px_64px_rgba(7,2,18,0.75)] hover:border-[#A362FF]/50 transition-colors cursor-pointer"
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#160829]">
            {project.imageUrl && !imgFailed ? (
              <img
                src={project.imageUrl}
                alt={`${project.title} interface showcase`}
                loading="lazy"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            ) : (
              <div className="w-full h-full flex flex-col justify-between p-6 bg-gradient-to-br from-[#230E43] via-[#17092E] to-[#11071F]">
                <div className="flex items-center justify-between text-xs font-mono text-[#B985FF]">
                  <span>{project.client}</span>
                  <span>{project.year}</span>
                </div>
                <div className="space-y-2">
                  <p className="font-display text-2xl font-semibold text-white">
                    {project.title}
                  </p>
                  <p className="text-xs font-mono text-[#CFC7E3]">
                    {project.stack.join(' · ')}
                  </p>
                </div>
              </div>
            )}
          </div>
        </button>
      </div>
    </article>
  );
}

export function WorkSection({
  projects,
  activeFilter,
  onFilterChange,
  onSelectProject,
}: WorkSectionProps) {
  const filteredProjects = filterProjects(projects, activeFilter);
  const counts = getDisciplineCounts(projects);

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative w-full max-w-[1040px] mx-auto px-6 md:px-8 py-20 md:py-28"
    >
      {/* Clean Header & Discipline Filter Tabs */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 md:mb-20">
        <div className="space-y-2">
          <p className="text-xs sm:text-sm font-medium text-[#A362FF]">Selected Works</p>
          <h2
            id="work-heading"
            className="font-display text-3xl sm:text-[38px] font-medium tracking-[-0.02em] text-white"
          >
            Featured Projects
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Filter projects by discipline"
          className="flex flex-wrap items-center gap-1.5"
        >
          {DISCIPLINE_FILTERS.map((discipline) => {
            const isSelected = activeFilter === discipline;
            return (
              <button
                key={discipline}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onFilterChange(discipline)}
                className={`px-3.5 py-2 min-h-[38px] text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-[#2C1250] border-[#A362FF] text-white'
                    : 'bg-transparent border-white/[0.08] text-[#B8AED0] hover:text-white hover:border-[#693B93]'
                }`}
              >
                {discipline}{' '}
                <span className="font-mono text-[11px] opacity-75 ml-1">
                  ({counts[discipline]})
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Alternating Overlapping Project Showcases */}
      {filteredProjects.length === 0 ? (
        <div className="rounded-2xl border border-white/[0.08] bg-[#1A0B2E]/60 p-12 text-center space-y-4">
          <p className="text-base text-[#E6E0F3]">
            No projects published under {activeFilter} yet.
          </p>
          <button
            type="button"
            onClick={() => onFilterChange('All')}
            className="px-5 py-2.5 min-h-[42px] rounded-lg bg-[#2C1250] hover:bg-[#3F1B72] border border-[#693B93] text-sm font-medium text-white transition-colors cursor-pointer"
          >
            View All Projects
          </button>
        </div>
      ) : (
        <div
          data-testid="project-showcase-list"
          className="space-y-24 md:space-y-32"
        >
          {filteredProjects.map((project, index) => (
            <ProjectShowcaseCard
              key={project.id}
              project={project}
              index={index}
              onSelect={onSelectProject}
            />
          ))}
        </div>
      )}
    </section>
  );
}
