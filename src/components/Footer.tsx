import { motion } from 'framer-motion';
import { Facebook, Twitter, Linkedin, Instagram, ArrowUpRight } from 'lucide-react';

const footerLinks = {
  properties: [
    { label: 'Villas', href: '#villas' },
    { label: 'Apartments', href: '#apartments' },
    { label: 'Plots', href: '#plots' },
    { label: 'Premium Collection', href: '#premium' },
    { label: 'Upcoming Projects', href: '#upcoming' },
  ],
  company: [
    { label: 'About Us', href: '#about' },
    { label: 'Our Team', href: '#team' },
    { label: 'Careers', href: '#careers' },
    { label: 'Press', href: '#press' },
    { label: 'Partners', href: '#partners' },
  ],
  support: [
    { label: 'Contact Us', href: '#contact' },
    { label: 'Book Site Visit', href: '#booking' },
    { label: 'EMI Calculator', href: '#emi' },
    { label: 'FAQs', href: '#faqs' },
    { label: 'Privacy Policy', href: '#privacy' },
  ],
};

const socialLinks = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Instagram, href: '#', label: 'Instagram' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-matte-900 border-t border-ivory-400/10">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 md:gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-6"
            >
              <div className="relative w-10 h-10 flex items-center justify-center">
                <div className="absolute inset-0 border border-champagne-400 rounded-lg transform rotate-45" />
                <span className="font-accent text-champagne-400 text-lg font-semibold">A</span>
              </div>
              <div className="flex flex-col text-left">
                <span className="font-accent text-ivory-50 text-lg tracking-wider leading-none">
                  AUREN
                </span>
                <span className="font-body text-champagne-400 text-[10px] tracking-[0.25em] leading-none mt-0.5">
                  ESTATES
                </span>
              </div>
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-body text-ivory-400 text-sm leading-relaxed max-w-sm mb-6"
            >
              Crafting extraordinary living experiences across Kerala's most sought-after locations. Your dream home awaits at AUREN ESTATES.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-4"
            >
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 flex items-center justify-center bg-charcoal-800/60 border border-ivory-400/10 rounded-lg text-ivory-400 hover:text-champagne-400 hover:border-champagne-400/30 transition-all"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </motion.div>
          </div>

          {/* Properties */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="font-display text-ivory-50 text-lg mb-4">Properties</h4>
            <ul className="space-y-3">
              {footerLinks.properties.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="font-body text-ivory-400 text-sm hover:text-champagne-400 transition-colors inline-flex items-center gap-1 group"
                  >
                    {link.label}
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Company */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h4 className="font-display text-ivory-50 text-lg mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="font-body text-ivory-400 text-sm hover:text-champagne-400 transition-colors inline-flex items-center gap-1 group"
                  >
                    {link.label}
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Support */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <h4 className="font-display text-ivory-50 text-lg mb-4">Support</h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="font-body text-ivory-400 text-sm hover:text-champagne-400 transition-colors inline-flex items-center gap-1 group"
                  >
                    {link.label}
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-ivory-400/10 py-6">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="font-body text-ivory-400/60 text-xs text-center md:text-left">
              {currentYear} AUREN ESTATES. All rights reserved. Crafted with excellence.
            </p>
            <div className="flex items-center gap-6">
              <a
                href="#"
                className="font-body text-ivory-400/60 text-xs hover:text-ivory-400 transition-colors"
              >
                Terms of Service
              </a>
              <a
                href="#"
                className="font-body text-ivory-400/60 text-xs hover:text-ivory-400 transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="font-body text-ivory-400/60 text-xs hover:text-ivory-400 transition-colors"
              >
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
