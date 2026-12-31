import React, { useState } from 'react';
import {
  Send,
  AlertCircle,
  Mail,
  MessageCircle,
  Copy,
  Check,
  Info,
  Loader2,
} from 'lucide-react';
import { BUDGET_OPTIONS, COMPANY_INFO, SERVICE_OPTIONS } from '../data/contactData';
import { InkReveal, MagneticButton } from '../vfx/VfxPrimitives';

interface FormValues {
  fullName: string;
  businessEmail: string;
  phoneNumber: string;
  companyName: string;
  serviceRequired: string;
  projectBudget: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = {
  fullName: '',
  businessEmail: '',
  phoneNumber: '',
  companyName: '',
  serviceRequired: '',
  projectBudget: 'Not decided yet',
  message: '',
};

export const ContactFormSection: React.FC<{ reducedMotion: boolean }> = ({
  reducedMotion,
}) => {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [preparedSummary, setPreparedSummary] = useState<string | null>(null);
  const [copiedBrief, setCopiedBrief] = useState(false);

  const validate = (data: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (!data.fullName.trim() || data.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name (at least 2 characters).';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.businessEmail.trim() || !emailRegex.test(data.businessEmail.trim())) {
      next.businessEmail = 'Please enter a valid business email address.';
    }
    const digits = data.phoneNumber.replace(/\D/g, '');
    if (!data.phoneNumber.trim() || digits.length < 7) {
      next.phoneNumber = 'Please enter a valid phone number (at least 7 digits).';
    }
    if (!data.serviceRequired) {
      next.serviceRequired = 'Please select the service you require.';
    }
    if (!data.message.trim() || data.message.trim().length < 12) {
      next.message = 'Please share a brief message (at least 12 characters).';
    }
    return next;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setPreparedSummary(null);
      return;
    }

    setIsSubmitting(true);
    window.setTimeout(() => {
      const formatted = [
        `Name: ${values.fullName.trim()}`,
        `Email: ${values.businessEmail.trim()}`,
        `Phone: ${values.phoneNumber.trim()}`,
        `Company: ${values.companyName.trim() || 'Not specified'}`,
        `Service: ${values.serviceRequired}`,
        `Budget: ${values.projectBudget || 'Not decided yet'}`,
        `Message:\n${values.message.trim()}`,
      ].join('\n');

      setPreparedSummary(formatted);
      setIsSubmitting(false);
    }, 450);
  };

  const mailtoHref = preparedSummary
    ? `mailto:${COMPANY_INFO.emails[0].address}?subject=${encodeURIComponent(
        `Project Inquiry: ${values.serviceRequired} — ${values.fullName}`
      )}&body=${encodeURIComponent(preparedSummary)}`
    : COMPANY_INFO.emails[0].href;

  const whatsappHref = preparedSummary
    ? `${COMPANY_INFO.whatsapp.href}?text=${encodeURIComponent(
        `Hello Zenrise DigiTech, here is my project inquiry:\n\n${preparedSummary}`
      )}`
    : COMPANY_INFO.whatsapp.href;

  const handleCopyBrief = async () => {
    if (!preparedSummary) return;
    try {
      await navigator.clipboard.writeText(preparedSummary);
      setCopiedBrief(true);
      window.setTimeout(() => setCopiedBrief(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <section id="contact-form" className="form-section-light">
      <div className="container form-layout-grid">
        <InkReveal reducedMotion={reducedMotion} className="form-intro-col">
          <span className="section-kicker-light">PROJECT BRIEF</span>
          <h2 className="section-title-light">
            Tell us what you’re <span className="text-accent">building.</span>
          </h2>
          <p className="section-lead-light">
            Complete this structured brief so our team at Zenrise DigiTech Pvt. Ltd. can
            prepare the right technical and growth roadmap for your business.
          </p>

          <div className="form-sidebar-cards">
            <div className="light-info-card">
              <span className="light-info-label">Official Email Desk</span>
              <a href={COMPANY_INFO.emails[0].href} className="light-info-link">
                {COMPANY_INFO.emails[0].address}
              </a>
              <a href={COMPANY_INFO.emails[1].href} className="light-info-sublink">
                {COMPANY_INFO.emails[1].address}
              </a>
            </div>

            <div className="light-info-card">
              <span className="light-info-label">Call or WhatsApp</span>
              <a href={COMPANY_INFO.phone.href} className="light-info-link">
                {COMPANY_INFO.phone.display}
              </a>
              <a
                href={COMPANY_INFO.whatsapp.href}
                target="_blank"
                rel="noopener noreferrer"
                className="light-info-sublink"
              >
                WhatsApp: {COMPANY_INFO.whatsapp.display}
              </a>
            </div>
          </div>
        </InkReveal>

        <div className="form-card-light">
          <form onSubmit={handleSubmit} noValidate aria-label="Zenrise DigiTech Contact Form">
            <div className="form-row-two">
              <div className="form-field">
                <label htmlFor="fullName">
                  Full Name <span className="req-star" aria-hidden="true">*</span>
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  placeholder="e.g. Aarav Sharma"
                  value={values.fullName}
                  onChange={(e) => handleChange('fullName', e.target.value)}
                  aria-required="true"
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={errors.fullName ? 'fullName-err' : undefined}
                />
                {errors.fullName && (
                  <span id="fullName-err" className="field-error" role="alert">
                    <AlertCircle size={14} /> {errors.fullName}
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="businessEmail">
                  Business Email <span className="req-star" aria-hidden="true">*</span>
                </label>
                <input
                  id="businessEmail"
                  name="businessEmail"
                  type="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  value={values.businessEmail}
                  onChange={(e) => handleChange('businessEmail', e.target.value)}
                  aria-required="true"
                  aria-invalid={Boolean(errors.businessEmail)}
                  aria-describedby={errors.businessEmail ? 'businessEmail-err' : undefined}
                />
                {errors.businessEmail && (
                  <span id="businessEmail-err" className="field-error" role="alert">
                    <AlertCircle size={14} /> {errors.businessEmail}
                  </span>
                )}
              </div>
            </div>

            <div className="form-row-two">
              <div className="form-field">
                <label htmlFor="phoneNumber">
                  Phone Number <span className="req-star" aria-hidden="true">*</span>
                </label>
                <input
                  id="phoneNumber"
                  name="phoneNumber"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+91 98XXXXXXXX"
                  value={values.phoneNumber}
                  onChange={(e) => handleChange('phoneNumber', e.target.value)}
                  aria-required="true"
                  aria-invalid={Boolean(errors.phoneNumber)}
                  aria-describedby={errors.phoneNumber ? 'phoneNumber-err' : undefined}
                />
                {errors.phoneNumber && (
                  <span id="phoneNumber-err" className="field-error" role="alert">
                    <AlertCircle size={14} /> {errors.phoneNumber}
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="companyName">
                  Company Name <span className="opt-tag">(Optional)</span>
                </label>
                <input
                  id="companyName"
                  name="companyName"
                  type="text"
                  autoComplete="organization"
                  placeholder="Your organization"
                  value={values.companyName}
                  onChange={(e) => handleChange('companyName', e.target.value)}
                />
              </div>
            </div>

            <div className="form-row-two">
              <div className="form-field">
                <label htmlFor="serviceRequired">
                  Service Required <span className="req-star" aria-hidden="true">*</span>
                </label>
                <select
                  id="serviceRequired"
                  name="serviceRequired"
                  value={values.serviceRequired}
                  onChange={(e) => handleChange('serviceRequired', e.target.value)}
                  aria-required="true"
                  aria-invalid={Boolean(errors.serviceRequired)}
                  aria-describedby={errors.serviceRequired ? 'serviceRequired-err' : undefined}
                >
                  <option value="">Select a service...</option>
                  {SERVICE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                {errors.serviceRequired && (
                  <span id="serviceRequired-err" className="field-error" role="alert">
                    <AlertCircle size={14} /> {errors.serviceRequired}
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="projectBudget">
                  Project Budget <span className="opt-tag">(Optional)</span>
                </label>
                <select
                  id="projectBudget"
                  name="projectBudget"
                  value={values.projectBudget}
                  onChange={(e) => handleChange('projectBudget', e.target.value)}
                >
                  {BUDGET_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="message">
                Message <span className="req-star" aria-hidden="true">*</span>
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                placeholder="Tell us about your goals, timeline, and what success looks like..."
                value={values.message}
                onChange={(e) => handleChange('message', e.target.value)}
                aria-required="true"
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'message-err' : undefined}
              />
              {errors.message && (
                <span id="message-err" className="field-error" role="alert">
                  <AlertCircle size={14} /> {errors.message}
                </span>
              )}
            </div>

            <div className="form-submit-row">
              <MagneticButton
                type="submit"
                className="btn-primary-lg"
                disabled={isSubmitting}
                reducedMotion={reducedMotion}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={18} className="spin-icon" />
                    <span>Validating Brief...</span>
                  </>
                ) : (
                  <>
                    <Send size={17} />
                    <span>Prepare &amp; Send Inquiry</span>
                  </>
                )}
              </MagneticButton>
              <span className="form-req-note">* Required fields</span>
            </div>
          </form>

          {preparedSummary && (
            <div className="form-status-notice" role="status" aria-live="polite">
              <div className="status-notice-head">
                <Info size={18} className="text-accent" />
                <strong>Brief Validated — Backend Endpoint Not Connected</strong>
              </div>
              <p>
                This static site does not yet have a server-side form API connected, so your
                message was <strong>not</strong> transmitted to a server. Send your validated
                brief directly using one of the verified channels below:
              </p>
              <div className="status-notice-actions">
                <a href={mailtoHref} className="btn-primary-sm">
                  <Mail size={15} />
                  <span>Open in Email ({COMPANY_INFO.emails[0].address})</span>
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-dark-sm"
                >
                  <MessageCircle size={15} />
                  <span>Send via WhatsApp</span>
                </a>
                <button type="button" className="btn-outline-dark-sm" onClick={handleCopyBrief}>
                  {copiedBrief ? <Check size={15} /> : <Copy size={15} />}
                  <span>{copiedBrief ? 'Copied Brief' : 'Copy Brief'}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
