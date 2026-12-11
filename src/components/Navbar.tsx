import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE_INFO } from '../data/portfolioData';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  onBookConsultation: () => void;
}

const DESKTOP_NAV_LINKS = [
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Channels', href: '#youtube' },
  { label: 'Services', href: '#services' },
  { label: 'FAQ', href: '#faq' },
];

const MOBILE_NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Experience', href: '#experience' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Skills', href: '#skills' },
  { label: 'About', href: '#about' },
  { label: 'Connect', href: '#connect' },
  { label: 'YouTube', href: '#youtube' },
  { label: 'Monetization', href: '#monetization' },
  { label: 'Shopify', href: '#shopify' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ onBookConsultation }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#11071F]/92 backdrop-blur-md border-b border-white/[0.08]">
      <div className="max-w-[1120px] mx-auto px-6 md:px-8 h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          aria-label="Syed Umer Hayat — Home"
          className="inline-flex items-center gap-2.5 text-white hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
        >
          <BrandLogo size={28} />
          <span className="font-display text-sm font-semibold tracking-[0.08em] uppercase text-white">
            {PROFILE_INFO.brand}
          </span>
        </a>

        {/* Zone 2: 5 Concise Single-Line Desktop Nav Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {DESKTOP_NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#D4CBE7] hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookConsultation}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 min-h-[40px] rounded-lg bg-[#763CAC] hover:bg-[#8949C6] border border-[#A362FF]/50 text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Book Consultation
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-white/[0.12] bg-[#1A0B2E] text-[#E6E0F3] hover:text-white hover:border-[#A362FF]/60 transition-colors shrink-0 cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden bg-[#1A0B2E] border-t border-white/[0.08] px-6 py-4 max-h-[75vh] overflow-y-auto"
        >
          <div className="grid grid-cols-2 gap-1">
            {MOBILE_NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 px-2 rounded-lg text-sm font-medium text-[#E6E0F3] hover:text-white hover:bg-white/[0.04] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="pt-4 mt-3 border-t border-white/[0.08]">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onBookConsultation();
              }}
              className="w-full inline-flex items-center justify-center px-5 py-3 min-h-[44px] rounded-lg bg-[#763CAC] hover:bg-[#8949C6] text-sm font-semibold text-white transition-colors cursor-pointer"
            >
              Book Consultation
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
