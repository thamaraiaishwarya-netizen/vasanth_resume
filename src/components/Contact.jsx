import { useState } from 'react';
import {
  FiAlertCircle,
  FiCheckCircle,
  FiDownload,
  FiMail,
  FiMapPin,
  FiPhone,
  FiSend,
} from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import './Contact.css';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const WHATSAPP_NUMBER = '919080662078';
const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

const EMAIL_RE = /^[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,63}$/;

function buildWhatsAppMessage({ name, email, subject, message }) {
  return [
    'Hello Vasanthakumar,',
    '',
    'You have received a new portfolio enquiry!',
    '',
    `Name: ${name.trim()}`,
    '',
    `Email: ${email.trim()}`,
    '',
    `Subject: ${subject.trim()}`,
    '',
    `Message: ${message.trim()}`,
    '',
    'Sent from your professional portfolio website.',
  ].join('\n');
}

function buildWhatsAppUrl(values) {
  const formattedMessage = buildWhatsAppMessage(values);
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(formattedMessage)}`;
}

function validateForm(values) {
  const errors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();

  if (name.length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  } else if (name.length > 100) {
    errors.name = 'Name must be 100 characters or fewer.';
  }

  if (!email || !EMAIL_RE.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (subject.length < 3) {
    errors.subject = 'Please enter a subject (at least 3 characters).';
  } else if (subject.length > 140) {
    errors.subject = 'Subject must be 140 characters or fewer.';
  }

  if (message.length < 10) {
    errors.message = 'Please enter a message (at least 10 characters).';
  } else if (message.length > 3000) {
    errors.message = 'Message must be 3,000 characters or fewer.';
  }

  return errors;
}

export default function Contact() {
  const [sectionRef, isVisible] = useReveal();
  const { personal } = portfolioData;

  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [feedback, setFeedback] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
    if (feedback) {
      setFeedback(null);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setFeedback({
        type: 'error',
        text: 'Please review and fix the highlighted fields before submitting.',
      });
      return;
    }

    setErrors({});
    const whatsappUrl = buildWhatsAppUrl(form);
    const whatsappWindow = window.open(whatsappUrl, '_blank');

    if (whatsappWindow) {
      whatsappWindow.opener = null;
      setFeedback({
        type: 'success',
        text: 'Opening WhatsApp to send your message...',
      });
      setForm(INITIAL_FORM);
    } else {
      setFeedback({
        type: 'warning',
        text: 'Your browser blocked the WhatsApp tab from opening automatically. Click the link below to open WhatsApp with your pre-filled message.',
        whatsappUrl,
      });
    }
  };

  return (
    <section id="contact" className="section section--alt">
      <div className={`container reveal ${isVisible ? 'is-visible' : ''}`} ref={sectionRef}>
        <div className="section-header">

          <h2 className="section-title">Contact Me</h2>
          <p className="section-subtitle">
            Interested in discussing a Mechanical Design Engineer role, CAD/CAM/CAE collaboration, or engineering project? Reach out directly or use the form below.
          </p>
        </div>

        <div className="contact__grid">
          <aside className="contact__info">
            <div className="contact__info-card">
              <h3>Contact Details</h3>
              <p className="contact__info-lead">
                Open to engineering opportunities across automotive, aerospace, and industrial machinery sectors.
              </p>

              <div className="contact__details">
                <a href={personal.emailHref} className="contact__detail-item">
                  <span className="contact__detail-icon" aria-hidden="true">
                    <FiMail />
                  </span>
                  <div>
                    <span className="contact__detail-label">Email</span>
                    <strong>{personal.email}</strong>
                  </div>
                </a>

                <a href={personal.phoneHref} className="contact__detail-item">
                  <span className="contact__detail-icon" aria-hidden="true">
                    <FiPhone />
                  </span>
                  <div>
                    <span className="contact__detail-label">Phone</span>
                    <strong>{personal.phone}</strong>
                  </div>
                </a>

                <div className="contact__detail-item">
                  <span className="contact__detail-icon" aria-hidden="true">
                    <FiMapPin />
                  </span>
                  <div>
                    <span className="contact__detail-label">Location</span>
                    <strong>{personal.location}</strong>
                  </div>
                </div>
              </div>

              <a
                href={personal.resumeUrl}
                download={personal.resumeFileName}
                className="btn btn--glass contact__cv-btn"
              >
                <FiDownload />
                <span>Download Resume PDF</span>
              </a>

              <p className="contact__smtp-note">
                Submitting this form opens WhatsApp (<code>{personal.phone}</code>) with your enquiry pre-filled so you can review and click Send directly.
              </p>
            </div>
          </aside>

          <form className="contact__form" onSubmit={handleSubmit} noValidate>

            <div className="contact__row">
              <div className="form-group">
                <label htmlFor="contact-name">
                  Name <span aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="Your full name"
                  value={form.name}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'error-name' : undefined}
                  autoComplete="name"
                />
                {errors.name && (
                  <span id="error-name" className="form-error">
                    {errors.name}
                  </span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="contact-email">
                  Email <span aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="you@company.com"
                  value={form.email}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'error-email' : undefined}
                  autoComplete="email"
                />
                {errors.email && (
                  <span id="error-email" className="form-error">
                    {errors.email}
                  </span>
                )}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="contact-subject">
                Subject <span aria-hidden="true">*</span>
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                placeholder="Job opportunity, CAD/CAE inquiry, etc."
                value={form.subject}
                onChange={handleChange}
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? 'error-subject' : undefined}
              />
              {errors.subject && (
                <span id="error-subject" className="form-error">
                  {errors.subject}
                </span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="contact-message">
                Message <span aria-hidden="true">*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                placeholder="Write your message here..."
                value={form.message}
                onChange={handleChange}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'error-message' : undefined}
              />
              {errors.message && (
                <span id="error-message" className="form-error">
                  {errors.message}
                </span>
              )}
            </div>

            {feedback && (
              <div
                className={`contact__feedback contact__feedback--${feedback.type}`}
                role="status"
                aria-live="polite"
              >
                {feedback.type === 'success' ? (
                  <FiCheckCircle aria-hidden="true" />
                ) : (
                  <FiAlertCircle aria-hidden="true" />
                )}
                <div>
                  <p>{feedback.text}</p>
                  {feedback.whatsappUrl && (
                    <a
                      href={feedback.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact__mailto-link"
                    >
                      Open WhatsApp with your pre-filled message →
                    </a>
                  )}
                </div>
              </div>
            )}

            <button
              type="submit"
              className="btn btn--primary contact__submit"
            >
              <FiSend />
              <span>Send Message</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
