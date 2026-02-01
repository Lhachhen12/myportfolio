import { useState, useEffect, useRef } from 'react';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { portfolioData } from '../constants/data';

/* ── Close-button SVG ── */
const CloseIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

/* ── Placeholder when no screenshot URL is provided ── */
const ScreenshotPlaceholder = ({ label }) => (
  <div
    style={{
      width: '100%',
      minHeight: '180px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #e0e7ff 0%, #c7d2fe 100%)',
      borderRadius: '0.375rem',
    }}
  >
    <svg className="w-10 h-10 text-indigo-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20M15 17l-.75 3M6.75 19.5a4.5 4.5 0 01-1.41-8.775 5.25 5.25 0 0110.233-2.33 3 3 0 013.758 3.848A3.752 3.752 0 0118 19.5H6.75z" />
    </svg>
    <span className="text-indigo-600 text-xs font-medium">{label || 'Screenshot'}</span>
  </div>
);

const Projects = () => {
  const { projects } = portfolioData;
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
    <section id="projects" className="section-container">
      <h2 className="section-title">Projects</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <div key={index} className="card group hover:scale-[1.02] transition-transform duration-300">
            <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">
              {project.title}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              {project.description}
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
              <strong>Role:</strong> {project.role}
            </p>
            <div className="flex flex-wrap gap-2 mb-6">
              {project.techStack.map((tech, idx) => (
                <span
                  key={idx}
                  className="px-2 py-1 bg-primary-100 text-primary-700 rounded text-xs dark:bg-primary-900/30 dark:text-primary-300"
                >
                  {tech}
                </span>
              ))}
            </div>
            <div className="flex space-x-4">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-600 hover:text-primary-600 transition-colors dark:text-gray-400 dark:hover:text-primary-400"
              >
                <FaGithub /> Code
              </a>
              <button
                onClick={() => setSelected(index)}
                className="flex items-center gap-2 text-gray-600 hover:text-primary-600 transition-colors dark:text-gray-400 dark:hover:text-primary-400 font-medium cursor-pointer"
              >
                <FaExternalLinkAlt /> Live Demo
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* ── Project Demo Modal ── Closes on outside click ── */}
      {selected !== null && (() => {
        const project = projects[selected];

        const screenshots =
          project.screenshots && project.screenshots.length > 0
            ? project.screenshots
            : [
                {
                  url: null,
                  title: 'Home / Dashboard',
                  description: `The main landing view of ${project.title}.`,
                },
                {
                  url: null,
                  title: 'Core Feature View',
                  description: `The primary feature area where the core logic lives.`,
                },
                {
                  url: null,
                  title: 'Responsive Layout',
                  description: `How the application adapts on smaller screens.`,
                },
              ];

        return (
          <div className="modal-overlay" role="dialog" aria-modal="true" aria-label={`${project.title} – Live Demo`}>
            <div className="modal-box" ref={modalRef}>
              {/* Close button */}
              <button
                className="modal-close-btn"
                onClick={() => setSelected(null)}
                aria-label="Close project demo"
              >
                <CloseIcon />
              </button>

              {/* Header */}
              <div className="modal-header">
                <h2>{project.title}</h2>
                <p>{project.role} &middot; {project.techStack.join(', ')}</p>
              </div>

              {/* Body */}
              <div className="modal-body">
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                  {project.description}
                </p>

                {screenshots.map((shot, i) => (
                  <div key={i} className="screenshot-card">
                    {shot.url ? (
                      <img src={shot.url} alt={shot.title} />
                    ) : (
                      <ScreenshotPlaceholder label={shot.title} />
                    )}
                    <div className="caption">
                      <strong>{shot.title}</strong>
                      {shot.description}
                    </div>
                  </div>
                ))}

                {project.liveLink && (
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 font-medium transition-colors mb-4"
                  >
                    <FaExternalLinkAlt className="w-3.5 h-3.5" />
                    Open Live Site
                  </a>
                )}

                <button
                  onClick={() => setSelected(null)}
                  className="mt-2 w-full btn-primary text-center"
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

export default Projects;