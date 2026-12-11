import { useState } from 'react';
import {
  Brain,
  Clock,
  Code2,
  Database,
  Film,
  Headphones,
  Megaphone,
  MessageSquare,
  Palette,
  TrendingUp,
  Truck,
} from 'lucide-react';
import {
  ABOUT_INFO,
  SKILL_ITEMS,
  SkillCategory,
  SkillItem,
} from '../data/portfolioData';
import { filterSkills, SKILL_CATEGORIES } from '../utils/portfolioLogic';

function SkillIcon({ iconKey }: { iconKey: SkillItem['iconKey'] }) {
  const cls = 'w-4 h-4 text-[#C59BFF] shrink-0';
  switch (iconKey) {
    case 'code':
      return <Code2 className={cls} aria-hidden="true" />;
    case 'trending':
      return <TrendingUp className={cls} aria-hidden="true" />;
    case 'support':
      return <Headphones className={cls} aria-hidden="true" />;
    case 'chat':
      return <MessageSquare className={cls} aria-hidden="true" />;
    case 'shipping':
      return <Truck className={cls} aria-hidden="true" />;
    case 'ai':
      return <Brain className={cls} aria-hidden="true" />;
    case 'design':
      return <Palette className={cls} aria-hidden="true" />;
    case 'data':
      return <Database className={cls} aria-hidden="true" />;
    case 'time':
      return <Clock className={cls} aria-hidden="true" />;
    case 'ads':
      return <Megaphone className={cls} aria-hidden="true" />;
    case 'reels':
      return <Film className={cls} aria-hidden="true" />;
  }
}

export function SkillsOrbitSection() {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>('All');
  const [selectedSkill, setSelectedSkill] = useState<SkillItem>(SKILL_ITEMS[0]);

  const visibleSkills = filterSkills(SKILL_ITEMS, activeCategory);

  const handleCategoryChange = (category: SkillCategory) => {
    setActiveCategory(category);
    const nextList = filterSkills(SKILL_ITEMS, category);
    if (nextList.length > 0 && !nextList.some((s) => s.id === selectedSkill.id)) {
      setSelectedSkill(nextList[0]);
    }
  };

  return (
    <div className="relative w-full max-w-[1120px] mx-auto px-6 md:px-8">
      {/* Skills / What I Bring */}
      <section
        id="skills"
        aria-labelledby="skills-heading"
        className="py-16 md:py-22 border-t border-white/[0.06]"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="space-y-2">
            <p className="text-xs sm:text-sm font-medium text-[#A362FF]">Skills</p>
            <h2
              id="skills-heading"
              className="font-display text-3xl sm:text-[36px] font-medium tracking-[-0.02em] text-white"
            >
              What I Bring
            </h2>
            <p className="text-sm sm:text-base text-[#C7BDD9]">
              Combined expertise from YouTube automation and Shopify management.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter skills by specialty"
            className="flex flex-wrap items-center gap-1.5"
          >
            {SKILL_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(category)}
                  className={`px-3.5 py-2 min-h-[38px] text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#2C1250] border-[#A362FF] text-white'
                      : 'bg-transparent border-white/[0.08] text-[#B8AED0] hover:text-white hover:border-[#693B93]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Skill Grid */}
        <div
          data-testid="skills-grid"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5"
        >
          {visibleSkills.map((skill) => {
            const isSelected = selectedSkill.id === skill.id;
            return (
              <button
                key={skill.id}
                type="button"
                onClick={() => setSelectedSkill(skill)}
                aria-pressed={isSelected}
                aria-label={`${skill.name} — ${skill.category}`}
                className={`text-left rounded-xl p-4 min-h-[76px] border transition-colors cursor-pointer flex items-start gap-3.5 ${
                  isSelected
                    ? 'bg-[#251043] border-[#A362FF]/75'
                    : 'bg-[#1A0B2E]/75 border-white/[0.08] hover:border-[#693B93]/70 hover:bg-[#200E38]'
                }`}
              >
                <span className="mt-0.5 inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#11071F] border border-white/[0.08] shrink-0">
                  <SkillIcon iconKey={skill.iconKey} />
                </span>
                <div className="min-w-0 space-y-0.5">
                  <p className="text-sm font-semibold text-white leading-snug">
                    {skill.name}
                  </p>
                  <p className="text-xs text-[#A89EC2]">{skill.category}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Focused Execution Readout for Selected Skill */}
        <div
          data-testid="selected-skill-readout"
          className="mt-5 rounded-xl bg-[#1A0B2E] border border-white/[0.08] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
        >
          <p className="text-sm text-[#E6E0F3] leading-relaxed">
            <span className="font-semibold text-white">{selectedSkill.name}</span>
            <span className="mx-2 text-white/25" aria-hidden="true">
              ·
            </span>
            <span className="text-[#D4CBE7]">{selectedSkill.summary}</span>
          </p>
          <span className="text-xs font-mono text-[#C59BFF] whitespace-nowrap shrink-0">
            {selectedSkill.category}
          </span>
        </div>
      </section>

      {/* About Me */}
      <section
        id="about"
        aria-labelledby="about-heading"
        className="py-16 md:py-22 border-t border-white/[0.06]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-2">
              <p className="text-xs sm:text-sm font-medium text-[#A362FF]">
                {ABOUT_INFO.eyebrow}
              </p>
              <h2
                id="about-heading"
                className="font-display text-3xl sm:text-[36px] font-medium tracking-[-0.02em] text-white"
              >
                {ABOUT_INFO.heading}
              </h2>
            </div>

            <div className="space-y-4 text-base text-[#DDD6EE] leading-[1.78] max-w-[62ch]">
              {ABOUT_INFO.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-[#1A0B2E] border border-white/[0.08] p-6 sm:p-8">
            <p className="text-xs font-medium text-[#C59BFF] mb-5">
              Track Record
            </p>
            <div className="divide-y divide-white/[0.08]">
              {ABOUT_INFO.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="py-4 first:pt-0 last:pb-0 flex items-baseline justify-between gap-4"
                >
                  <span className="font-display text-3xl sm:text-4xl font-semibold text-white tabular-nums tracking-[-0.02em]">
                    {stat.value}
                  </span>
                  <span className="text-sm text-[#B8AED0]">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
