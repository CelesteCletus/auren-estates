import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, ArrowUpRight } from 'lucide-react';

export default function Contact() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden bg-gradient-dark">
      {/* Background */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 50%, rgba(212, 175, 55, 0.05) 0%, transparent 40%), radial-gradient(circle at 80% 50%, rgba(212, 175, 55, 0.05) 0%, transparent 40%)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="font-body text-champagne-400 text-sm tracking-widest uppercase mb-4 block">
            Get In Touch
          </span>
          <h2 className="section-heading mb-4">
            Let Us <span className="text-gradient-gold">Connect</span>
          </h2>
          <p className="font-body text-ivory-400 max-w-2xl mx-auto">
            Our team of luxury property experts is ready to assist you in finding your dream home.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Location Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card-hover p-8 group"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 flex items-center justify-center bg-champagne-500/10 rounded-xl border border-champagne-500/20 group-hover:bg-champagne-500/20 transition-colors">
                <MapPin className="w-5 h-5 text-champagne-400" />
              </div>
              <div className="flex-1">
                <h3 className="font-display text-lg text-ivory-50 mb-2">Visit Us</h3>
                <p className="font-body text-ivory-400 text-sm leading-relaxed">
                  AUREN ESTATES Tower
                  <br />
                  MG Road, Kochi
                  <br />
                  Kerala - 682017, India
                </p>
              </div>
            </div>
            <div className="mt-6 pt-6 border-t border-ivory-400/10">
              <a
                href="#"
                className="inline-flex items-center gap-2 text-champagne-400 text-sm font-body group-hover:text-champagne-300 transition-colors"
              >
                View on Map
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          {/* Phone Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="glass-card-hover p-8 group"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 flex items-center justify-center bg-champagne-500/10 rounded-xl border border-champagne-500/20 group-hover:bg-champagne-500/20 transition-colors">
                <Phone className="w-5 h-5 text-champagne-400" />
              </div>
              <div className="flex-1">
                <h3 className="font-display text-lg text-ivory-50 mb-2">Call Us</h3>
                <p className="font-body text-ivory-400 text-sm leading-relaxed">
                  <a href="tel:+914842908000" className="hover:text-champagne-400 transition-colors">
                    +91 484 290 8000
                  </a>
                  <br />
                  <a href="tel:+919995008000" className="hover:text-champagne-400 transition-colors">
                    +91 999 500 8000
                  </a>
                </p>
              </div>
            </div>
            <div className="mt-6 pt-6 border-t border-ivory-400/10">
              <a
                href="https://wa.me/919995008000"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-emerald-400 text-sm font-body hover:text-emerald-300 transition-colors"
              >
                WhatsApp Chat
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          {/* Email Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-card-hover p-8 group"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 flex items-center justify-center bg-champagne-500/10 rounded-xl border border-champagne-500/20 group-hover:bg-champagne-500/20 transition-colors">
                <Mail className="w-5 h-5 text-champagne-400" />
              </div>
              <div className="flex-1">
                <h3 className="font-display text-lg text-ivory-50 mb-2">Email Us</h3>
                <p className="font-body text-ivory-400 text-sm leading-relaxed">
                  <a
                    href="mailto:concierge@aurenestates.com"
                    className="hover:text-champagne-400 transition-colors"
                  >
                    concierge@aurenestates.com
                  </a>
                  <br />
                  <a
                    href="mailto:advisory@aurenestates.com"
                    className="hover:text-champagne-400 transition-colors"
                  >
                    advisory@aurenestates.com
                  </a>
                </p>
              </div>
            </div>
            <div className="mt-6 pt-6 border-t border-ivory-400/10 flex items-center gap-4">
              <Clock className="w-4 h-4 text-ivory-400/60" />
              <span className="font-body text-ivory-400/60 text-sm">Mon - Sat: 9AM - 7PM</span>
            </div>
          </motion.div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <p className="font-body text-ivory-400 mb-4">
            Ready to discover your dream property?
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.a
              href="tel:+919995008000"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn-primary"
            >
              <Phone className="w-5 h-5" />
              <span>Call Now</span>
            </motion.a>
            <motion.a
              href="https://wa.me/919995008000"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn-secondary bg-emerald-500/10 border-emerald-500/30 hover:bg-emerald-500/20"
            >
              <span className="text-emerald-400">WhatsApp Enquiry</span>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
