import { useState, useEffect, useRef } from 'react';
import { FaCertificate, FaExternalLinkAlt } from 'react-icons/fa';
import { portfolioData } from '../constants/data';
import MobileSlider from './MobileSlider'; // ← shared carousel

/* ── Close-button SVG ── */
const CloseIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

/* ── Certificate Placeholder ── */
const CertificatePlaceholder = ({ title }) => (
  <div className="w-full h-64 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-900 rounded-lg flex flex-col items-center justify-center p-6 border-2 border-dashed border-blue-200 dark:border-gray-700">
    <div className="relative mb-4">
      <div className="absolute inset-0 bg-blue-100 dark:bg-blue-900/30 rounded-full blur-md"></div>
      <FaCertificate className="text-blue-600 dark:text-blue-400 relative z-10" size={48} />
    </div>
    <h3 className="text-blue-800 dark:text-blue-300 font-bold text-lg text-center mb-2">{title}</h3>
    <p className="text-blue-600 dark:text-blue-400 text-sm text-center">Certificate Preview</p>
  </div>
);

const Certificates = () => {
  const { certificates } = portfolioData;
  const [selected, setSelected] = useState(null);
  const modalRef = useRef();

  /* ── close modal on outside click ── */
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (selected !== null && modalRef.current && !modalRef.current.contains(event.target)) {
        setSelected(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [selected]);

  /* ── single certificate card ── */
  const CertCard = ({ cert, index }) => (
    <div
      className="card group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer relative h-full"
      onClick={() => setSelected(index)}
    >
      {/* Badge */}
      <div className="absolute -top-2 -right-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full z-10">
        CERTIFIED
      </div>

      {/* Preview */}
      <div className="mb-4 overflow-hidden rounded-lg">
        {cert.imageUrl ? (
          <div className="relative overflow-hidden rounded-lg">
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent z-10"></div>
            <img
              src={cert.imageUrl}
              alt={`${cert.title} preview`}
              className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
        ) : (
          <CertificatePlaceholder title={cert.title} />
        )}
      </div>

      {/* Info */}
      <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
        {cert.title}
      </h3>

      <div className="space-y-2 mb-4">
        <div className="flex items-center text-gray-600 dark:text-gray-400">
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
          </svg>
          <span className="text-sm">{cert.issuer}</span>
        </div>
        <div className="flex items-center text-gray-600 dark:text-gray-400">
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span className="text-sm">{cert.date}</span>
        </div>
      </div>

      <div className="mt-auto pt-4 border-t border-gray-200 dark:border-gray-700">
        <p className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 font-medium cursor-pointer w-full text-center group-hover:underline">
          View Details →
        </p>
      </div>
    </div>
  );

  /* ── mapped cards (shared) ── */
  const cards = certificates.map((cert, index) => (
    <CertCard key={index} cert={cert} index={index} />
  ));

  return (
    <section id="certificates" className="section-container">
      <h2 className="section-title">
        <FaCertificate className="inline mr-2" />
        Certificates &amp; Training
      </h2>

      {/* Mobile: carousel  |  Desktop (md+): original 3-col grid */}
      <div className="md:hidden">
        <MobileSlider>{cards}</MobileSlider>
      </div>
      <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards}
      </div>

      {/* ────────────── Certificate Modal ────────────── */}
      {selected !== null && (() => {
        const cert = certificates[selected];
        return (
          <div className="modal-overlay" role="dialog" aria-modal="true" aria-label={cert.title}>
            <div className="modal-box max-w-3xl" ref={modalRef}>
              {/* Close button */}
              <button className="modal-close-btn" onClick={() => setSelected(null)} aria-label="Close certificate view">
                <CloseIcon />
              </button>

              {/* Header with gradient */}
              <div className="modal-header bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-t-lg">
                <div className="flex items-center mb-2">
                  <FaCertificate className="mr-3 text-white/90" size={24} />
                  <h2 className="text-2xl font-bold">{cert.title}</h2>
                </div>
                <div className="flex items-center space-x-4 text-white/90">
                  <span className="flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                    {cert.issuer}
                  </span>
                  <span className="flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    {cert.date}
                  </span>
                </div>
              </div>

              {/* Body */}
              <div className="modal-body">
                {/* Certificate image or placeholder */}
                <div className="mb-6">
                  {cert.imageUrl ? (
                    <div className="relative bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 p-6 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
                      <img src={cert.imageUrl} alt={`${cert.title} certificate`} className="w-full h-auto rounded-lg shadow-md border border-gray-100 dark:border-gray-600" />
                      <div className="absolute inset-0 border-2 border-blue-200 dark:border-blue-800 rounded-lg pointer-events-none"></div>
                    </div>
                  ) : (
                    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-900 rounded-lg p-8 text-center border-2 border-dashed border-blue-200 dark:border-gray-700">
                      <div className="relative mb-4">
                        <div className="absolute inset-0 bg-blue-100 dark:bg-blue-900/30 rounded-full blur-xl"></div>
                        <FaCertificate className="text-blue-600 dark:text-blue-400 relative z-10 mx-auto" size={64} />
                      </div>
                      <h3 className="text-blue-800 dark:text-blue-300 font-bold text-xl mb-2">{cert.title}</h3>
                      <p className="text-blue-600 dark:text-blue-400">Certificate issued by {cert.issuer}</p>
                      <p className="text-blue-500 dark:text-blue-300 text-sm mt-2">Issued on {cert.date}</p>
                    </div>
                  )}
                </div>

                {/* Description */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-3 flex items-center">
                    <svg className="w-5 h-5 mr-2 text-primary-600 dark:text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Course Overview
                  </h3>
                  <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-lg border-l-4 border-primary-500">
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{cert.description}</p>
                  </div>
                </div>

                {/* View Original Credential */}
                <div className="mb-6">
                  {cert.credentialUrl && cert.credentialUrl !== '#' && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-lg transition-all duration-300 shadow-md hover:shadow-lg w-full text-center"
                    >
                      <FaExternalLinkAlt /> View Original Credential
                    </a>
                  )}
                </div>

                {/* Close */}
                <button
                  onClick={() => setSelected(null)}
                  className="w-full py-3 bg-gradient-to-r from-gray-800 to-gray-900 hover:from-gray-900 hover:to-black text-white rounded-lg font-medium transition-all duration-300 shadow-md hover:shadow-lg"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        );
      })()}
    </section>
  );
};

export default Certificates;