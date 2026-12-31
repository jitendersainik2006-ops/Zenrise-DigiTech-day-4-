import React from 'react';
import { ArrowUpRight, Mail, MessageCircle, Phone } from 'lucide-react';
import { COMPANY_INFO, SERIES_PROJECTS } from '../data/contactData';

export const Footer: React.FC = () => {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand-col">
          <a href="#top" className="footer-logo-lockup">
            <img
              src={COMPANY_INFO.logoPath}
              alt={`${COMPANY_INFO.name} official logo`}
              className="footer-logo"
            />
            <div>
              <strong className="footer-company">{COMPANY_INFO.name}</strong>
              <p className="footer-tagline">{COMPANY_INFO.tagline}</p>
            </div>
          </a>
        </div>

        <div className="footer-col">
          <h4>Contact Details</h4>
          <ul>
            <li>
              <a href={COMPANY_INFO.emails[0].href}>
                <Mail size={14} /> {COMPANY_INFO.emails[0].address}
              </a>
            </li>
            <li>
              <a href={COMPANY_INFO.emails[1].href}>
                <Mail size={14} /> {COMPANY_INFO.emails[1].address}
              </a>
            </li>
            <li>
              <a href={COMPANY_INFO.phone.href}>
                <Phone size={14} /> {COMPANY_INFO.phone.display}
              </a>
            </li>
            <li>
              <a href={COMPANY_INFO.whatsapp.href} target="_blank" rel="noopener noreferrer">
                <MessageCircle size={14} /> WhatsApp {COMPANY_INFO.whatsapp.display}
              </a>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Page Sections</h4>
          <ul>
            <li><a href="#contact-channels">Direct Channels</a></li>
            <li><a href="#physics-studio">Gravity &amp; Wind Studio</a></li>
            <li><a href="#contact-form">Project Brief Form</a></li>
            <li><a href="#office-location">Office Location</a></li>
            <li>
              <a href={COMPANY_INFO.officialWebsite} target="_blank" rel="noopener noreferrer">
                Official Website <ArrowUpRight size={13} />
              </a>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Explore Zenrise</h4>
          <ul>
            {SERIES_PROJECTS.map((item) => (
              <li key={item.code} className="footer-series-item">
                <span className="footer-series-day">{item.code}</span>
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} {COMPANY_INFO.name} All rights reserved.</span>
        <span>Zenrise DigiTech — Contact Us · Interactive Physics &amp; BFX/VFX</span>
      </div>
    </footer>
  );
};
