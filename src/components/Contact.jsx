import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Send, CheckCircle, AlertCircle, User, AtSign, MessageSquare, BookOpen, Copy, Check } from 'lucide-react';
import { personalInfo } from '../data/config';
import { useInView } from '../hooks/useInView';
import { sendContactEmail, validateContactForm } from '../services/emailService';

const initialForm = { name: '', email: '', subject: '', message: '' };
const initialErrors = { name: '', email: '', subject: '', message: '' };

function hasErrors(errors) {
  return Object.values(errors).some(Boolean);
}

export default function Contact({ theme }) {
  const [ref, inView] = useInView({ threshold: 0.1 });
  const [form, setForm] = useState(initialForm);
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState(initialErrors);
  const [validationAlert, setValidationAlert] = useState('');
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [errorMessage, setErrorMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const formRef = useRef(null);
  const isSubmittingRef = useRef(false);
  const isDark = theme === 'dark';
  const isSending = status === 'sending';

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    // Clear error on change
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
    if (validationAlert) setValidationAlert('');
    if (status === 'error') {
      setStatus('idle');
      setErrorMessage('');
    }
  };

  const buildMailtoUrl = () => {
    const subject = encodeURIComponent(`[Portfolio] ${form.subject}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
    );
    return `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Prevent duplicate concurrent sends or automated bot fills
    if (isSubmittingRef.current || isSending) return;
    if (honeypot.trim()) return;

    const newErrors = validateContactForm(form);
    setErrors(newErrors);
    if (hasErrors(newErrors)) {
      setValidationAlert('Please fix the highlighted fields and provide valid info.');
      const firstInvalidField = ['name', 'email', 'subject', 'message'].find(
        (key) => newErrors[key]
      );
      if (firstInvalidField) {
        document.getElementById(`contact-${firstInvalidField}`)?.focus();
      }
      return;
    }

    setValidationAlert('');
    isSubmittingRef.current = true;
    setStatus('sending');
    setErrorMessage('');

    try {
      await sendContactEmail({
        name: form.name,
        email: form.email,
        subject: form.subject,
        message: form.message,
        toEmail: personalInfo.email,
      });

      setStatus('success');
      setForm(initialForm);
      setErrors(initialErrors);
    } catch (err) {
      setStatus('error');
      setErrorMessage(
        err?.message || 'Unable to send your message right now. Please try again.'
      );
    } finally {
      isSubmittingRef.current = false;
    }
  };

  const fieldClass = (field) => `
    w-full px-4 py-3 rounded-xl border text-sm outline-none transition-all duration-200 focus-ring
    ${isDark
      ? `bg-dark-surface border-dark-border text-dark-text placeholder:text-dark-muted ${errors[field] ? 'border-red-500/60' : 'focus:border-accent/50'}`
      : `bg-light-surface border-light-border text-light-text placeholder:text-light-muted ${errors[field] ? 'border-red-500/60' : 'focus:border-accent/50'}`
    }
  `;

  const labelClass = `block text-sm font-medium mb-2 ${isDark ? 'text-dark-text' : 'text-light-text'}`;

  return (
    <section
      id="contact"
      className={`py-14 lg:py-20 ${isDark ? 'bg-dark-bg' : 'bg-light-bg'}`}
      aria-labelledby="contact-heading"
    >
      <div className="section-container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Header */}
          <div className="mb-10 text-center">
            <p className="section-label justify-center">
              <span className="w-8 h-px bg-accent inline-block" />
              Get In Touch
              <span className="w-8 h-px bg-accent inline-block" />
            </p>
            <h2 id="contact-heading" className="section-title mb-3">
              Have a Project or Opportunity in Mind?
            </h2>
            <p className={`max-w-2xl mx-auto text-sm sm:text-base ${isDark ? 'text-dark-muted' : 'text-light-muted'}`}>
              I&apos;m always interested in learning from new challenges, collaborating on meaningful
              projects, and exploring software development opportunities.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-8 max-w-5xl mx-auto">
            {/* Contact info */}
            <div className="lg:col-span-2 space-y-5">
              <div
                className={`p-6 rounded-2xl border space-y-5 ${
                  isDark ? 'bg-dark-card border-dark-border' : 'bg-light-card border-light-border'
                }`}
              >
                <h3 className={`font-semibold ${isDark ? 'text-dark-text' : 'text-light-text'}`}>
                  Contact Information
                </h3>

                <div className="flex items-center justify-between gap-2">
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className={`flex items-center gap-3 text-sm group flex-1 min-w-0 ${isDark ? 'text-dark-muted' : 'text-light-muted'}`}
                    aria-label={`Send email to ${personalInfo.email}`}
                  >
                    <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors">
                      <Mail size={18} className="text-accent" />
                    </div>
                    <div className="min-w-0">
                      <p className={`text-xs mb-0.5 ${isDark ? 'text-dark-muted' : 'text-light-muted'}`}>Email</p>
                      <p className={`font-medium text-xs sm:text-sm truncate group-hover:text-accent transition-colors ${isDark ? 'text-dark-text' : 'text-light-text'}`}>
                        {personalInfo.email}
                      </p>
                    </div>
                  </a>
                  <button
                    onClick={handleCopyEmail}
                    className={`flex-shrink-0 px-2.5 py-1.5 rounded-lg border text-xs font-medium flex items-center gap-1 transition-all duration-200 focus-ring ${
                      copiedEmail
                        ? 'bg-green-500/15 text-green-400 border-green-500/30'
                        : isDark
                          ? 'border-dark-border text-dark-muted hover:text-white hover:border-accent/40 bg-dark-surface'
                          : 'border-light-border text-light-muted hover:text-black hover:border-accent/40 bg-light-surface'
                    }`}
                    title="Copy email to clipboard"
                    aria-label="Copy email address"
                  >
                    {copiedEmail ? <Check size={12} className="text-green-400" /> : <Copy size={12} />}
                    <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-3 text-sm group ${isDark ? 'text-dark-muted' : 'text-light-muted'}`}
                  aria-label="GitHub profile (opens in new tab)"
                >
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors">
                    <Github size={18} className="text-accent" />
                  </div>
                  <div>
                    <p className={`text-xs mb-0.5 ${isDark ? 'text-dark-muted' : 'text-light-muted'}`}>GitHub</p>
                    <p className={`font-medium text-sm group-hover:text-accent transition-colors ${isDark ? 'text-dark-text' : 'text-light-text'}`}>
                      akashbaraskar
                    </p>
                  </div>
                </a>

                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-3 text-sm group ${isDark ? 'text-dark-muted' : 'text-light-muted'}`}
                  aria-label="LinkedIn profile (opens in new tab)"
                >
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors">
                    <Linkedin size={18} className="text-accent" />
                  </div>
                  <div>
                    <p className={`text-xs mb-0.5 ${isDark ? 'text-dark-muted' : 'text-light-muted'}`}>LinkedIn</p>
                    <p className={`font-medium text-sm group-hover:text-accent transition-colors ${isDark ? 'text-dark-text' : 'text-light-text'}`}>
                      akashbaraskar
                    </p>
                  </div>
                </a>
              </div>

              {/* Availability note */}
              <div className="flex items-start gap-3 p-4 rounded-xl bg-accent/5 border border-accent/15">
                <span className="flex-shrink-0 mt-0.5 w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <p className={`text-sm ${isDark ? 'text-dark-muted' : 'text-light-muted'}`}>
                  Currently open to internship opportunities and entry-level software development roles.
                </p>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              {status === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={`h-full flex flex-col items-center justify-center text-center p-10 rounded-2xl border ${
                    isDark ? 'bg-dark-card border-dark-border' : 'bg-light-card border-light-border'
                  }`}
                >
                  <CheckCircle size={48} className="text-green-400 mb-4" />
                  <h3 className={`text-xl font-semibold mb-2 ${isDark ? 'text-dark-text' : 'text-light-text'}`}>
                    Message Sent!
                  </h3>
                  <p className={`text-sm max-w-sm ${isDark ? 'text-dark-muted' : 'text-light-muted'}`}>
                    Your message has been sent successfully! I&apos;ll get back to you soon.
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="mt-6 btn-secondary focus-ring"
                  >
                    Send Another
                  </button>
                </motion.div>
              ) : (
                <form
                  ref={formRef}
                  onSubmit={handleSubmit}
                  noValidate
                  className={`p-5 sm:p-6 rounded-2xl border ${
                    isDark ? 'bg-dark-card border-dark-border' : 'bg-light-card border-light-border'
                  }`}
                  aria-label="Contact form"
                >
                  {/* Honeypot anti-spam field (autofill-safe) */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="contact-hp-check">Leave this field blank</label>
                    <input
                      id="contact-hp-check"
                      type="text"
                      name="hp_field_check"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                      tabIndex={-1}
                      autoComplete="new-password"
                      readOnly
                      onFocus={(e) => { e.target.readOnly = false; }}
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                    {/* Full Name */}
                    <div>
                      <label htmlFor="contact-name" className={labelClass}>
                        <span className="flex items-center gap-1.5"><User size={13} /> Full Name</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        disabled={isSending}
                        className={fieldClass('name')}
                        autoComplete="name"
                        required
                        aria-required="true"
                        aria-invalid={!!errors.name}
                        aria-describedby={errors.name ? 'name-error' : undefined}
                      />
                      {errors.name && (
                        <p id="name-error" className="mt-1 text-xs text-red-400 flex items-center gap-1" role="alert">
                          <AlertCircle size={11} /> {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email Address */}
                    <div>
                      <label htmlFor="contact-email" className={labelClass}>
                        <span className="flex items-center gap-1.5"><AtSign size={13} /> Email Address</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        disabled={isSending}
                        className={fieldClass('email')}
                        autoComplete="email"
                        required
                        aria-required="true"
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                      />
                      {errors.email && (
                        <p id="email-error" className="mt-1 text-xs text-red-400 flex items-center gap-1" role="alert">
                          <AlertCircle size={11} /> {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="mb-4">
                    <label htmlFor="contact-subject" className={labelClass}>
                      <span className="flex items-center gap-1.5"><BookOpen size={13} /> Subject</span>
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="What's this about?"
                      disabled={isSending}
                      className={fieldClass('subject')}
                      required
                      aria-required="true"
                      aria-invalid={!!errors.subject}
                      aria-describedby={errors.subject ? 'subject-error' : undefined}
                    />
                    {errors.subject && (
                      <p id="subject-error" className="mt-1 text-xs text-red-400 flex items-center gap-1" role="alert">
                        <AlertCircle size={11} /> {errors.subject}
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div className="mb-6">
                    <label htmlFor="contact-message" className={labelClass}>
                      <span className="flex items-center gap-1.5"><MessageSquare size={13} /> Message</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell me about your project or opportunity..."
                      rows={4}
                      disabled={isSending}
                      className={`${fieldClass('message')} resize-none`}
                      required
                      aria-required="true"
                      aria-invalid={!!errors.message}
                      aria-describedby={errors.message ? 'message-error' : undefined}
                    />
                    {errors.message && (
                      <p id="message-error" className="mt-1 text-xs text-red-400 flex items-center gap-1" role="alert">
                        <AlertCircle size={11} /> {errors.message}
                      </p>
                    )}
                  </div>

                  {validationAlert && (
                    <div
                      className="mb-4 p-3 rounded-xl bg-amber-500/10 border border-amber-500/25 flex items-center gap-2 text-xs sm:text-sm text-amber-400"
                      role="alert"
                    >
                      <AlertCircle size={15} className="flex-shrink-0" />
                      <span>{validationAlert}</span>
                    </div>
                  )}

                  {status === 'error' && (
                    <div
                      className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm text-red-400"
                      role="alert"
                    >
                      <span className="flex items-center gap-2">
                        <AlertCircle size={15} className="flex-shrink-0" />
                        <span>{errorMessage || 'Something went wrong. Please try emailing me directly.'}</span>
                      </span>
                      <a
                        href={buildMailtoUrl()}
                        className="underline font-medium text-accent hover:text-accent-light whitespace-nowrap"
                      >
                        Open Email App →
                      </a>
                    </div>
                  )}

                  <p className={`text-xs mb-4 ${isDark ? 'text-dark-muted' : 'text-light-muted'}`}>
                    Your message will be delivered directly to my inbox.
                  </p>

                  <button
                    type="submit"
                    disabled={isSending}
                    className="btn-primary w-full justify-center focus-ring transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                  >
                    {isSending ? (
                      <>
                        <span
                          className="loading-spinner inline-block w-4 h-4 rounded-full border-2 border-white/30 border-t-white flex-shrink-0"
                          aria-hidden="true"
                        />
                        <span>Sending Message...</span>
                      </>
                    ) : (
                      <>
                        <Send size={16} />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
