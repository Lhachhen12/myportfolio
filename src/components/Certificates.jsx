import { useState, useEffect, useRef } from 'react';
import { FaCertificate } from 'react-icons/fa';
import { portfolioData } from '../constants/data';

/* ── Close-button SVG (shared) ── */
const CloseIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const Certificates = () => {
  const { certificates } = portfolioData;
  const [selected, setSelected] = useState(null);
  const modalRef = useRef();

  // Close modal when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (selected !== null && modalRef.current && !modalRef.current.contains(event.target)) {
        setSelected(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [selected]);

  return (
    <section id="certificates" className="section-container">
      <h2 className="section-title">
        <FaCertificate className="inline mr-2" />
        Certificates &amp; Training
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {certificates.map((cert, index) => (
          <div key={index} className="card">
            <div className="flex items-center mb-4">
              <FaCertificate className="text-primary-600 dark:text-primary-400 mr-2" size={20} />
              <h3 className="text-lg font-bold text-gray-800 dark:text-white">{cert.title}</h3>
            </div>
            <div className="mb-4">
              <p className="text-gray-600 dark:text-gray-400">
                <strong>Issued by:</strong> {cert.issuer}
              </p>
              <p className="text-gray-600 dark:text-gray-400">
                <strong>Date:</strong> {cert.date}
              </p>
            </div>
            <button
              onClick={() => setSelected(index)}
              className="text-primary-600 hover:text-primary-700 transition-colors dark:text-primary-400 dark:hover:text-primary-300 font-medium cursor-pointer"
            >
              View Certificate →
            </button>
          </div>
        ))}
      </div>

      {/* ── Certificate Modal ── Closes on outside click ── */}
      {selected !== null && (() => {
        const cert = certificates[selected];
        return (
          <div className="modal-overlay" role="dialog" aria-modal="true" aria-label={cert.title}>
            <div className="modal-box" ref={modalRef}>
              {/* Close button */}
              <button
                className="modal-close-btn"
                onClick={() => setSelected(null)}
                aria-label="Close certificate view"
              >
                <CloseIcon />
              </button>

              {/* Header */}
              <div className="modal-header">
                <h2>{cert.title}</h2>
                <p>{cert.issuer} &middot; {cert.date}</p>
              </div>

              {/* Body */}
              <div className="modal-body">
                {/* Certificate image */}
                <div className="cert-image-box">
                  {cert.imageUrl ? (
                    <img src={cert.imageUrl} alt={cert.title} />
                  ) : (
                    <>
                      <FaCertificate size={48} className="text-primary-500 dark:text-primary-400 relative z-10 mb-2" />
                      <span className="text-primary-700 dark:text-primary-300 font-semibold text-sm relative z-10">
                        Certificate Image
                      </span>
                    </>
                  )}
                </div>

                {/* Description */}
                <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed mb-4">
                  {cert.description ||
                    `This certificate was awarded by ${cert.issuer} on ${cert.date}, recognizing the successful completion of the ${cert.title} program.`}
                </p>

                {/* Credential link */}
                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 font-medium transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M10 6l4 4m0-4v4h-4" />
                    </svg>
                    View Original Credential
                  </a>
                )}

                {/* Close button */}
                <button
                  onClick={() => setSelected(null)}
                  className="mt-5 w-full btn-primary text-center"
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