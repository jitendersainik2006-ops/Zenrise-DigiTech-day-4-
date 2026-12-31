import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MessageCircle,
  Globe,
  Copy,
  Check,
  ArrowUpRight,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/contactData';
import {
  InkReveal,
  LiquidGlassCard,
  PaperBurnCard,
  GlassShatterCard,
} from '../vfx/VfxPrimitives';

export const ContactChannels: React.FC<{ reducedMotion: boolean }> = ({ reducedMotion }) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, value: string, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Clipboard may be unavailable in restricted contexts; fail silently
    }
  };

  return (
    <section id="contact-channels" className="channels-section">
      <div className="container">
        <InkReveal reducedMotion={reducedMotion}>
          <div className="section-header-dark">
            <span className="section-kicker">DIRECT CHANNELS</span>
            <h2 className="section-title-dark">
              Every line open. <span className="text-accent">Zero friction.</span>
            </h2>
            <p className="section-lead-dark">
              Connect with Zenrise DigiTech Pvt. Ltd. through our official email desks,
              direct phone line, or instant WhatsApp business channel.
            </p>
          </div>
        </InkReveal>

        <div className="channels-grid">
          {COMPANY_INFO.emails.map((email) => (
            <LiquidGlassCard
              key={email.id}
              className="channel-card"
              reducedMotion={reducedMotion}
            >
              <div className="channel-card-top">
                <span className="channel-icon-box">
                  <Mail size={20} />
                </span>
                <button
                  type="button"
                  className="copy-pill-btn"
                  onClick={(e) => handleCopy(email.id, email.address, e)}
                  aria-label={`Copy ${email.address}`}
                >
                  {copiedId === email.id ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copiedId === email.id ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <span className="channel-label">{email.label}</span>
              <p className="channel-sublabel">{email.sublabel}</p>
              <a href={email.href} className="channel-value-link">
                <span>{email.address}</span>
                <ArrowUpRight size={16} />
              </a>
            </LiquidGlassCard>
          ))}

          <LiquidGlassCard className="channel-card" reducedMotion={reducedMotion}>
            <div className="channel-card-top">
              <span className="channel-icon-box">
                <Phone size={20} />
              </span>
              <button
                type="button"
                className="copy-pill-btn"
                onClick={(e) => handleCopy('phone', COMPANY_INFO.phone.display, e)}
                aria-label={`Copy ${COMPANY_INFO.phone.display}`}
              >
                {copiedId === 'phone' ? <Check size={14} /> : <Copy size={14} />}
                <span>{copiedId === 'phone' ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
            <span className="channel-label">{COMPANY_INFO.phone.label}</span>
            <p className="channel-sublabel">{COMPANY_INFO.phone.sublabel}</p>
            <a href={COMPANY_INFO.phone.href} className="channel-value-link">
              <span>{COMPANY_INFO.phone.display}</span>
              <ArrowUpRight size={16} />
            </a>
          </LiquidGlassCard>

          <LiquidGlassCard className="channel-card channel-card-whatsapp" reducedMotion={reducedMotion}>
            <div className="channel-card-top">
              <span className="channel-icon-box is-accent">
                <MessageCircle size={20} />
              </span>
              <span className="channel-live-badge">Click to Chat</span>
            </div>
            <span className="channel-label">{COMPANY_INFO.whatsapp.label}</span>
            <p className="channel-sublabel">{COMPANY_INFO.whatsapp.sublabel}</p>
            <a
              href={COMPANY_INFO.whatsapp.href}
              target="_blank"
              rel="noopener noreferrer"
              className="channel-value-link"
            >
              <span>{COMPANY_INFO.whatsapp.display}</span>
              <ArrowUpRight size={16} />
            </a>
          </LiquidGlassCard>
        </div>

        {/* Interactive VFX Showcase Row: Paper Burn Reveal + Glass Shatter Transition */}
        <div className="vfx-feature-pair">
          <PaperBurnCard
            title="Official Web Portal & Response SLA"
            coverLabel="Ignite Paper Burn Reveal"
            className="vfx-info-card"
          >
            <div className="vfx-revealed-body">
              <div className="vfx-revealed-head">
                <Globe size={18} className="text-accent" />
                <span className="vfx-chip-tag">Official Website</span>
              </div>
              <h3>zenrisedigitech.com</h3>
              <p>
                Explore our full digital ecosystem, company profile, and active growth
                initiatives directly on our official portal.
              </p>
              <a
                href={COMPANY_INFO.officialWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="channel-value-link"
              >
                <span>Visit zenrisedigitech.com</span>
                <ArrowUpRight size={16} />
              </a>
            </div>
          </PaperBurnCard>

          <GlassShatterCard className="vfx-info-card glass-shatter-panel" reducedMotion={reducedMotion}>
            <div className="vfx-revealed-body">
              <div className="vfx-revealed-head">
                <span className="vfx-chip-tag">Glass Shatter Transition</span>
              </div>
              <h3>Built for Rapid Project Kickoff</h3>
              <p>
                Share your scope via the form below or message us on WhatsApp at{' '}
                <strong>{COMPANY_INFO.whatsapp.display}</strong> for a structured discovery call.
              </p>
              <a href="#contact-form" className="channel-value-link">
                <span>Jump to Contact Form</span>
                <ArrowUpRight size={16} />
              </a>
            </div>
          </GlassShatterCard>
        </div>
      </div>
    </section>
  );
};
