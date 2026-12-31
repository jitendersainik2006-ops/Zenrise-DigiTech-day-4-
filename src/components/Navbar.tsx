import React, { useState } from 'react';
import { Menu, X, Sparkles, ArrowUpRight, PauseCircle, PlayCircle } from 'lucide-react';
import { COMPANY_INFO } from '../data/contactData';
import { MagneticButton } from '../vfx/VfxPrimitives';

interface NavbarProps {
  reducedMotion: boolean;
  onToggleMotion: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ reducedMotion, onToggleMotion }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Channels', href: '#contact-channels' },
    { label: 'Gravity & Wind', href: '#physics-studio' },
    { label: 'Send Inquiry', href: '#contact-form' },
    { label: 'Location', href: '#office-location' },
  ];

  return (
    <header className="site-navbar">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <div className="container navbar-inner">
        <a href="#top" className="brand-lockup" aria-label={COMPANY_INFO.name}>
          <img
            src={COMPANY_INFO.logoPath}
            alt={`${COMPANY_INFO.name} official logo`}
            className="brand-logo"
          />
          <div className="brand-meta">
            <span className="brand-name">{COMPANY_INFO.shortName}</span>
            <span className="brand-day-pill">DAY 04 · CONTACT</span>
          </div>
        </a>

        <nav className="nav-desktop" aria-label="Primary navigation">
          {navLinks.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="motion-toggle-btn"
            onClick={onToggleMotion}
            aria-pressed={reducedMotion}
            title={reducedMotion ? 'Enable full animations & physics' : 'Reduce motion & animations'}
          >
            {reducedMotion ? <PlayCircle size={16} /> : <PauseCircle size={16} />}
            <span>{reducedMotion ? 'Motion Off' : 'Motion On'}</span>
          </button>

          <a
            href={COMPANY_INFO.officialWebsite}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-website-link"
          >
            <span>zenrisedigitech.com</span>
            <ArrowUpRight size={14} />
          </a>

          <MagneticButton
            asLinkHref="#contact-form"
            className="btn-primary-sm nav-cta-desktop"
            reducedMotion={reducedMotion}
          >
            <Sparkles size={15} />
            <span>Start Project</span>
          </MagneticButton>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mobile-drawer" role="dialog" aria-label="Mobile navigation">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="mobile-nav-link"
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            href={COMPANY_INFO.officialWebsite}
            target="_blank"
            rel="noopener noreferrer"
            className="mobile-nav-link"
            onClick={() => setMenuOpen(false)}
          >
            Official Website <ArrowUpRight size={15} />
          </a>
          <a
            href="#contact-form"
            className="btn-primary-full"
            onClick={() => setMenuOpen(false)}
          >
            Start a Project
          </a>
        </div>
      )}
    </header>
  );
};
