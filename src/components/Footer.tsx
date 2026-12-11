import { PROFILE_INFO, SOCIAL_LINKS } from '../data/portfolioData';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onOpenStudioAdmin: () => void;
}

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Experience', href: '#experience' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Skills', href: '#skills' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export function Footer({ onOpenStudioAdmin }: FooterProps) {
  const footerSocials = SOCIAL_LINKS.filter((link) => link.inFooter);

  return (
    <footer className="w-full border-t border-white/[0.08] bg-[#11071F]">
      <div className="max-w-[1120px] mx-auto px-6 md:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/[0.08]">
          {/* Brand */}
          <div className="md:col-span-5 space-y-3">
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 text-white hover:opacity-90 transition-opacity"
            >
              <BrandLogo size={26} />
              <span className="font-display text-sm font-semibold tracking-[0.08em] uppercase">
                {PROFILE_INFO.brand}
              </span>
            </a>
            <p className="text-sm text-[#B8AED0] leading-relaxed max-w-sm">
              {PROFILE_INFO.footerTagline}
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-display text-sm font-semibold text-white">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm text-[#B8AED0]">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="font-display text-sm font-semibold text-white">
              Connect
            </h3>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm text-[#B8AED0]">
              {footerSocials.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#A89EC2]">
          <p>© 2026 Syed Umer Hayat Kakakhel. All rights reserved.</p>
          <button
            type="button"
            onClick={onOpenStudioAdmin}
            className="text-[#C7BDD9] hover:text-white transition-colors cursor-pointer"
          >
            Studio Admin
          </button>
        </div>
      </div>
    </footer>
  );
}
