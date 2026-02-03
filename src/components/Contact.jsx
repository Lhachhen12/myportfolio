/*
 * ============================================================
 * HOW TO WIRE UP EMAILJS (one-time setup, ~5 min)
 * ============================================================
 * 1.  Go to https://www.emailjs.com and create a free account.
 * 2.  Add an Email Service → choose Gmail → connect your Gmail.
 * 3.  Create an Email Template. Use these variable names so the
 *     code below maps correctly:
 *       {{from_name}}   – sender's name
 *       {{from_email}}  – sender's email
 *       {{message}}     – the message body
 *     Example subject:  "Portfolio contact from {{from_name}}"
 *     Example body:     "Name: {{from_name}}\nEmail: {{from_email}}\n\n{{message}}"
 * 4.  Copy your Service ID, Template ID, and Public Key from the
 *     EmailJS dashboard and paste them into the .env file.
 * 5.  Done — submissions will land in your Gmail inbox.
 * ============================================================
 */

import { useState } from 'react';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaDownload } from 'react-icons/fa';
import { portfolioData } from '../constants/data';

/* ── Tiny EmailJS sender (no SDK dependency needed) ── */
async function sendEmail({ name, email, message }) {
  // ✅ Use environment variables
  const serviceId = import.meta.env.VITE_APP_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY;

  const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
    method: 'POST',
    headers: { 
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      service_id:  serviceId,
      template_id: templateId,
      user_id:     publicKey,
      template_params: {
        from_name:  name,
        from_email: email,
        message:    message,
      },
    }),
  });
  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`EmailJS error ${res.status}: ${errorText}`);
  }
  // EmailJS returns "OK" as text on success, not JSON
  return res.text();
}

const Contact = () => {
  const { personalInfo } = portfolioData;

  // Form state
  const [form, setForm]           = useState({ name: '', email: '', message: '' });
  const [status, setStatus]       = useState('idle'); // idle | sending | success | error
  const [errorMsg, setErrorMsg]   = useState('');

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;

    setStatus('sending');
    setErrorMsg('');
    try {
      await sendEmail(form);
      setStatus('success');
      setForm({ name: '', email: '', message: '' });
    } catch (err) {
      setStatus('error');
      setErrorMsg(
        'Failed to send the message. Please check your connection and try again, or email directly at ' +
        personalInfo.email
      );
    }
  };

  return (
    <section id="contact" className="section-container">
      <h2 className="section-title">Get In Touch</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">

        {/* ── Left column: contact info ── */}
        <div className="card">
          <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-8">
            Contact Information
          </h3>
          
          <div className="space-y-8">
            {/* Email */}
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary-50 dark:bg-primary-900/20 rounded">
                  <FaEnvelope className="text-primary-600 dark:text-primary-400" size={18} />
                </div>
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Email</p>
              </div>
              <a
                href={`mailto:${personalInfo.email}`}
                className="text-lg font-medium text-gray-900 hover:text-primary-600 transition-colors dark:text-white dark:hover:text-primary-400 block"
              >
                {personalInfo.email}
              </a>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                I typically respond within 24 hours
              </p>
            </div>

            {/* Phone */}
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary-50 dark:bg-primary-900/20 rounded">
                  <FaPhone className="text-primary-600 dark:text-primary-400" size={18} />
                </div>
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Phone</p>
              </div>
              <a
                href={`tel:${personalInfo.phone}`}
                className="text-lg font-medium text-gray-900 hover:text-primary-600 transition-colors dark:text-white dark:hover:text-primary-400 block"
              >
                {personalInfo.phone}
              </a>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Available for calls Mon-Fri, 9AM-6PM
              </p>
            </div>

            {/* Location */}
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary-50 dark:bg-primary-900/20 rounded">
                  <FaMapMarkerAlt className="text-primary-600 dark:text-primary-400" size={18} />
                </div>
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Location</p>
              </div>
              <p className="text-lg font-medium text-gray-900 dark:text-white">
                {personalInfo.location}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Open to remote opportunities worldwide
              </p>
            </div>
          </div>

          {/* Divider */}
          <div className="my-8 border-t border-gray-200 dark:border-gray-700"></div>

          {/* Download resume */}
<div className="mt-8">
  <a
    href={personalInfo.resumeUrl}
    download
    className="group flex items-center justify-center gap-3 w-full py-3.5 px-4 border-2 border-primary-600 text-primary-600 hover:text-white hover:bg-primary-600 dark:text-primary-400 dark:border-primary-400 dark:hover:text-white dark:hover:bg-primary-600 font-medium rounded-lg transition-all duration-200"
  >
    <FaDownload className="group-hover:translate-y-0.5 transition-transform" />
    <span>Download Resume</span>
    <span className="text-sm opacity-70 ml-auto">PDF • {personalInfo.resumeSize || "3.8 MB"}</span>
  </a>
  <p className="text-xs text-gray-500 dark:text-gray-400 text-center mt-2">
    Updated resume with latest projects
  </p>
</div>
        </div>

        {/* ── Right column: contact form ── */}
        <div className="card">
          <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
            Send Me a Message
          </h3>

          {/* Success state */}
          {status === 'success' ? (
            <div className="text-center py-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full mb-4">
                <svg className="w-8 h-8 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">Message Sent!</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">Thank you for reaching out. I'll get back to you shortly.</p>
              <button
                onClick={() => setStatus('idle')}
                className="btn-primary"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            /* Normal / sending / error form */
            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Name *
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white text-gray-900 focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                  placeholder="Your name"
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Email *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white text-gray-900 focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                  placeholder="your.email@example.com"
                />
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={form.message}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white text-gray-900 focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:border-gray-600 dark:bg-gray-700 dark:text-white resize-none"
                  placeholder="Tell me about your project, opportunity, or question..."
                />
              </div>

              {/* Form note */}
              <p className="text-sm text-gray-500 dark:text-gray-400">
                * Required fields
              </p>

              {/* Error banner */}
              {status === 'error' && (
                <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                  <p className="text-sm text-red-600 dark:text-red-400">
                    {errorMsg}
                  </p>
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={status === 'sending'}
                className="btn-primary w-full py-3 rounded-lg hover:shadow-md transition-all disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === 'sending' ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                    </svg>
                    Sending...
                  </span>
                ) : (
                  'Send Message'
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default Contact;