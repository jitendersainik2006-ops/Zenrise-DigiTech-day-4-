import React from 'react';
import { MapPin, Navigation, Clock, ExternalLink, Globe } from 'lucide-react';
import { COMPANY_INFO, OFFICE_LOCATION } from '../data/contactData';
import { InkReveal, MagneticButton } from '../vfx/VfxPrimitives';

export const OfficeLocation: React.FC<{ reducedMotion: boolean }> = ({ reducedMotion }) => {
  return (
    <section id="office-location" className="location-section">
      <div className="container">
        <InkReveal reducedMotion={reducedMotion}>
          <div className="section-header-dark">
            <span className="section-kicker">OFFICE LOCATION</span>
            <h2 className="section-title-dark">
              Connect with us in{' '}
              <span className="text-accent">{OFFICE_LOCATION.cityRegion}</span>
            </h2>
            <p className="section-lead-dark">
              Based in {OFFICE_LOCATION.cityRegion}, {COMPANY_INFO.name} partners with
              ambitious brands across India and globally.
            </p>
          </div>
        </InkReveal>

        <div className="location-card editorial-map-card">
          <div className="location-details-col">
            <div className="location-pin-badge">
              <MapPin size={18} className="text-accent" />
              <span>{OFFICE_LOCATION.cityRegion}</span>
            </div>

            <h3>{COMPANY_INFO.shortName} Studio</h3>
            <p>{OFFICE_LOCATION.note}</p>

            <div className="location-meta-list">
              <div className="location-meta-item">
                <Clock size={16} className="text-accent" />
                <span>Mon – Sat · Direct calls &amp; WhatsApp active</span>
              </div>
              <div className="location-meta-item">
                <Globe size={16} className="text-accent" />
                <a
                  href={COMPANY_INFO.officialWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="location-inline-link"
                >
                  {COMPANY_INFO.officialWebsite}
                </a>
              </div>
            </div>

            <div className="location-actions-row">
              <MagneticButton
                asLinkHref={OFFICE_LOCATION.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary-sm"
                reducedMotion={reducedMotion}
              >
                <Navigation size={15} />
                <span>Get Directions</span>
              </MagneticButton>

              <a
                href={OFFICE_LOCATION.viewMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost-sm"
              >
                <span>View on Google Maps</span>
                <ExternalLink size={14} />
              </a>
            </div>
          </div>

          <div className="location-map-frame-wrap">
            <iframe
              title={`Google Map of ${OFFICE_LOCATION.cityRegion}`}
              src={OFFICE_LOCATION.embedUrl}
              className="location-map-iframe"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
};
