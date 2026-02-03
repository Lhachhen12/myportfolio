import { useState, useEffect, useRef } from 'react';
import { FaClock, FaArrowRight } from 'react-icons/fa';
import { portfolioData } from '../constants/data';
import MobileSlider from './MobileSlider'; // ← shared carousel

/* ── Close-button SVG ── */
const CloseIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const Blog = () => {
  const { blogs } = portfolioData;
  const [selectedBlog, setSelectedBlog] = useState(null);
  const modalRef = useRef();

  /* ── close modal on outside click ── */
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (selectedBlog !== null && modalRef.current && !modalRef.current.contains(event.target)) {
        setSelectedBlog(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [selectedBlog]);

  /* ── single blog card ── */
  const BlogCard = ({ blog }) => (
    <div className="card group hover:scale-[1.02] transition-transform duration-300 h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm dark:bg-primary-900/30 dark:text-primary-300">
          {blog.category}
        </span>
        <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
          <FaClock />
          {blog.readTime}
        </div>
      </div>
      <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-3">
        {blog.title}
      </h3>
      <p className="text-gray-600 dark:text-gray-400 mb-4 flex-1">
        {blog.summary}
      </p>
      <button
        onClick={() => setSelectedBlog(blog)}
        className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 transition-colors group-hover:gap-3 dark:text-primary-400 dark:hover:text-primary-300 cursor-pointer mt-auto"
      >
        Read More
        <FaArrowRight className="transition-transform group-hover:translate-x-1" />
      </button>
    </div>
  );

  /* ── mapped cards (shared) ── */
  const cards = blogs.map((blog, index) => (
    <BlogCard key={index} blog={blog} />
  ));

  return (
    <section id="blog" className="section-container">
      <h2 className="section-title">Latest Blogs</h2>

      {/* Mobile: carousel  |  Desktop (md+): original 3-col grid */}
      <div className="md:hidden">
        <MobileSlider>{cards}</MobileSlider>
      </div>
      <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards}
      </div>

      {/* ────────────── Blog Detail Modal ────────────── */}
      {selectedBlog && (
        <div className="modal-overlay" role="dialog" aria-modal="true">
          <div className="modal-box max-w-3xl" ref={modalRef}>
            <button className="modal-close-btn" onClick={() => setSelectedBlog(null)} aria-label="Close blog view">
              <CloseIcon />
            </button>

            <div className="modal-header">
              <h2>{selectedBlog.title}</h2>
              <div className="flex items-center gap-4 mt-2">
                <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm dark:bg-primary-900/30 dark:text-primary-300">
                  {selectedBlog.category}
                </span>
                <span className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                  <FaClock /> {selectedBlog.readTime}
                </span>
              </div>
            </div>

            <div className="modal-body">
              {/* Blog image or placeholder */}
              <div className="mb-6">
                {selectedBlog.imageUrl ? (
                  <img
                    src={selectedBlog.imageUrl}
                    alt={selectedBlog.title}
                    className="w-full h-64 object-cover rounded-lg mb-4"
                  />
                ) : (
                  <div className="w-full h-48 bg-gradient-to-r from-primary-100 to-primary-200 dark:from-primary-900/30 dark:to-primary-800/30 rounded-lg flex flex-col items-center justify-center mb-4">
                    <svg className="w-16 h-16 text-primary-500 dark:text-primary-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                    </svg>
                    <p className="text-primary-700 dark:text-primary-300 font-medium">
                      {selectedBlog.title}
                    </p>
                  </div>
                )}
              </div>

              {/* Blog content */}
              <div className="prose dark:prose-invert max-w-none">
                <p className="text-gray-700 dark:text-gray-300 mb-4">
                  {selectedBlog.fullContent ||
                    `This blog post discusses ${selectedBlog.category.toLowerCase()} concepts in depth. 
                    ${selectedBlog.summary} The complete article covers detailed explanations, 
                    practical examples, and best practices related to this topic.`}
                </p>

                <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-3">
                  Key Takeaways
                </h3>
                <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-400 mb-6">
                  <li>Comprehensive coverage of {selectedBlog.category.toLowerCase()} principles</li>
                  <li>Practical implementation examples</li>
                  <li>Best practices and common pitfalls</li>
                  <li>Real-world applications and case studies</li>
                </ul>
              </div>

              <div className="flex justify-end mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
                <button onClick={() => setSelectedBlog(null)} className="btn-primary">
                  Close Preview
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Blog;