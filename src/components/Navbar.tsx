import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  onNavigate: (section: string) => void;
  onOpenBooking?: () => void;
}

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'featured', label: 'Featured' },
  { id: 'properties', label: 'Properties' },
  { id: 'lifestyle', label: 'Lifestyle' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ activeSection, onNavigate, onOpenBooking }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNav = (section: string) => {
    onNavigate(section);
    setMobileMenuOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled || mobileMenuOpen
          ? 'bg-matte-black/95 backdrop-blur-xl border-b border-ivory-400/10'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 relative">
          {/* Logo */}
          <motion.button
            onClick={() => handleNav('home')}
            className="flex items-center gap-3 group"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            aria-label="Go to home"
          >
            <div className="relative w-10 h-10 flex items-center justify-center">
              <div className="absolute inset-0 border border-champagne-400 rounded-lg transform rotate-45" />
              <span className="font-accent text-champagne-400 text-lg font-semibold">A</span>
            </div>
            <div className="flex flex-col text-left">
              <span className="font-accent text-ivory-50 text-lg tracking-wider leading-none">AUREN</span>
              <span className="font-body text-champagne-400 text-[10px] tracking-[0.25em] leading-none mt-0.5">ESTATES</span>
            </div>
          </motion.button>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1 absolute left-1/2 -translate-x-1/2">
            {navItems.map((item) => (
              <motion.button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`relative px-4 py-2 font-body text-sm transition-colors duration-300 ${
                  activeSection === item.id ? 'text-champagne-400' : 'text-ivory-300 hover:text-ivory-50'
                }`}
                whileHover={{ y: -2 }}
              >
                {item.label}
                {activeSection === item.id && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-champagne-400"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </motion.button>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onOpenBooking}
              className="px-6 py-3 bg-gradient-to-r from-champagne-500 to-gold-500 text-matte-black font-body text-sm font-semibold rounded-full hover:shadow-gold transition-shadow duration-300"
            >
              Book a Site Visit
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            className="lg:hidden p-2 text-ivory-200"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <motion.div
        initial={false}
        animate={{ height: mobileMenuOpen ? 'auto' : 0, opacity: mobileMenuOpen ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="lg:hidden overflow-hidden bg-matte-black/98 backdrop-blur-xl border-t border-ivory-400/10"
      >
        <div className="px-6 py-6 space-y-2">
          {navItems.map((item) => (
            <motion.button
              key={item.id}
              onClick={() => handleNav(item.id)}
              className={`block w-full text-left px-4 py-3 rounded-lg transition-colors duration-300 font-body text-base ${
                activeSection === item.id
                  ? 'text-champagne-400 bg-champagne-400/10 font-medium'
                  : 'text-ivory-300 hover:text-ivory-50 hover:bg-ivory-400/5'
              }`}
            >
              {item.label}
            </motion.button>
          ))}
          <div className="pt-4 mt-4 border-t border-ivory-400/10">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                if (onOpenBooking) onOpenBooking();
                setMobileMenuOpen(false);
              }}
              className="w-full mt-2 px-6 py-4 bg-gradient-to-r from-champagne-500 to-gold-500 text-matte-black font-body font-semibold rounded-full"
            >
              Book a Site Visit
            </motion.button>
          </div>
        </div>
      </motion.div>
    </motion.nav>
  );
}
