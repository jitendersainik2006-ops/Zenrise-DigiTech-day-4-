import React from 'react';
import { ArrowDownRight, Mail, MessageCircle, Phone, Wind, Orbit } from 'lucide-react';
import { COMPANY_INFO, SERIES_PROJECTS } from '../data/contactData';
import { FlashlightStage, MagneticButton, ParticleTextBadge } from '../vfx/VfxPrimitives';

interface ContactHeroProps {
  reducedMotion: boolean;
  onJumpToGravity: () => void;
  onJumpToWind: () => void;
}

export const ContactHero: React.FC<ContactHeroProps> = ({
  reducedMotion,
  onJumpToGravity,
  onJumpToWind,
}) => {
  return (
    <section id="top" className="hero-section animated-gradient-bg">
      <FlashlightStage className="hero-flashlight-wrap" reducedMotion={reducedMotion}>
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="hero-eyebrow-row">
              <span className="eyebrow-dot" aria-hidden="true" />
              <span className="eyebrow-text">ZENRISE DIGITECH PVT. LTD. · DAY 04</span>
            </div>

            <div className="hero-particle-wrap">
              <ParticleTextBadge text="CONTACT ZENRISE" reducedMotion={reducedMotion} />
            </div>

            <h1 className="hero-title">
              Let’s build your next{' '}
              <span className="text-accent floating-ambient">extraordinary</span> digital leap.
            </h1>

            <p className="hero-subtitle">
              Reach our strategy, engineering, and creative growth team directly via email,
              phone, WhatsApp, or project brief — inside an interactive physics &amp; BFX studio.
            </p>

            <div className="hero-cta-row">
              <MagneticButton
                asLinkHref="#contact-form"
                className="btn-primary-lg"
                reducedMotion={reducedMotion}
              >
                <span>Open Project Brief</span>
                <ArrowDownRight size={18} />
              </MagneticButton>

              <MagneticButton
                asLinkHref={COMPANY_INFO.whatsapp.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost-lg"
                reducedMotion={reducedMotion}
              >
                <MessageCircle size={18} />
                <span>WhatsApp {COMPANY_INFO.whatsapp.display}</span>
              </MagneticButton>
            </div>

            <div className="hero-quick-links" aria-label="Direct contact shortcuts">
              <a href={COMPANY_INFO.emails[0].href} className="quick-link-pill">
                <Mail size={14} />
                <span>{COMPANY_INFO.emails[0].address}</span>
              </a>
              <a href={COMPANY_INFO.phone.href} className="quick-link-pill">
                <Phone size={14} />
                <span>{COMPANY_INFO.phone.display}</span>
              </a>
            </div>
          </div>

          <div className="hero-side-panel">
            <div className="hero-studio-card">
              <div className="studio-card-head">
                <img
                  src={COMPANY_INFO.logoPath}
                  alt="Zenrise DigiTech"
                  className="studio-card-logo"
                />
                <div>
                  <span className="studio-kicker">Interactive Experience</span>
                  <h2 className="studio-card-title">Physics &amp; Wind Controls</h2>
                </div>
              </div>

              <p className="studio-card-desc">
                Test our signature Google Gravity drop and interactive Wind Fan right below —
                every element automatically restores to its exact layout.
              </p>

              <div className="studio-trigger-grid">
                <button
                  type="button"
                  className="studio-trigger-btn"
                  onClick={onJumpToGravity}
                >
                  <Orbit size={18} className="trigger-icon" />
                  <div>
                    <strong>Google Gravity</strong>
                    <span>Drop &amp; bounce UI elements</span>
                  </div>
                </button>

                <button
                  type="button"
                  className="studio-trigger-btn"
                  onClick={onJumpToWind}
                >
                  <Wind size={18} className="trigger-icon" />
                  <div>
                    <strong>Wind &amp; Fan FX</strong>
                    <span>Spin blades &amp; scatter text</span>
                  </div>
                </button>
              </div>

              <div className="series-strip" aria-label="Zenrise website series">
                {SERIES_PROJECTS.map((item) => (
                  <div
                    key={item.day}
                    className={`series-pill ${item.day === 'DAY 04' ? 'is-active' : ''}`}
                  >
                    <span className="series-day">{item.day}</span>
                    <span className="series-label">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </FlashlightStage>
    </section>
  );
};
