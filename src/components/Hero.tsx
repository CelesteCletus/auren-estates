import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { ArrowRight, UserRound } from 'lucide-react';

interface HeroProps {
  onNavigate: (section: string) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoLoaded, setVideoLoaded] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  // Parallax transforms
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  // Video source - local path as requested
  const videoSrc = '/videos/hero-video.mp4';

  // Pause video when offscreen
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(video);
    return () => observer.unobserve(video);
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Video/Fallback */}
      <motion.div className="absolute inset-0 z-0" style={{ scale: videoScale }}>
        {/* Cinematic Background Video */}
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          onLoadedData={() => setVideoLoaded(true)}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
            videoLoaded ? 'opacity-100' : 'opacity-40'
          }`}
          preload="metadata"
        >
          <source src={videoSrc} type="video/mp4" />
        </video>

        {/* Premium Dark Overlay - ~50% opacity with subtle gradient (45-60%) */}
        <div className="absolute inset-0 bg-black/45" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/50 to-black/60" />

        {/* Left/Right edge fade */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/60" />

        {/* Subtle vignette effect */}
        <div
          className="absolute inset-0 opacity-60"
          style={{
            background:
              'radial-gradient(ellipse at center, transparent 0%, transparent 40%, #000000 100%)',
          }}
        />
      </motion.div>

      {/* Floating ambient particles - subtle luxury elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-[1]">
        <motion.div
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.4, 0.2],
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/4 left-[10%] w-80 h-80 bg-champagne-400/5 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            y: [0, 40, 0],
            opacity: [0.15, 0.3, 0.15],
            scale: [1.1, 1, 1.1],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute bottom-1/4 right-[10%] w-96 h-96 bg-gold-500/5 rounded-full blur-3xl"
        />
      </div>

      {/* Hero Content with Parallax */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center min-h-screen flex flex-col items-center justify-center py-24"
      >
        {/* Luxury Badge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10"
        >
          <div className="inline-flex items-center gap-3 px-8 py-3 rounded-full bg-matte-black/40 backdrop-blur-md border border-ivory-400/15 shadow-glass">
            <motion.div
              animate={{ opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="flex items-center gap-3"
            >
              <span className="text-champagne-400 text-sm font-body font-medium tracking-wide">
                Auren Estates
              </span>
              <span className="text-ivory-400/30">•</span>
              <span className="text-ivory-300 text-sm font-body tracking-wide">
                Timeless Architecture
              </span>
              <span className="text-ivory-400/30">•</span>
              <span className="text-ivory-300 text-sm font-body tracking-wide">
                Premium Landmark Developments
              </span>
            </motion.div>
          </div>
        </motion.div>

        {/* Main Headline */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1.4,
            delay: 0.3,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mb-8"
        >
          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold text-ivory-50 tracking-tight leading-none text-shadow-elegant">
            Building Tomorrow's
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              className="block mt-3 text-gradient-gold"
            >
              Landmarks.
            </motion.span>
          </h1>
        </motion.div>

        {/* Decorative Line */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 1, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="w-32 h-px bg-gradient-to-r from-transparent via-champagne-400/60 to-transparent mb-8"
        />

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1.2,
            delay: 0.6,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="font-body text-lg md:text-xl lg:text-2xl text-ivory-300/90 max-w-3xl mx-auto mb-14 leading-relaxed font-light"
        >
          Premium residential and commercial developments crafted with timeless architecture,
          <br className="hidden md:block" />
          exceptional quality and uncompromising attention to detail.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1.2,
            delay: 0.9,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="flex flex-col sm:flex-row items-center justify-center gap-5"
        >
          {/* Primary Button */}
          <motion.button
            whileHover={{
              scale: 1.03,
              boxShadow: '0 0 50px rgba(212, 175, 55, 0.35), 0 0 100px rgba(212, 175, 55, 0.15)',
            }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onNavigate('properties')}
            className="group relative inline-flex items-center justify-center gap-3 px-10 py-5 overflow-hidden rounded-full"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-champagne-500 via-gold-500 to-champagne-500 transition-all duration-500" />
            <span className="absolute inset-0 bg-gradient-to-r from-gold-400 via-champagne-400 to-gold-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            <span className="relative font-body font-semibold text-matte-black tracking-wide text-base">
              Explore Projects
            </span>
            <ArrowRight className="relative w-5 h-5 text-matte-black transition-transform duration-300 group-hover:translate-x-1" />
          </motion.button>

          {/* Secondary Button */}
          <motion.button
            whileHover={{
              scale: 1.02,
              borderColor: 'rgba(212, 175, 55, 0.4)',
            }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onNavigate('contact')}
            className="group inline-flex items-center justify-center gap-3 px-10 py-5 bg-matte-black/30 backdrop-blur-md border border-ivory-400/25 rounded-full transition-all duration-300"
          >
            <UserRound className="w-5 h-5 text-champagne-400" />
            <span className="font-body font-medium text-ivory-200 text-base group-hover:text-ivory-50 transition-colors">
              Connect with a Property Consultant
            </span>
          </motion.button>
        </motion.div>


      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="flex flex-col items-center gap-3 cursor-pointer"
          onClick={() => {
            const nextSection = document.getElementById('stats');
            nextSection?.scrollIntoView({ behavior: 'smooth' });
          }}
        >
          <span className="font-body text-ivory-400/50 text-[11px] tracking-[0.3em] uppercase">
            Scroll to Explore
          </span>

          <div className="relative w-6 h-10 rounded-full border border-ivory-400/30 flex items-start justify-center p-2">
            <motion.div
              animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="w-1 h-2 bg-champagne-400/80 rounded-full"
            />
          </div>
        </motion.div>
      </motion.div>

      {/* Corner Decorations */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        className="absolute top-8 left-8 w-16 h-16 border-l border-t border-champagne-400/20 pointer-events-none"
      />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        className="absolute top-8 right-8 w-16 h-16 border-r border-t border-champagne-400/20 pointer-events-none"
      />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        className="absolute bottom-8 left-8 w-16 h-16 border-l border-b border-champagne-400/20 pointer-events-none"
      />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        className="absolute bottom-8 right-8 w-16 h-16 border-r border-b border-champagne-400/20 pointer-events-none"
      />
    </section>
  );
}
