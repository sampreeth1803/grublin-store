import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, ExternalLink, Mail, MapPin, ShieldCheck } from 'lucide-react';
import { CustomCheckbox, SuccessCheck } from '../components/Transitions';
import { BUSINESS_INFO } from '../config/business';
import { useStore } from '../context/StoreContext';

export const ContactPage: React.FC = () => {
  const { pushToast } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Order / Shipping Support');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [consentError, setConsentError] = useState(false);
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || !message.trim()) {
      setFormError('Please fill in your name, a valid email address, and your message.');
      return;
    }
    if (!consent) {
      setConsentError(true);
      window.setTimeout(() => setConsentError(false), 650);
      return;
    }
    setSubmitted(true);
    pushToast('Message recorded locally (sandbox preview).', 'lime');
  };

  return (
    <div className="container" style={{ paddingBlock: 'clamp(2.5rem, 6vw, 4.5rem)' }}>
      <div style={{ maxWidth: 640, marginBottom: '2rem' }}>
        <span className="pill pill-lime" style={{ marginBottom: '0.7rem' }}>
          Business Details &amp; Support
        </span>
        <h1 className="font-display" style={{ fontSize: 'clamp(2.1rem, 4.2vw, 3.1rem)', marginBottom: '0.45rem' }}>
          Contact Grublin
        </h1>
        <p style={{ margin: 0, color: 'var(--ink-soft)' }}>
          Order help, damaged jar claims, bulk requests, veggie flavour ideas, or privacy/grievance inquiries.
        </p>
      </div>

      <div className="hero-grid" style={{ alignItems: 'start' }}>
        <form onSubmit={handleSubmit} className="panel" aria-label="Contact form">
          {submitted ? (
            <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
              <div style={{ marginBottom: '1rem' }}><SuccessCheck size={72} /></div>
              <h2 className="font-display" style={{ fontSize: '1.6rem', marginBottom: '0.5rem' }}>
                Thanks for reaching out, {name.split(' ')[0]}!
              </h2>
              <p style={{ color: 'var(--ink-soft)', marginBottom: '1.4rem' }}>
                In this sandbox build, messages are not yet transmitted to an email server. Connect AWS SES / API Gateway before launch — or reach us directly on Instagram <strong className="num">@grublin.in</strong>.
              </p>
              <button
                type="button"
                className="btn btn-soft"
                onClick={() => {
                  setSubmitted(false);
                  setMessage('');
                  setConsent(false);
                }}
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <h2 className="font-display" style={{ fontSize: '1.4rem' }}>Send a Message</h2>
              <p style={{ margin: '-0.5rem 0 0', fontSize: '0.86rem', color: 'var(--ink-muted)' }}>
                We only ask for your name, email, and message (data minimization).
              </p>

              <div className="field-group">
                <label htmlFor="cnt-name" className="field-label">Name *</label>
                <input
                  id="cnt-name"
                  type="text"
                  required
                  className="field-input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                />
              </div>

              <div className="field-group">
                <label htmlFor="cnt-email" className="field-label">Email *</label>
                <input
                  id="cnt-email"
                  type="email"
                  required
                  className="field-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                />
              </div>

              <div className="field-group">
                <label htmlFor="cnt-topic" className="field-label">Topic</label>
                <select
                  id="cnt-topic"
                  className="field-select"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                >
                  <option>Order / Shipping Support</option>
                  <option>Damaged / Missing Item Claim</option>
                  <option>Honest Product Feedback</option>
                  <option>Vote for Next Freeze-Dried Veggie</option>
                  <option>Bulk / Retail Inquiry</option>
                  <option>Privacy / Grievance Request</option>
                </select>
              </div>

              <div className="field-group">
                <label htmlFor="cnt-msg" className="field-label">Message *</label>
                <textarea
                  id="cnt-msg"
                  rows={4}
                  required
                  className="field-textarea"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can we help?"
                />
              </div>

              <CustomCheckbox
                id="cnt-consent"
                checked={consent}
                onChange={setConsent}
                error={consentError}
                required
              >
                I consent to Grublin using my name and email solely to reply to this inquiry, per the{' '}
                <Link to="/privacy-policy" style={{ color: 'var(--ink)', fontWeight: 700 }}>
                  Privacy Policy
                </Link>
                .
              </CustomCheckbox>

              {formError && (
                <p className="field-error" role="alert">
                  <AlertCircle size={15} />
                  <span>{formError}</span>
                </p>
              )}

              <button type="submit" className="btn btn-primary">
                Submit Message
              </button>
            </div>
          )}
        </form>

        {/* Mandatory Business Disclosures */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div className="panel">
            <h2 className="font-display" style={{ fontSize: '1.35rem', marginBottom: '0.85rem' }}>
              Registered Business Disclosures
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem', fontSize: '0.92rem', color: 'var(--ink-soft)' }}>
              <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'flex-start' }}>
                <MapPin size={18} color="var(--lime-text)" style={{ flexShrink: 0, marginTop: 3 }} aria-hidden="true" />
                <div>
                  <strong style={{ color: 'var(--ink)' }}>{BUSINESS_INFO.legalEntityName}</strong><br />
                  {BUSINESS_INFO.registeredAddress}
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'flex-start' }}>
                <Mail size={18} color="var(--mango-text)" style={{ flexShrink: 0, marginTop: 3 }} aria-hidden="true" />
                <div>
                  <strong style={{ color: 'var(--ink)' }}>{BUSINESS_INFO.supportEmail}</strong><br />
                  {BUSINESS_INFO.supportPhone} · {BUSINESS_INFO.supportHours}
                </div>
              </div>
              <div style={{ fontSize: '0.86rem', paddingTop: '0.5rem', borderTop: '1px solid var(--line)' }}>
                <strong>FSSAI License/Reg No.:</strong> {BUSINESS_INFO.fssaiNumber}<br />
                <strong>GSTIN:</strong> {BUSINESS_INFO.gstin}<br />
                <strong>Country of Origin:</strong> {BUSINESS_INFO.countryOfOrigin}
              </div>
            </div>
            <a
              href={BUSINESS_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-soft btn-sm"
              style={{ marginTop: '1rem' }}
            >
              <span>Instagram {BUSINESS_INFO.instagramHandle}</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </div>

          <div className="panel-soft">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <ShieldCheck size={19} color="var(--berry-text)" aria-hidden="true" />
              <h2 className="font-display" style={{ fontSize: '1.18rem' }}>
                Grievance Officer (E-Commerce Rules, 2020)
              </h2>
            </div>
            <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--ink-soft)' }}>
              <strong>Name:</strong> {BUSINESS_INFO.grievanceOfficer.name}<br />
              <strong>Email:</strong> {BUSINESS_INFO.grievanceOfficer.email}<br />
              <strong>Phone:</strong> {BUSINESS_INFO.grievanceOfficer.phone}<br />
              <strong>Acknowledgment:</strong> {BUSINESS_INFO.grievanceOfficer.ackTimeline}<br />
              <strong>Resolution:</strong> {BUSINESS_INFO.grievanceOfficer.resolutionTimeline}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
