import { useState } from 'react';
import { ArrowRight, Download } from 'lucide-react';
import { CV_PDF_URL, HERO_METRICS, PROFILE_INFO } from '../data/portfolioData';

interface HeroSectionProps {
  onBookConsultation: () => void;
  onExploreServices: () => void;
}

export function HeroSection({
  onBookConsultation,
  onExploreServices,
}: HeroSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative w-full max-w-[1120px] mx-auto px-6 md:px-8 pt-12 pb-16 md:pt-20 md:pb-24"
    >
      {/* Subtle Ambient Violet Bloom behind Hero Split */}
      <div
        aria-hidden="true"
        className="violet-aura-soft absolute -top-12 right-0 w-[420px] h-[420px] sm:w-[560px] sm:h-[520px] rounded-full"
      />

      {/* Split-Screen Editorial Hero */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-stretch gap-10 lg:gap-12">
        {/* Left Column: Typographic Hierarchy & Primary CTA */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
          <div className="space-y-5">
            <p className="text-xs sm:text-[13px] font-medium text-[#C59BFF] tracking-[0.02em]">
              {PROFILE_INFO.availability}
              <span className="mx-2 text-white/25" aria-hidden="true">
                ·
              </span>
              <span className="text-[#B8AED0]">{PROFILE_INFO.location}</span>
            </p>

            <div className="space-y-3">
              <p className="font-display text-lg sm:text-xl font-medium text-[#E6E0F3] tracking-[-0.01em]">
                {PROFILE_INFO.fullName}
              </p>

              <h1
                id="hero-heading"
                className="font-display text-[clamp(2.25rem,4.4vw,3.65rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-white max-w-[18ch]"
              >
                {PROFILE_INFO.heroHeadline}
              </h1>
            </div>

            <p className="text-base sm:text-[17px] text-[#D4CBE7] leading-[1.7] max-w-[54ch]">
              {PROFILE_INFO.heroLead}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={onBookConsultation}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] rounded-lg bg-[#763CAC] hover:bg-[#8949C6] border border-[#A362FF]/60 text-sm font-semibold text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Book Consultation</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onExploreServices}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-lg bg-[#1A0B2E] hover:bg-[#2A134A] border border-white/[0.14] text-sm font-medium text-[#E6E0F3] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Explore Services</span>
            </button>

            <a
              href={CV_PDF_URL}
              download="Syed_Umer_Hayat_CV.pdf"
              className="inline-flex items-center gap-1.5 px-2 py-2 min-h-[44px] text-sm font-medium text-[#C59BFF] hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Download CV</span>
            </a>
          </div>
        </div>

        {/* Right Column: Full-Height Framed Studio Visual */}
        <div className="lg:col-span-5 flex">
          <div className="relative w-full overflow-hidden rounded-2xl border border-white/[0.1] bg-[#1A0B2E] shadow-[0_24px_60px_rgba(7,2,18,0.6)] min-h-[280px] lg:min-h-[380px]">
            {!imgFailed ? (
              <img
                src={PROFILE_INFO.heroImageUrl}
                alt="Minimalist creative workspace representing Syed Umer Hayat's YouTube growth and Shopify operations studio"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full min-h-[280px] flex flex-col justify-between p-7 bg-gradient-to-br from-[#251043] via-[#1A0B2E] to-[#11071F]">
                <p className="text-xs font-mono text-[#C59BFF]">YouTube · Shopify · AI Ops</p>
                <div className="space-y-2">
                  <p className="font-display text-2xl font-semibold text-white">
                    {PROFILE_INFO.shortName}
                  </p>
                  <p className="text-sm text-[#CFC7E3]">
                    {PROFILE_INFO.footerTagline}
                  </p>
                </div>
              </div>
            )}

            {/* Measured bottom contrast scrim for understated editorial caption */}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#11071F]/95 via-[#11071F]/60 to-transparent px-5 py-4">
              <p className="text-xs font-medium text-white">
                {PROFILE_INFO.shortName}
              </p>
              <p className="text-xs text-[#E6E0F3]">
                YouTube Automation · Shopify Store Management
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width Key Proof Metrics Strip Below Hero Split */}
      <div
        aria-label="Key career performance metrics"
        className="relative z-10 mt-12 md:mt-16 grid grid-cols-1 sm:grid-cols-3 border-y border-white/[0.08] divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08]"
      >
        {HERO_METRICS.map((metric) => (
          <div
            key={metric.label}
            className="py-6 sm:py-7 sm:px-6 first:sm:pl-0 last:sm:pr-0 flex items-baseline justify-between sm:block space-y-1"
          >
            <p className="font-display text-3xl sm:text-4xl font-semibold text-white tabular-nums tracking-[-0.02em]">
              {metric.value}
            </p>
            <p className="text-sm text-[#B8AED0]">{metric.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
