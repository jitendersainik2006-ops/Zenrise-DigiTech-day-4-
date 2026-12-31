import React from 'react';
import { MapPin, Navigation, Clock } from 'lucide-react';
import { COMPANY_INFO } from '../data/contactData';
import { InkReveal } from '../vfx/VfxPrimitives';

export const OfficeLocation: React.FC<{ reducedMotion: boolean }> = ({ reducedMotion }) => {
  return (
    <section id="office-location" className="location-section">
      <div className="container">
        <InkReveal reducedMotion={reducedMotion}>
          <div className="section-header-dark">
            <span className="section-kicker">OFFICE LOCATION</span>
            <h2 className="section-title-dark">
              Visit <span className="text-accent">{COMPANY_INFO.shortName}</span>
            </h2>
            <p className="section-lead-dark">
              Our Google Maps embed and Get Directions module are ready for our exact
              verified office address.
            </p>
          </div>
        </InkReveal>

        <div className="location-card">
          <div className="location-details-col">
            <div className="location-pin-badge">
              <MapPin size={22} className="text-accent" />
              <span>Exact Office Location Pending</span>
            </div>

            <h3>Awaiting Official Office Coordinates</h3>
            <p>
              To guarantee 100% accuracy, we never display guessed or approximate map
              locations. Once the exact Zenrise DigiTech Pvt. Ltd. office address or Google
              Maps link is provided, the interactive map and one-click{' '}
              <strong>Get Directions</strong> button will appear here.
            </p>

            <div className="location-meta-list">
              <div className="location-meta-item">
                <Clock size={16} className="text-accent" />
                <span>Mon – Sat · Direct calls &amp; WhatsApp active</span>
              </div>
              <div className="location-meta-item">
                <Navigation size={16} className="text-accent" />
                <span>Get Directions · Pending exact address</span>
              </div>
            </div>
          </div>

          <div className="location-map-placeholder" role="region" aria-label="Office map placeholder">
            <div className="map-grid-bg" aria-hidden="true" />
            <div className="map-placeholder-content">
              <div className="map-pulse-pin">
                <MapPin size={28} />
              </div>
              <strong>Google Maps Embed Ready</strong>
              <span>Provide exact office address or Maps URL to activate live map &amp; directions</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
