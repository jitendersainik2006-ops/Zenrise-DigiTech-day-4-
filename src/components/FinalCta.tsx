import React from 'react';
import { ArrowUpRight, Mail, MessageCircle, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/contactData';
import { InkReveal, MagneticButton } from '../vfx/VfxPrimitives';

export const FinalCta: React.FC<{ reducedMotion: boolean }> = ({ reducedMotion }) => {
  return (
    <section className="final-cta-section animated-gradient-bg">
      <div className="container">
        <InkReveal reducedMotion={reducedMotion}>
          <div className="final-cta-box">
            <span className="section-kicker">READY WHEN YOU ARE</span>
            <h2 className="final-cta-title">
              Turn your next conversation into{' '}
              <span className="text-accent">measurable growth.</span>
            </h2>
            <p className="final-cta-subtitle">
              Whether you need a high-converting website, full-funnel digital marketing, or
              a custom web/mobile product, Zenrise DigiTech Pvt. Ltd. is ready to partner.
            </p>

            <div className="final-cta-actions">
              <MagneticButton
                asLinkHref={COMPANY_INFO.emails[0].href}
                className="btn-primary-lg"
                reducedMotion={reducedMotion}
              >
                <Mail size={18} />
                <span>Email {COMPANY_INFO.emails[0].address}</span>
              </MagneticButton>

              <MagneticButton
                asLinkHref={COMPANY_INFO.whatsapp.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost-lg"
                reducedMotion={reducedMotion}
              >
                <MessageCircle size={18} />
                <span>Chat on WhatsApp</span>
              </MagneticButton>

              <MagneticButton
                asLinkHref={COMPANY_INFO.phone.href}
                className="btn-ghost-lg"
                reducedMotion={reducedMotion}
              >
                <Phone size={18} />
                <span>Call {COMPANY_INFO.phone.display}</span>
              </MagneticButton>
            </div>

            <a
              href={COMPANY_INFO.officialWebsite}
              target="_blank"
              rel="noopener noreferrer"
              className="final-site-link"
            >
              <span>Visit Official Website: {COMPANY_INFO.officialWebsite}</span>
              <ArrowUpRight size={15} />
            </a>
          </div>
        </InkReveal>
      </div>
    </section>
  );
};
