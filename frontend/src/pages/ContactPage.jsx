import { useRef, useState } from 'react';
import { CONTACT_INFO } from '../data/siteData';
import { useHighlightTarget } from '../hooks/useHighlightTarget';
import { submitContact } from '../services/api';

const EMAIL_PATTERN = /^\S+@\S+\.\S+$/;

export default function ContactPage() {
  useHighlightTarget();

  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({ name: false, email: false, message: false });
  const [status, setStatus] = useState({ type: '', text: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const messageRef = useRef(null);

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: false }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const nextErrors = {
      name: !formData.name.trim(),
      email: !formData.email.trim() || !EMAIL_PATTERN.test(formData.email),
      message: !formData.message.trim(),
    };

    setErrors(nextErrors);

    if (nextErrors.name || nextErrors.email || nextErrors.message) {
      setStatus({
        type: 'err',
        text: 'Please fill in every field with a valid email address.',
      });
      if (nextErrors.name) nameRef.current?.focus();
      else if (nextErrors.email) emailRef.current?.focus();
      else if (nextErrors.message) messageRef.current?.focus();
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: '', text: '' });

    try {
      const response = await submitContact({
        name: formData.name.trim(),
        email: formData.email.trim(),
        message: formData.message.trim(),
      });
      setStatus({
        type: 'ok',
        text: response.message,
      });
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      setStatus({
        type: 'err',
        text: error.message || 'Unable to send message right now. Please try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="page-sec alt">
      <h1>Contact Us</h1>

      <div className="grid g2">
        <form id="form" className="card" noValidate onSubmit={handleSubmit}>
          <label>
            Name
            <input
              ref={nameRef}
              id="fn"
              required
              autoComplete="name"
              value={formData.name}
              onChange={handleChange('name')}
              className={errors.name ? 'bad' : undefined}
            />
          </label>
          <label>
            Email
            <input
              ref={emailRef}
              id="fe"
              type="email"
              required
              autoComplete="email"
              value={formData.email}
              onChange={handleChange('email')}
              className={errors.email ? 'bad' : undefined}
            />
          </label>
          <label>
            Message
            <textarea
              ref={messageRef}
              id="fm"
              rows={4}
              required
              value={formData.message}
              onChange={handleChange('message')}
              className={errors.message ? 'bad' : undefined}
            />
          </label>
          <p id="msg" role="status" className={status.type || undefined}>
            {status.text}
          </p>
          <button className="btn" type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Sending...' : 'Send message'}
          </button>
        </form>

        <div className="card contact-info-card">
          <h3>Email</h3>
          <p>
            <a href={`mailto:${CONTACT_INFO.email}`}>{CONTACT_INFO.email}</a>
          </p>
          <h3>Follow us</h3>
          <div className="social">
            {CONTACT_INFO.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
