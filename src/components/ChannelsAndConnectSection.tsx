import { useState } from 'react';
import { ArrowRight, ArrowUpRight, PlayCircle } from 'lucide-react';
import {
  SOCIAL_LINKS,
  YOUTUBE_CHANNELS,
  YouTubeChannelItem,
} from '../data/portfolioData';
import { BrandLogo } from './BrandLogo';

interface ChannelsAndConnectSectionProps {
  onStayTuned: (channelTitle: string) => void;
}

function ChannelCard({
  channel,
  onStayTuned,
}: {
  channel: YouTubeChannelItem;
  onStayTuned: (channelTitle: string) => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article className="rounded-2xl bg-[#1A0B2E] border border-white/[0.08] overflow-hidden flex flex-col justify-between transition-colors hover:border-[#693B93]/80">
      <div>
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#140826]">
          {channel.imageUrl && !imgFailed ? (
            <img
              src={channel.imageUrl}
              alt={`${channel.name} YouTube channel artwork`}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className={`w-full h-full object-cover ${
                channel.cropBleed ? 'scale-[1.08]' : ''
              }`}
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center gap-3 p-6 bg-gradient-to-br from-[#251043] via-[#190A31] to-[#11071F]">
              <BrandLogo size={40} glow />
              <p className="font-mono text-xs text-[#C59BFF] tracking-[0.06em]">
                In Production
              </p>
            </div>
          )}
        </div>

        <div className="p-6 space-y-2">
          <div className="flex items-center gap-2 text-xs font-mono text-[#C59BFF]">
            <PlayCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{channel.handle}</span>
          </div>
          <h3 className="font-display text-xl font-semibold text-white leading-snug">
            {channel.name}
          </h3>
          <p className="text-sm text-[#C7BDD9] leading-relaxed">
            {channel.description}
          </p>
        </div>
      </div>

      <div className="px-6 pb-6 pt-2">
        {channel.href ? (
          <a
            href={channel.href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#C59BFF] hover:text-white transition-colors min-h-[40px] whitespace-nowrap"
          >
            <span>{channel.ctaLabel}</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        ) : (
          <button
            type="button"
            onClick={() => onStayTuned(`${channel.name} (${channel.handle})`)}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#C59BFF] hover:text-white transition-colors min-h-[40px] whitespace-nowrap cursor-pointer"
          >
            <span>{channel.ctaLabel}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        )}
      </div>
    </article>
  );
}

export function ChannelsAndConnectSection({
  onStayTuned,
}: ChannelsAndConnectSectionProps) {
  return (
    <div className="relative w-full max-w-[1120px] mx-auto px-6 md:px-8">
      {/* YouTube Channels */}
      <section
        id="youtube"
        aria-labelledby="youtube-heading"
        className="py-16 md:py-22 border-t border-white/[0.06]"
      >
        <div className="space-y-2 mb-10">
          <p className="text-xs sm:text-sm font-medium text-[#A362FF]">Channels</p>
          <h2
            id="youtube-heading"
            className="font-display text-3xl sm:text-[36px] font-medium tracking-[-0.02em] text-white"
          >
            YouTube Channels
          </h2>
          <p className="text-sm sm:text-base text-[#C7BDD9]">
            My own YouTube channels that I manage and grow.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {YOUTUBE_CHANNELS.map((channel) => (
            <ChannelCard
              key={channel.id}
              channel={channel}
              onStayTuned={onStayTuned}
            />
          ))}
        </div>
      </section>

      {/* Connect / Find Me Online */}
      <section
        id="connect"
        aria-labelledby="connect-heading"
        className="py-14 md:py-20 border-t border-white/[0.06]"
      >
        <div className="space-y-2 mb-10">
          <p className="text-xs sm:text-sm font-medium text-[#A362FF]">Connect</p>
          <h2
            id="connect-heading"
            className="font-display text-3xl sm:text-[36px] font-medium tracking-[-0.02em] text-white"
          >
            Find Me Online
          </h2>
          <p className="text-sm sm:text-base text-[#C7BDD9]">
            Follow me on my professional and social networks.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {SOCIAL_LINKS.map((network) => {
            const isExternal = network.href.startsWith('http');
            return (
              <a
                key={network.id}
                href={network.href}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noreferrer' : undefined}
                aria-label={`${network.label} — ${network.handle}`}
                className="group flex items-center justify-between gap-4 rounded-xl bg-[#1A0B2E]/75 hover:bg-[#241040] border border-white/[0.08] hover:border-[#693B93]/80 px-5 py-4 min-h-[68px] transition-colors"
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-white">{network.label}</p>
                  <p className="text-xs text-[#A89EC2] truncate">{network.handle}</p>
                </div>
                <ArrowUpRight
                  className="w-4 h-4 text-[#A89EC2] group-hover:text-[#C59BFF] transition-colors shrink-0"
                  aria-hidden="true"
                />
              </a>
            );
          })}
        </div>
      </section>
    </div>
  );
}
