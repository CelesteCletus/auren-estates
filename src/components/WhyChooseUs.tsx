import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Shield, Award, Clock, Users, CheckCircle, TrendingUp } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: 'Verified Properties',
    description: 'Every property undergoes rigorous legal and quality verification before listing.',
  },
  {
    icon: Award,
    title: 'Premium Standards',
    description: 'We partner only with developers who meet our stringent luxury and quality benchmarks.',
  },
  {
    icon: Clock,
    title: 'Timely Delivery',
    description: 'Our track record shows 98% on-time project completions across all developments.',
  },
  {
    icon: Users,
    title: 'Dedicated Support',
    description: 'Personal relationship managers guide you through every step of your journey.',
  },
  {
    icon: TrendingUp,
    title: 'High ROI',
    description: 'Strategic locations and quality construction ensure excellent investment returns.',
  },
  {
    icon: CheckCircle,
    title: 'Transparent Process',
    description: 'Clear pricing, no hidden charges. We believe in complete transparency.',
  },
];

export default function WhyChooseUs() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="relative py-24 md:py-32 overflow-hidden bg-matte-black">
      {/* Background */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(circle at 50% 50%, rgba(212, 175, 55, 0.03) 0%, transparent 60%)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="font-body text-champagne-400 text-sm tracking-widest uppercase mb-4 block">
            Our Promise
          </span>
          <h2 className="section-heading mb-4">
            Why Choose <span className="text-gradient-gold">AUREN ESTATES</span>
          </h2>
          <p className="font-body text-ivory-400 max-w-2xl mx-auto">
            We combine global standards with local expertise to deliver exceptional real estate experiences.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="glass-card-hover p-8 h-full">
                <div className="w-14 h-14 flex items-center justify-center bg-champagne-500/10 rounded-xl border border-champagne-500/20 mb-6 group-hover:bg-champagne-500/20 transition-colors">
                  <feature.icon className="w-6 h-6 text-champagne-400" />
                </div>
                <h3 className="font-display text-xl text-ivory-50 mb-3">{feature.title}</h3>
                <p className="font-body text-ivory-400 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Badge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-8 px-8 py-4 bg-champagne-500/10 border border-champagne-500/20 rounded-full flex-wrap justify-center">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-400 rounded-full" />
              <span className="font-body text-ivory-300 text-sm">RERA Verified</span>
            </div>
            <div className="w-px h-4 bg-ivory-400/20 hidden sm:block" />
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-400 rounded-full" />
              <span className="font-body text-ivory-300 text-sm">ISO Certified</span>
            </div>
            <div className="w-px h-4 bg-ivory-400/20 hidden sm:block" />
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-400 rounded-full" />
              <span className="font-body text-ivory-300 text-sm">25+ Years Excellence</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
