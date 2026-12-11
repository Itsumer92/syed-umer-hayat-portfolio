import {
  ArrowRight,
  Bot,
  Film,
  Headphones,
  Megaphone,
  MousePointerClick,
  ShoppingCart,
  Store,
  Tag,
} from 'lucide-react';
import {
  MONETIZATION_STRATEGIES,
  MonetizationStrategy,
  SHOPIFY_VA_PILLARS,
  ShopifyServicePillar,
} from '../data/portfolioData';

interface ServicesSectionProps {
  onBookAdsConsultation: () => void;
  onInquireService: (serviceName: string) => void;
}

function MonetizationIcon({ iconKey }: { iconKey: MonetizationStrategy['iconKey'] }) {
  const cls = 'w-5 h-5 text-[#C59BFF] shrink-0';
  switch (iconKey) {
    case 'instream':
      return <MousePointerClick className={cls} aria-hidden="true" />;
    case 'reels':
      return <Film className={cls} aria-hidden="true" />;
    case 'affiliate':
      return <Tag className={cls} aria-hidden="true" />;
    case 'agency':
      return <Megaphone className={cls} aria-hidden="true" />;
  }
}

function ShopifyPillarIcon({ iconKey }: { iconKey: ShopifyServicePillar['iconKey'] }) {
  const cls = 'w-5 h-5 text-[#C59BFF] shrink-0';
  switch (iconKey) {
    case 'store':
      return <Store className={cls} aria-hidden="true" />;
    case 'va':
      return <Headphones className={cls} aria-hidden="true" />;
    case 'ecommerce':
      return <ShoppingCart className={cls} aria-hidden="true" />;
    case 'ai':
      return <Bot className={cls} aria-hidden="true" />;
  }
}

export function ServicesSection({
  onBookAdsConsultation,
  onInquireService,
}: ServicesSectionProps) {
  return (
    <div id="services" className="relative w-full max-w-[1120px] mx-auto px-6 md:px-8">
      {/* Monetization / Social Media Earning */}
      <section
        id="monetization"
        aria-labelledby="monetization-heading"
        className="py-16 md:py-22 border-t border-white/[0.06]"
      >
        <div className="space-y-2 mb-10">
          <p className="text-xs sm:text-sm font-medium text-[#A362FF]">Monetization</p>
          <h2
            id="monetization-heading"
            className="font-display text-3xl sm:text-[36px] font-medium tracking-[-0.02em] text-white"
          >
            Social Media Earning
          </h2>
          <p className="text-sm sm:text-base text-[#C7BDD9]">
            Proven strategies to earn from Facebook &amp; social platforms.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {MONETIZATION_STRATEGIES.map((strategy) => (
            <article
              key={strategy.id}
              className="rounded-2xl bg-[#1A0B2E] border border-white/[0.08] p-6 flex flex-col justify-between gap-4 hover:border-[#693B93]/80 transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#11071F] border border-white/[0.08]">
                    <MonetizationIcon iconKey={strategy.iconKey} />
                  </span>
                  <h3 className="font-display text-xl font-semibold text-white">
                    {strategy.title}
                  </h3>
                </div>
                <p className="text-sm text-[#E6E0F3]">{strategy.summary}</p>
              </div>
              <p className="pt-3 border-t border-white/[0.07] text-xs font-mono text-[#C59BFF]">
                {strategy.requirement}
              </p>
            </article>
          ))}
        </div>

        {/* Facebook Ads Management Spotlight CTA */}
        <div className="mt-6 rounded-2xl experience-card-surface border border-[#693B93]/60 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium text-[#C59BFF]">Meta Campaign Management</p>
            <h3 className="font-display text-2xl sm:text-[26px] font-semibold text-white">
              Professional Facebook Ads Management
            </h3>
            <p className="text-sm sm:text-[15px] text-[#DDD6EE] leading-relaxed">
              I run high-converting Facebook ad campaigns for businesses. From setup to
              optimization – I handle it all.
            </p>
          </div>

          <button
            type="button"
            onClick={onBookAdsConsultation}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] rounded-lg bg-[#763CAC] hover:bg-[#8949C6] border border-[#A362FF]/60 text-sm font-semibold text-white transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto cursor-pointer"
          >
            <span>Book an Ads Consultation</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* Shopify / Virtual Assistant */}
      <section
        id="shopify"
        aria-labelledby="shopify-heading"
        className="py-16 md:py-22 border-t border-white/[0.06]"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="space-y-2">
            <p className="text-xs sm:text-sm font-medium text-[#A362FF]">Shopify</p>
            <h2
              id="shopify-heading"
              className="font-display text-3xl sm:text-[36px] font-medium tracking-[-0.02em] text-white"
            >
              Virtual Assistant
            </h2>
            <p className="text-sm sm:text-base text-[#C7BDD9]">
              Complete ecommerce support to run your store stress-free.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onInquireService('Shopify Virtual Assistant Support')}
            className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-lg bg-[#1A0B2E] hover:bg-[#2C1250] border border-white/[0.12] hover:border-[#A362FF]/50 text-xs font-medium text-[#E6E0F3] hover:text-white transition-colors whitespace-nowrap shrink-0 self-start md:self-auto cursor-pointer"
          >
            <span>Request Store Audit</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#C59BFF]" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {SHOPIFY_VA_PILLARS.map((pillar) => (
            <article
              key={pillar.id}
              className="rounded-2xl bg-[#1A0B2E] border border-white/[0.08] p-6 space-y-4 hover:border-[#693B93]/80 transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#11071F] border border-white/[0.08]">
                  <ShopifyPillarIcon iconKey={pillar.iconKey} />
                </span>
                <h3 className="font-display text-xl font-semibold text-white">
                  {pillar.title}
                </h3>
              </div>

              <ul className="space-y-2.5 text-sm text-[#D4CBE7] border-t border-white/[0.07] pt-4">
                {pillar.items.map((line) => (
                  <li key={line} className="flex items-baseline gap-2.5">
                    <span className="text-[#A362FF]" aria-hidden="true">
                      –
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
