import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';

interface IntroScreenProps {
  onComplete: () => void;
}

export default function IntroScreen({ onComplete }: IntroScreenProps) {
  const [stage, setStage] = useState<1 | 2>(1);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const touchStartRef = useRef<number | null>(null);

  // Handle transitions with a lock to prevent multiple triggers
  const transitionTo = (nextStage: 1 | 2) => {
    if (isTransitioning || stage === nextStage) return;
    setIsTransitioning(true);
    setStage(nextStage);
    setTimeout(() => {
      setIsTransitioning(false);
    }, 1000); // match transition duration
  };

  // Scroll wheel intercept
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (Math.abs(e.deltaY) < 20) return; // threshold

      if (e.deltaY > 0) {
        // Scroll down
        if (stage === 1) {
          transitionTo(2);
        }
      } else {
        // Scroll up
        if (stage === 2) {
          transitionTo(1);
        }
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    return () => {
      window.removeEventListener('wheel', handleWheel);
    };
  }, [stage, isTransitioning]);

  // Touch intercept for mobile devices
  useEffect(() => {
    const handleTouchStart = (e: TouchEvent) => {
      touchStartRef.current = e.touches[0].clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (touchStartRef.current === null) return;
      
      const touchEnd = e.touches[0].clientY;
      const diff = touchStartRef.current - touchEnd;

      if (Math.abs(diff) < 30) return; // threshold

      if (diff > 0) {
        // Swipe up (scroll down)
        if (stage === 1) {
          e.preventDefault();
          transitionTo(2);
        }
      } else {
        // Swipe down (scroll up)
        if (stage === 2) {
          e.preventDefault();
          transitionTo(1);
        }
      }
    };

    const handleTouchEnd = () => {
      touchStartRef.current = null;
    };

    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: false });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });

    return () => {
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [stage, isTransitioning]);

  return (
    <div className="fixed inset-0 z-50 h-screen w-screen bg-matte-black select-none overflow-hidden flex items-center justify-center">
      {/* Subtle background pattern with slight zoom animation depending on the stage */}
      <motion.div
        animate={{
          scale: stage === 1 ? 1 : 1.08,
          opacity: stage === 1 ? 0.05 : 0.03,
        }}
        transition={{ duration: 1.2, ease: 'easeInOut' }}
        className="absolute inset-0"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23d4af37' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Gold accent line */}
      <motion.div
        animate={{
          y: stage === 1 ? 0 : -100,
          opacity: stage === 1 ? 1 : 0,
        }}
        transition={{ duration: 1, ease: 'easeInOut' }}
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-transparent via-gold-500 to-transparent hidden md:block"
      />

      {/* STAGE 1: Welcome Section */}
      <AnimatePresence>
        {stage === 1 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{
              opacity: 0,
              y: -50,
              transition: { duration: 0.8, ease: 'easeInOut' },
            }}
            className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 max-w-4xl mx-auto"
          >
            {/* Branding */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="font-accent text-champagne-400 text-xs md:text-sm tracking-[0.6em] mb-4 uppercase"
            >
              Auren Estates
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 1 }}
              className="font-display text-4xl md:text-6xl lg:text-7xl font-light text-ivory-50 tracking-wide leading-tight mb-6"
            >
              Crafting Extraordinary
              <span className="block mt-1 text-gradient-gold font-semibold">
                Living.
              </span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 1 }}
              className="font-body text-ivory-300 text-sm md:text-lg font-light tracking-wide max-w-2xl leading-relaxed mb-10"
            >
              Every remarkable home begins with a remarkable vision.
              <span className="block md:mt-1">
                Discover timeless architecture, exceptional craftsmanship, and spaces designed for generations.
              </span>
            </motion.p>

            {/* Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="mb-12"
            >
              <button
                onClick={onComplete}
                className="group relative inline-flex items-center gap-4 px-12 py-5 overflow-hidden rounded-full border border-gold-500/30"
              >
                <span className="absolute inset-0 bg-gradient-to-br from-charcoal-900 to-matte-950 rounded-full" />
                <span className="absolute inset-0 bg-gradient-to-br from-gold-950/20 to-matte-950 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <span className="relative font-body text-ivory-200 group-hover:text-gold-300 transition-colors duration-300 font-medium tracking-widest text-sm uppercase">
                  Enter Experience
                </span>
                <motion.svg
                  className="relative w-5 h-5 text-gold-400 group-hover:text-gold-300 transition-colors"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </motion.svg>
              </button>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ delay: 1.2, duration: 1 }}
              onClick={() => transitionTo(2)}
              className="absolute bottom-10 flex flex-col items-center gap-3 cursor-pointer group"
            >
              <span className="text-ivory-400/60 group-hover:text-gold-400 transition-colors text-[10px] tracking-[0.4em] font-body uppercase">
                Scroll to Continue
              </span>
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              >
                <svg
                  className="w-4 h-4 text-gold-500/70 group-hover:text-gold-400 transition-colors"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* STAGE 2: Statistics & Philosophy */}
      <AnimatePresence>
        {stage === 2 && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{
              opacity: 0,
              y: 30,
              transition: { duration: 0.6 },
            }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 max-w-4xl mx-auto"
          >
            {/* Philosophy Text */}
            <div className="mb-12 max-w-3xl">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.8 }}
                className="font-display text-2xl md:text-4xl font-light text-ivory-50 tracking-wide leading-relaxed"
              >
                "Luxury isn't measured in square feet."
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="font-body text-champagne-300/80 text-sm md:text-lg font-light tracking-widest mt-6 leading-loose uppercase"
              >
                It is measured in experiences,<br />
                crafted with precision,<br />
                built with trust,<br />
                and designed to last generations.
              </motion.p>
            </div>

            {/* Statistics */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="grid grid-cols-3 gap-6 md:gap-16 w-full max-w-2xl border-t border-b border-gold-500/20 py-8 mb-12"
            >
              <div className="flex flex-col items-center">
                <span className="font-display text-2xl md:text-5xl font-light text-gold-400">25+</span>
                <span className="font-body text-[10px] md:text-xs text-ivory-400 tracking-widest uppercase mt-2 text-center">
                  Years of Excellence
                </span>
              </div>
              <div className="flex flex-col items-center">
                <span className="font-display text-2xl md:text-5xl font-light text-gold-400">1000+</span>
                <span className="font-body text-[10px] md:text-xs text-ivory-400 tracking-widest uppercase mt-2 text-center">
                  Happy Families
                </span>
              </div>
              <div className="flex flex-col items-center">
                <span className="font-display text-2xl md:text-5xl font-light text-gold-400">250+</span>
                <span className="font-body text-[10px] md:text-xs text-ivory-400 tracking-widest uppercase mt-2 text-center">
                  Premium Properties
                </span>
              </div>
            </motion.div>

            {/* Button to Home */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
            >
              <button
                onClick={onComplete}
                className="group relative inline-flex items-center gap-4 px-12 py-5 overflow-hidden rounded-full border border-gold-500/30"
              >
                <span className="absolute inset-0 bg-gradient-to-br from-charcoal-900 to-matte-950 rounded-full" />
                <span className="absolute inset-0 bg-gradient-to-br from-gold-950/20 to-matte-950 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <span className="relative font-body text-ivory-200 group-hover:text-gold-300 transition-colors duration-300 font-medium tracking-widest text-sm uppercase">
                  Enter Experience
                </span>
                <motion.svg
                  className="relative w-5 h-5 text-gold-400 group-hover:text-gold-300 transition-colors"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </motion.svg>
              </button>
            </motion.div>

            {/* Scroll Back Indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              transition={{ delay: 1, duration: 0.8 }}
              onClick={() => transitionTo(1)}
              className="absolute bottom-8 flex flex-col items-center gap-2 cursor-pointer group"
            >
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              >
                <svg
                  className="w-4 h-4 text-gold-500/70 group-hover:text-gold-400 transition-colors"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                </svg>
              </motion.div>
              <span className="text-ivory-400/60 group-hover:text-gold-400 transition-colors text-[9px] tracking-[0.4em] font-body uppercase">
                Scroll Up
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
