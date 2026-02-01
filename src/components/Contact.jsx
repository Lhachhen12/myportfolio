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
 *     EmailJS dashboard and paste them into the three constants
 *     just below this comment block.
 * 5.  Done — submissions will land in your Gmail inbox.
 * ============================================================
 */

import { useState } from 'react';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaDownload } from 'react-icons/fa';
import { portfolioData } from '../constants/data';

// ── Replace these three values with your own from EmailJS ──
const EMAILJS_SERVICE_ID  = 'service_98pcfkt';   // e.g. 'service_abc123'
const EMAILJS_TEMPLATE_ID = 'template_z8eq4x8'; // e.g. 'template_xyz789'
const EMAILJS_PUBLIC_KEY  = 'a1hFXJ-NDqpzRtS4W';   // e.g. 'Abc1234567890'

/* ── Tiny EmailJS sender (no SDK dependency needed) ── */
async function sendEmail({ name, email, message }) {
  const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
    method: 'POST',
    headers: { 
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      service_id:  EMAILJS_SERVICE_ID,
      template_id: EMAILJS_TEMPLATE_ID,
      user_id:     EMAILJS_PUBLIC_KEY,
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
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

        {/* ── Left column: contact info ── */}
        <div className="card">
          <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
            Contact Information
          </h3>
          <div className="space-y-6">
            {/* Email */}
            <div className="flex items-center gap-4">
              <div className="p-3 bg-primary-100 rounded-full dark:bg-primary-900/30">
                <FaEnvelope className="text-primary-600 dark:text-primary-400" size={20} />
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Email</p>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="text-gray-800 hover:text-primary-600 transition-colors dark:text-white dark:hover:text-primary-400"
                >
                  {personalInfo.email}
                </a>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-center gap-4">
              <div className="p-3 bg-primary-100 rounded-full dark:bg-primary-900/30">
                <FaPhone className="text-primary-600 dark:text-primary-400" size={20} />
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Phone</p>
                <a
                  href={`tel:${personalInfo.phone}`}
                  className="text-gray-800 hover:text-primary-600 transition-colors dark:text-white dark:hover:text-primary-400"
                >
                  {personalInfo.phone}
                </a>
              </div>
            </div>

            {/* Location */}
            <div className="flex items-center gap-4">
              <div className="p-3 bg-primary-100 rounded-full dark:bg-primary-900/30">
                <FaMapMarkerAlt className="text-primary-600 dark:text-primary-400" size={20} />
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Location</p>
                <p className="text-gray-800 dark:text-white">{personalInfo.location}</p>
              </div>
            </div>
          </div>

          {/* Download resume */}
          {/* <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
            <a
              href={personalInfo.resumeUrl}
              download
              className="btn-primary flex items-center justify-center gap-2 w-full"
            >
              <FaDownload />
              Download Resume
            </a>
          </div> */}
        </div>

        {/* ── Right column: contact form ── */}
        <div className="card">
          <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
            Send Me a Message
          </h3>

          {/* Success state */}
          {status === 'success' ? (
            <div className="form-success">
              <div className="checkmark-circle">
                <svg className="w-8 h-8 text-green-600 dark:text-green-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3>Message Sent!</h3>
              <p>Thank you for reaching out. I'll get back to you shortly.</p>
              <button
                onClick={() => setStatus('idle')}
                className="mt-4 btn-primary"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            /* Normal / sending / error form */
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                  placeholder="Your name"
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                  placeholder="Your email"
                />
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  value={form.message}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                  placeholder="Your message..."
                />
              </div>

              {/* Error banner */}
              {status === 'error' && (
                <p className="text-sm text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 rounded-lg px-3 py-2">
                  {errorMsg}
                </p>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={status === 'sending'}
                className="btn-primary w-full disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === 'sending' ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                    </svg>
                    Sending…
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