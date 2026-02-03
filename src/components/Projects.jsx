import { useState, useEffect, useRef } from 'react';
import { FaGithub, FaExternalLinkAlt, FaImages, FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import { portfolioData } from '../constants/data';
import MobileSlider from './MobileSlider'; // ← shared carousel

const CloseIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const Projects = () => {
  const { projects } = portfolioData;
  const [selected, setSelected] = useState(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const modalRef = useRef();

  /* ── close modal on outside click ── */
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (selected !== null && modalRef.current && !modalRef.current.contains(event.target)) {
        setSelected(null);
        setActiveImageIndex(0);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [selected]);

  /* ── keyboard nav inside image gallery ── */
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selected === null) return;
      const project = projects[selected];
      const totalImages = project.images?.length || 0;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        setActiveImageIndex((prev) => (prev + 1) % totalImages);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setActiveImageIndex((prev) => (prev - 1 + totalImages) % totalImages);
      } else if (e.key === 'Escape') {
        setSelected(null);
        setActiveImageIndex(0);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selected, projects]);

  const handlePreviousImage = () => {
    const totalImages = projects[selected].images?.length || 0;
    setActiveImageIndex((prev) => (prev - 1 + totalImages) % totalImages);
  };

  const handleNextImage = () => {
    const totalImages = projects[selected].images?.length || 0;
    setActiveImageIndex((prev) => (prev + 1) % totalImages);
  };

  /* ── single project card ── */
  const ProjectCard = ({ project, index }) => (
    <div className="card group hover:scale-[1.02] transition-transform duration-300 h-full">
      {/* Image preview */}
      {project.images && project.images[0] && (
        <div className="mb-4 rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700">
          <img
            src={project.images[0]}
            alt={`${project.title} preview`}
            className="w-full h-48 object-cover"
          />
        </div>
      )}

      <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">
        {project.title}
      </h3>
      <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">
        {project.summary}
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

      <div className="flex space-x-4 mt-auto">
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-gray-600 hover:text-primary-600 transition-colors dark:text-gray-400 dark:hover:text-primary-400"
          >
            <FaGithub /> Code
          </a>
        )}
        <button
          onClick={() => setSelected(index)}
          className="flex items-center gap-2 text-gray-600 hover:text-primary-600 transition-colors dark:text-gray-400 dark:hover:text-primary-400 font-medium cursor-pointer"
        >
          <FaImages /> View Images
        </button>
        {project.liveLink && (
          <a
            href={project.liveLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-gray-600 hover:text-primary-600 transition-colors dark:text-gray-400 dark:hover:text-primary-400"
          >
            <FaExternalLinkAlt /> Live
          </a>
        )}
      </div>
    </div>
  );

  /* ── mapped cards array (shared by both layouts) ── */
  const cards = projects.map((project, index) => (
    <ProjectCard key={index} project={project} index={index} />
  ));

  return (
    <section id="projects" className="section-container">
      <h2 className="section-title">Projects</h2>

      {/* Mobile: carousel  |  Desktop (md+): original 3-col grid */}
      <div className="md:hidden">
        <MobileSlider>{cards}</MobileSlider>
      </div>
      <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards}
      </div>

      {/* ────────────── Image-viewer modal ────────────── */}
      {selected !== null && (() => {
        const project = projects[selected];
        const images = project.images || [];
        const totalImages = images.length;
        const hasImages = totalImages > 0;

        return (
          <div className="modal-overlay" role="dialog" aria-modal="true" aria-label={`${project.title} Image Gallery`}>
            <div className="modal-box max-w-5xl" ref={modalRef}>
              {/* Close button */}
              <button
                className="modal-close-btn"
                onClick={() => { setSelected(null); setActiveImageIndex(0); }}
                aria-label="Close image viewer"
              >
                <CloseIcon />
              </button>

              {/* Header */}
              <div className="modal-header">
                <h2>{project.title}</h2>
                <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                  <span>{project.role}</span>
                  {hasImages && <span>Image {activeImageIndex + 1} of {totalImages}</span>}
                </div>
              </div>

              {/* Body */}
              <div className="modal-body">
                {/* Project Summary */}
                <div className="mb-6 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                  <h3 className="font-semibold text-gray-800 dark:text-white mb-2">Project Overview</h3>
                  <p className="text-gray-600 dark:text-gray-400">{project.summary}</p>
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.techStack.map((tech, idx) => (
                    <span key={idx} className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm dark:bg-primary-900/30 dark:text-primary-300">
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Image Gallery */}
                {hasImages ? (
                  <div className="mb-6">
                    {/* Main image */}
                    <div className="relative mb-4 rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-800">
                      <img
                        src={images[activeImageIndex]}
                        alt={`${project.title} - Image ${activeImageIndex + 1}`}
                        className="w-full h-auto max-h-[500px] object-contain"
                      />
                      {totalImages > 1 && (
                        <>
                          <button onClick={handlePreviousImage} className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/60 hover:bg-black/80 text-white p-3 rounded-full transition-colors" aria-label="Previous image">
                            <FaArrowLeft />
                          </button>
                          <button onClick={handleNextImage} className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/60 hover:bg-black/80 text-white p-3 rounded-full transition-colors" aria-label="Next image">
                            <FaArrowRight />
                          </button>
                        </>
                      )}
                    </div>

                    {/* Thumbnails */}
                    {totalImages > 1 && (
                      <div className="flex gap-3 justify-center overflow-x-auto py-3">
                        {images.map((imgUrl, index) => (
                          <button
                            key={index}
                            onClick={() => setActiveImageIndex(index)}
                            className={`flex-shrink-0 w-20 h-20 rounded-md overflow-hidden border-2 transition-all ${
                              index === activeImageIndex
                                ? 'border-primary-500 ring-2 ring-primary-200 scale-105'
                                : 'border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500'
                            }`}
                            aria-label={`View image ${index + 1}`}
                          >
                            <img src={imgUrl} alt={`Thumbnail ${index + 1}`} className="w-full h-full object-cover" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="mb-6 p-8 text-center bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                    <div className="text-gray-400 mb-3">No images available for this project</div>
                  </div>
                )}

                {/* Links */}
                <div className="flex flex-wrap gap-4 mb-4">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-900 text-white rounded-lg transition-colors">
                      <FaGithub /> View Source Code
                    </a>
                  )}
                  {project.liveLink && (
                    <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors">
                      <FaExternalLinkAlt /> Visit Live Site
                    </a>
                  )}
                </div>

                <button onClick={() => { setSelected(null); setActiveImageIndex(0); }} className="w-full btn-primary text-center py-3">
                  Close Gallery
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