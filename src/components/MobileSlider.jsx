import { useState, useRef, useEffect } from 'react';

/**
 * MobileSlider
 * ─────────────
 * Renders its children as a touch-friendly horizontal carousel on
 * screens smaller than the `md` breakpoint (< 768 px).
 * Above that threshold the children are rendered untouched so the
 * parent's own grid layout takes over.
 *
 * Props
 *   children – the slide elements (usually mapped cards)
 *   className – optional extra classes on the wrapper
 */
const MobileSlider = ({ children, className = '' }) => {
  const slides = Array.isArray(children) ? children : [children];
  const [current, setCurrent] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const trackRef = useRef(null);
  const startX = useRef(0);
  const isDragging = useRef(false);

  /* ── Detect mobile width ── */
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  /* ── Desktop: just render children inside the parent grid ── */
  if (!isMobile) {
    return <>{children}</>;
  }

  /* ── helpers ── */
  const total = slides.length;
  const goTo = (i) => setCurrent((i + total) % total);
  const prev = () => goTo(current - 1);
  const next = () => goTo(current + 1);

  /* ── touch handlers ── */
  const onTouchStart = (e) => {
    startX.current = e.touches[0].clientX;
    isDragging.current = true;
  };
  const onTouchEnd = (e) => {
    if (!isDragging.current) return;
    const diff = startX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) diff > 0 ? next() : prev();
    isDragging.current = false;
  };

  /* ── Mobile carousel UI ── */
  return (
    <div className={`relative w-full overflow-hidden ${className}`}>
      {/* ── Sliding track ── */}
      <div
        ref={trackRef}
        className="flex transition-transform duration-500 ease-[cubic-bezier(.4,0,.2,1)]"
        style={{ transform: `translateX(-${current * 100}%)` }}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {slides.map((slide, i) => (
          <div key={i} className="min-w-full px-1">
            {slide}
          </div>
        ))}
      </div>

      {/* ── Bottom controls row ── */}
      <div className="flex items-center justify-center gap-4 mt-4">
        {/* Prev arrow */}
        <button
          onClick={prev}
          aria-label="Previous slide"
          className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 shadow-sm transition-colors"
        >
          <svg className="w-4 h-4 text-gray-700 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        {/* Dot indicators */}
        <div className="flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`rounded-full transition-all duration-300 ${
                i === current
                  ? 'w-6 h-2.5 bg-primary-600 dark:bg-primary-400'
                  : 'w-2.5 h-2.5 bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500'
              }`}
            />
          ))}
        </div>

        {/* Next arrow */}
        <button
          onClick={next}
          aria-label="Next slide"
          className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 shadow-sm transition-colors"
        >
          <svg className="w-4 h-4 text-gray-700 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* ── Slide counter label ── */}
      <p className="text-center text-xs text-gray-400 dark:text-gray-500 mt-2">
        {current + 1} / {total}
      </p>
    </div>
  );
};

export default MobileSlider;