import emailjs from '@emailjs/browser';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

const PLACEHOLDER_VALUES = new Set([
  '',
  'your_service_id',
  'your_template_id',
  'your_public_key',
  'your_service_id_here',
  'your_template_id_here',
  'your_public_key_here',
]);

/**
 * Validates contact form fields and returns per-field error messages.
 */
export function validateContactForm(form) {
  const errors = { name: '', email: '', subject: '', message: '' };
  const name = (form.name || '').trim();
  const email = (form.email || '').trim();
  const subject = (form.subject || '').trim();
  const message = (form.message || '').trim();

  if (!name) errors.name = 'Full name is required. Please provide valid info.';
  else if (name.length < 2) errors.name = 'Please enter a valid full name (at least 2 characters).';

  if (!email) errors.email = 'Email address is required. Please provide valid info.';
  else if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address (e.g., name@gmail.com).';
  }

  if (!subject) errors.subject = 'Subject is required. Please provide valid info.';
  else if (subject.length < 3) errors.subject = 'Please enter a valid subject (at least 3 characters).';

  if (!message) errors.message = 'Message is required. Please provide valid info.';
  else if (message.length < 10) errors.message = 'Please enter a valid message (at least 10 characters).';

  return errors;
}

/**
 * Reads EmailJS configuration strictly from Vite environment variables.
 * Never hardcode credentials in source files.
 */
export function getEmailJSConfig(env = import.meta.env) {
  const serviceId = (env?.VITE_EMAILJS_SERVICE_ID || '').trim();
  const templateId = (env?.VITE_EMAILJS_TEMPLATE_ID || '').trim();
  const publicKey = (env?.VITE_EMAILJS_PUBLIC_KEY || '').trim();

  return { serviceId, templateId, publicKey };
}

/**
 * Returns true when all required EmailJS environment variables are populated
 * with non-placeholder values.
 */
export function isEmailJSConfigured(config = getEmailJSConfig()) {
  return (
    !PLACEHOLDER_VALUES.has(config.serviceId) &&
    !PLACEHOLDER_VALUES.has(config.templateId) &&
    !PLACEHOLDER_VALUES.has(config.publicKey)
  );
}

/**
 * Sends a contact form submission directly via EmailJS.
 * Sets `reply_to` to the visitor's email address so replies go straight to them.
 */
export async function sendContactEmail(
  { name, email, subject, message, toEmail },
  { env = import.meta.env, client = emailjs } = {}
) {
  const config = getEmailJSConfig(env);

  if (!isEmailJSConfigured(config)) {
    throw new Error(
      'Email service is not configured yet. Please add your EmailJS keys to the .env file.'
    );
  }

  const templateParams = {
    from_name: name.trim(),
    from_email: email.trim(),
    reply_to: email.trim(),
    subject: subject.trim(),
    message: message.trim(),
    to_name: 'Akash Baraskar',
    to_email: toEmail,
  };

  try {
    const result = await client.send(
      config.serviceId,
      config.templateId,
      templateParams,
      { publicKey: config.publicKey }
    );

    if (result.status !== 200) {
      throw new Error(result.text || 'Failed to deliver your message.');
    }

    return result;
  } catch (err) {
    const messageText =
      err?.text || err?.message || 'Unable to send email right now. Please try again later.';
    throw new Error(messageText);
  }
}
