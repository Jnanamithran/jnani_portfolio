import { useEffect, useState } from 'react';
import { useReveal } from '../utils/useReveal';
import { sendContactMessage } from '../services/contact';
import Button from '../components/ui/Button';

const CONTACT_COOLDOWN_MS = 30_000;
const CONTACT_COOLDOWN_KEY = 'jn4ni-contact-last-sent';

function readCooldownRemaining() {
  try {
    const lastSent = window.localStorage.getItem(CONTACT_COOLDOWN_KEY);
    if (!lastSent) return 0;
    return Math.max(0, Math.ceil((Number(lastSent) + CONTACT_COOLDOWN_MS - Date.now()) / 1000));
  } catch (error) {
    console.error('Unable to read the contact form cooldown.', error);
    return 0;
  }
}

const FIELDS = [
  { name: 'name', label: 'Name', type: 'text', placeholder: 'Your name', autoComplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', placeholder: 'you@example.com', autoComplete: 'email' },
];

const SOCIAL_LINKS = [
  { label: 'GitHub', href: 'https://github.com/Jnanamithran' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/jnanamithran/' },
];

export default function Contact() {
  const sectionRef = useReveal();
  const formRef = useReveal(0.1);
  const [values, setValues] = useState({ name: '', email: '', message: '', website: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [submitError, setSubmitError] = useState('');
  const [cooldownRemaining, setCooldownRemaining] = useState(readCooldownRemaining);

  useEffect(() => {
    if (cooldownRemaining <= 0) return undefined;

    const timer = window.setTimeout(() => {
      setCooldownRemaining(remaining => Math.max(0, remaining - 1));
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [cooldownRemaining]);

  const validate = () => {
    const nextErrors = {};
    if (!values.name.trim()) nextErrors.name = 'Name is required.';
    if (!values.email.trim()) nextErrors.email = 'Email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) nextErrors.email = 'Enter a valid email address.';
    if (!values.message.trim()) nextErrors.message = 'Message is required.';
    else if (values.message.trim().length < 10) nextErrors.message = 'Add a little more detail (at least 10 characters).';
    return nextErrors;
  };

  const handleChange = event => {
    const { name, value } = event.target;
    setValues(current => ({ ...current, [name]: value }));
    if (errors[name]) setErrors(current => ({ ...current, [name]: undefined }));
  };

  const handleSubmit = async event => {
    event.preventDefault();
    if (values.website.trim()) {
      setSubmitError('Unable to send your message. Please email me directly.');
      setStatus('error');
      return;
    }
    if (cooldownRemaining > 0) return;

    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitError('');
    setStatus('loading');
    try {
      const { name, email, message } = values;
      await sendContactMessage({ name, email, message });
      setCooldownRemaining(Math.ceil(CONTACT_COOLDOWN_MS / 1000));
      try {
        window.localStorage.setItem(CONTACT_COOLDOWN_KEY, String(Date.now()));
      } catch (error) {
        console.error('Unable to save the contact form cooldown.', error);
      }

      // Celebrate with instant 'sent' button feedback first
      setStatus('sent');
      setValues({ name: '', email: '', message: '', website: '' });

      // Smoothly transition into the success card after the checkmark finishes
      window.setTimeout(() => {
        setStatus('success');
      }, 850);
    } catch (error) {
      console.error('Contact form submission failed.', error);
      const detail = error?.text || (error instanceof Error ? error.message : '');
      if (detail && detail.includes('Invalid grant')) {
        setSubmitError('Email service needs authorization. Please reconnect your Gmail account in your EmailJS dashboard.');
      } else if (detail) {
        setSubmitError(detail);
      } else {
        setSubmitError('The message could not be sent. Please try again or email me directly.');
      }
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="section-space section-alt">
      <div className="content-width">
        <div ref={sectionRef} className="reveal section-heading">
          <div>
            <span className="section-label">06 — Contact</span>
            <div className="section-rule" />
          </div>
        </div>

        <div className="contact-layout">
          <div className="contact-copy">
            <span className="contact-availability">
              <span aria-hidden="true" />
              Open to opportunities
            </span>
            <h2 className="display-heading">Have a good problem to solve?</h2>
            <p>
              I’m open to internship opportunities, thoughtful collaborations, and conversations
              about building useful software.
            </p>
            <a className="contact-email" href="mailto:jnanamithranm@gmail.com">
              jnanamithranm@gmail.com <span aria-hidden="true">↗</span>
            </a>
            <div className="contact-socials">
              {SOCIAL_LINKS.map(link => (
                <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.label} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>

          <div ref={formRef} className="reveal contact-form-wrap">
            {status === 'success' ? (
              <div className="contact-success" role="status">
                <div className="contact-success-badge" aria-hidden="true">
                  <div className="badge-pulse-ring" />
                  <div className="badge-pulse-ring badge-pulse-ring--outer" />
                  <div className="badge-core">
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" className="success-check-path" />
                    </svg>
                  </div>
                </div>

                <div className="contact-success-content">
                  <span className="section-label">MESSAGE DELIVERED</span>
                  <h3 className="contact-success-title">Thanks for reaching out!</h3>
                  <p className="contact-success-desc">
                    Your inquiry has been sent directly to Jnanamithran. I’ll review your note and respond as soon as possible.
                  </p>
                  <div className="contact-success-dispatch">
                    <span className="dispatch-dot" aria-hidden="true" />
                    <span>Direct dispatch: <strong>jnanamithranm@gmail.com</strong></span>
                  </div>
                </div>

                <button
                  type="button"
                  className="contact-reset-btn"
                  onClick={() => {
                    setStatus('idle');
                    setSubmitError('');
                  }}
                >
                  <span>Send another message</span>
                  <span className="reset-icon" aria-hidden="true">↺</span>
                </button>
              </div>
            ) : (
              <form
                className="contact-form"
                onSubmit={handleSubmit}
                noValidate
                aria-busy={status === 'loading'}
                data-gramm="false"
                data-gramm_editor="false"
                data-enable-grammarly="false"
              >
                <div className="contact-honeypot" aria-hidden="true">
                  <label htmlFor="contact-website">Leave this field empty</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    value={values.website}
                    onChange={handleChange}
                    tabIndex="-1"
                    autoComplete="off"
                  />
                </div>
                {FIELDS.map(field => (
                  <div className="contact-field" key={field.name}>
                    <label htmlFor={`contact-${field.name}`}>{field.label}</label>
                    <input
                      id={`contact-${field.name}`}
                      type={field.type}
                      name={field.name}
                      value={values[field.name]}
                      onChange={handleChange}
                      placeholder={field.placeholder}
                      autoComplete={field.autoComplete}
                      required
                      data-gramm="false"
                      data-gramm_editor="false"
                      data-enable-grammarly="false"
                      aria-invalid={Boolean(errors[field.name])}
                      aria-describedby={errors[field.name] ? `contact-${field.name}-error` : undefined}
                    />
                    {errors[field.name] && (
                      <p id={`contact-${field.name}-error`} className="contact-error">
                        {errors[field.name]}
                      </p>
                    )}
                  </div>
                ))}

                <div className="contact-field">
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={values.message}
                    onChange={handleChange}
                    placeholder="What are you working on?"
                    rows={4}
                    required
                    data-gramm="false"
                    data-gramm_editor="false"
                    data-enable-grammarly="false"
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  />
                  {errors.message && (
                    <p id="contact-message-error" className="contact-error">{errors.message}</p>
                  )}
                </div>

                {status === 'error' && (
                  <p className="contact-error" role="alert">
                    {submitError || 'The message couldn’t be sent. Please try again or email me directly.'}
                  </p>
                )}

                {cooldownRemaining > 0 && (
                  <p className="contact-cooldown" role="status" aria-live="polite">
                    You can send another message in {cooldownRemaining} seconds.
                  </p>
                )}

                <Button
                  type="submit"
                  className={`contact-submit ${status === 'loading' ? 'contact-submit--loading' : ''} ${status === 'sent' ? 'contact-submit--sent' : ''}`}
                  disabled={status === 'loading' || status === 'sent' || cooldownRemaining > 0}
                >
                  {status === 'loading' ? (
                    <>
                      <span className="contact-submit-label">
                        Sending message
                        <span className="contact-dots" aria-hidden="true">
                          <span className="dot dot-1">.</span>
                          <span className="dot dot-2">.</span>
                          <span className="dot dot-3">.</span>
                        </span>
                      </span>
                      <svg className="contact-btn-icon contact-spinner-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" opacity="0.25" />
                        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeDasharray="36" strokeDashoffset="18" strokeLinecap="round" className="spinner-stroke" />
                      </svg>
                    </>
                  ) : status === 'sent' ? (
                    <>
                      <span className="contact-submit-label">Message Sent!</span>
                      <svg className="contact-btn-icon contact-check-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <polyline points="20 6 9 17 4 12" className="check-path" />
                      </svg>
                    </>
                  ) : cooldownRemaining > 0 ? (
                    <>
                      <span className="contact-submit-label">Wait {cooldownRemaining}s</span>
                      <span aria-hidden="true">⏳</span>
                    </>
                  ) : (
                    <>
                      <span className="contact-submit-label">Send message</span>
                      <svg className="contact-btn-icon contact-plane-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <line x1="22" y1="2" x2="11" y2="13" />
                        <polygon points="22 2 15 22 11 13 2 9 22 2" />
                      </svg>
                    </>
                  )}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
