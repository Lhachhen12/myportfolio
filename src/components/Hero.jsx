import { portfolioData } from '../constants/data';
import { useEffect, useState } from 'react';

const Hero = () => {
  const { personalInfo } = portfolioData;
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const scrollToSocials = () => {
    document.getElementById('social-links')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="section-container relative overflow-hidden">

      {/* Ambient glow orbs — purely decorative, no background-color change */}
      <div
        className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full blur-3xl opacity-10 dark:opacity-10 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #3b82f6 0%, transparent 70%)' }}
      />
      <div
        className="absolute bottom-[-30%] right-[-5%] w-[400px] h-[400px] rounded-full blur-3xl opacity-8 dark:opacity-8 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #6366f1 0%, transparent 70%)' }}
      />

      <div className="flex flex-col lg:flex-row items-center justify-between gap-10 relative z-10">

        {/* ─── Photo ─── */}
        <div className="lg:w-5/12 lg:order-2 flex justify-center">
          <div className="relative flex items-center justify-center">
            {/* Outer animated ring - responsive size */}
            <div
              className="absolute rounded-full border border-blue-500/20 dark:border-blue-400/15"
              style={{
                width: 'calc(100% + clamp(30px, 4vw, 50px))',
                height: 'calc(100% + clamp(30px, 4vw, 50px))',
                animation: 'spin 20s linear infinite',
              }}
            >
              {/* Corner dot accents on the ring */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-blue-500 shadow-md shadow-blue-500/50" />
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-2 h-2 rounded-full bg-blue-400/60" />
              <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-blue-300/40" />
            </div>

            {/* Photo Container - Responsive sizing */}
            <div
              className="relative rounded-full overflow-hidden border-[3px] border-blue-500/70 dark:border-blue-400/60 shadow-xl shadow-blue-900/30 transition-all duration-300"
              style={{
                width: 'clamp(220px, 65vw, 300px)', // Responsive: 220px mobile, up to 300px desktop
                height: 'clamp(220px, 65vw, 300px)', // Responsive: 220px mobile, up to 300px desktop
              }}
            >
              <img
                src="/lhachhen.png"
                alt={personalInfo.name}
                className="w-full h-full object-cover scale-105 hover:scale-110 transition-transform duration-500"
              />
              {/* Subtle bottom vignette on image */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none rounded-full" />
              
              {/* Glow effect on hover */}
              <div className="absolute inset-0 bg-blue-500/0 group-hover:bg-blue-500/5 transition-all duration-500 rounded-full" />
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -bottom-3 -right-3 w-6 h-6 rounded-full bg-blue-400/20 dark:bg-blue-500/20 blur-sm" />
            <div className="absolute -top-3 -left-3 w-4 h-4 rounded-full bg-blue-300/20 dark:bg-blue-400/20 blur-sm" />
          </div>
        </div>

        {/* ─── Text ─── */}
        <div className="lg:w-7/12 lg:order-1 text-center lg:text-left">

          {/* Tag */}
          <div
            className="inline-flex items-center gap-2 mb-5"
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? 'translateY(0)' : 'translateY(-12px)',
              transition: 'opacity 0.6s ease 0.1s, transform 0.6s ease 0.1s',
            }}
          >
            <span className="text-xs font-bold tracking-[0.2em] uppercase text-blue-600 dark:text-blue-300 bg-blue-100 dark:bg-blue-400/10 border border-blue-200 dark:border-blue-400/15 px-4 py-1.5 rounded-full">
              Hello, World
            </span>
            <span className="text-lg inline-block" style={{ animation: 'wave 2s ease-in-out infinite', transformOrigin: '70% 70%' }}>👋</span>
          </div>

          {/* Name heading — reduced font size */}
          <h1
            className="font-bold text-gray-900 dark:text-white leading-[1.1] mb-3"
            style={{
              fontSize: 'clamp(2.3rem, 5vw, 3.8rem)', // Reduced from 2.8-4.5 to 2.3-3.8
              opacity: mounted ? 1 : 0,
              transform: mounted ? 'translateY(0)' : 'translateY(16px)',
              transition: 'opacity 0.7s ease 0.25s, transform 0.7s ease 0.25s',
            }}
          >
            I'm{' '}
            <span className="relative inline-block">
              <span className="text-blue-600 dark:text-blue-300">
                {personalInfo.name}
              </span>
            </span>
          </h1>

          {/* Role */}
          <h2
            className="text-gray-600 dark:text-gray-400 font-medium mb-4" // Fixed light mode color
            style={{
              fontSize: 'clamp(1.1rem, 2.2vw, 1.35rem)',
              letterSpacing: '0.08em',
              opacity: mounted ? 1 : 0,
              transform: mounted ? 'translateY(0)' : 'translateY(12px)',
              transition: 'opacity 0.6s ease 0.4s, transform 0.6s ease 0.4s',
            }}
          >
            {personalInfo.role}
          </h2>

          {/* Bio */}
          <p
            className="text-gray-700 dark:text-gray-400 leading-relaxed max-w-lg mx-auto lg:mx-0 mb-8" // Fixed light mode color
            style={{
              fontSize: 'clamp(0.9rem, 1.5vw, 1rem)',
              opacity: mounted ? 1 : 0,
              transform: mounted ? 'translateY(0)' : 'translateY(10px)',
              transition: 'opacity 0.6s ease 0.55s, transform 0.6s ease 0.55s',
            }}
          >
            {personalInfo.intro}
          </p>

          {/* CTA Button */}
          <div
            className="flex justify-center lg:justify-start mb-9"
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? 'translateY(0)' : 'translateY(10px)',
              transition: 'opacity 0.6s ease 0.7s, transform 0.6s ease 0.7s',
            }}
          >
            <button
              onClick={scrollToSocials}
              className="group relative overflow-hidden rounded-full px-6 py-3 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 shadow-lg shadow-blue-600/25 hover:shadow-blue-500/40 transition-all duration-300 hover:-translate-y-0.5 flex items-center gap-2.5"
            >
              {/* Shimmer sweep */}
              <span
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: 'linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.15) 50%, transparent 60%)',
                  backgroundSize: '200% 100%',
                  animation: 'shimmer 1.4s ease infinite',
                }}
              />
              <span className="relative z-10">Get in touch on social media</span>
              <svg
                className="relative z-10 w-4 h-4 transition-transform duration-300 group-hover:translate-y-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>

          {/* Social icons */}
          <div
            id="social-links"
            className="flex justify-center lg:justify-start gap-3"
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? 'translateY(0)' : 'translateY(10px)',
              transition: 'opacity 0.6s ease 0.85s, transform 0.6s ease 0.85s',
            }}
          >
            {[
              {
                label: 'GitHub',
                href: personalInfo.github,
                color: 'text-gray-600 dark:text-gray-500 hover:text-gray-900 dark:hover:text-gray-200 hover:shadow-gray-500/30',
                icon: (
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                  </svg>
                ),
              },
              {
                label: 'LinkedIn',
                href: personalInfo.linkedin,
                color: 'text-gray-600 dark:text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 hover:shadow-blue-500/30',
                icon: (
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                ),
              },
              {
                label: 'Facebook',
                href: 'https://www.facebook.com/Shreejan.lama16/',
                color: 'text-gray-600 dark:text-gray-500 hover:text-blue-700 dark:hover:text-blue-300 hover:shadow-blue-400/30',
                icon: (
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                ),
              },
              {
                label: 'Instagram',
                href: 'https://www.instagram.com/sijan__00/',
                color: 'text-gray-600 dark:text-gray-500 hover:text-pink-600 dark:hover:text-pink-400 hover:shadow-pink-500/30',
                icon: (
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.40-1.439-1.40z" />
                  </svg>
                ),
              },
            ].map((social, i) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className={`group ${social.color} p-3 rounded-full bg-gray-100 dark:bg-gray-800/60 border border-gray-300 dark:border-gray-700/50 hover:border-gray-400 dark:hover:border-gray-600 hover:bg-gray-200 dark:hover:bg-gray-800 shadow-md transition-all duration-300 hover:-translate-y-1`}
                style={{
                  opacity: mounted ? 1 : 0,
                  transform: mounted ? 'translateY(0)' : 'translateY(8px)',
                  transition: `opacity 0.5s ease ${0.88 + i * 0.08}s, transform 0.5s ease ${0.88 + i * 0.08}s, color 0.3s, background 0.3s, border-color 0.3s, box-shadow 0.3s, translate 0.3s`,
                }}
              >
                <span className="block transition-transform duration-300 group-hover:scale-110">
                  {social.icon}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Keyframes */}
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @keyframes shimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
        @keyframes wave {
          0% { transform: rotate(0deg); }
          10% { transform: rotate(14deg); }
          20% { transform: rotate(-8deg); }
          30% { transform: rotate(14deg); }
          40% { transform: rotate(-4deg); }
          50% { transform: rotate(10deg); }
          60% { transform: rotate(0deg); }
          100% { transform: rotate(0deg); }
        }
      `}</style>
    </section>
  );
};

export default Hero;