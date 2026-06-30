import { useState, useEffect, useMemo, useRef } from 'react';
import type { RefObject } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Components
import IntroScreen from './components/IntroScreen';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import FeaturedProperties from './components/FeaturedProperties';
import FeaturedVideo from './components/FeaturedVideo';
import PropertyFilters from './components/PropertyFilters';
import PropertyDetailsModal from './components/PropertyDetailsModal';
import Lifestyle from './components/Lifestyle';
import WhyChooseUs from './components/WhyChooseUs';
import Team from './components/Team';
import Process from './components/Process';
import AIConcierge from './components/AIConcierge';
import EMICalculator from './components/EMICalculator';
import BookingForm from './components/BookingForm';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { X } from 'lucide-react';
// Types
import type { Property } from './data/sampleData';

function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [activeSection, setActiveSection] = useState('home');
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [showEmiModal, setShowEmiModal] = useState(false);
  const [showConcierge, setShowConcierge] = useState(false);
  const [showBookingModal, setShowBookingModal] = useState(false);

  const homeRef = useRef<HTMLDivElement>(null);
  const propertiesRef = useRef<HTMLDivElement>(null);
  const filterRef = useRef<HTMLDivElement>(null);
  const lifestyleRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);

  // Section refs map for navigation
  const sectionRefs = useMemo<Record<string, RefObject<HTMLDivElement | null>>>(
    () => ({
      home: homeRef,
      featured: propertiesRef,
      properties: filterRef,
      lifestyle: lifestyleRef,
      about: aboutRef,
      contact: contactRef,
    }),
    []
  );

  // Handle navigation
  const handleNavigate = (section: string) => {
    const ref = sectionRefs[section];
    if (ref?.current) {
      ref.current.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(section);
    }
  };

  // Handle property click
  const handlePropertyClick = (property: Property) => {
    setSelectedProperty(property);
    document.body.style.overflow = 'hidden';
  };

  // Close property modal
  const handleCloseModal = () => {
    setSelectedProperty(null);
    document.body.style.overflow = '';
  };

  // Handle booking from property modal
  const handleBookVisit = () => {
    handleCloseModal();
    setTimeout(() => setShowBookingModal(true), 120);
  };

  // Scroll to top when entering the experience
  useEffect(() => {
    if (!showIntro) {
      window.scrollTo(0, 0);
      const timer1 = setTimeout(() => window.scrollTo(0, 0), 0);
      const timer2 = setTimeout(() => window.scrollTo(0, 0), 100);
      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
      };
    }
  }, [showIntro]);

  // Responsive scroll spy to track active section
  useEffect(() => {
    if (showIntro) return;

    const handleScrollSpy = () => {
      const scrollPosition = window.scrollY + 200; // Buffer for navbar height

      // Find which section is currently active based on closest offsetTop from above
      let currentSection = 'home';
      let maxOffset = -1;
      
      const sections = ['home', 'featured', 'properties', 'lifestyle', 'about', 'contact'];
      for (const section of sections) {
        const ref = sectionRefs[section];
        if (ref?.current) {
          const offsetTop = ref.current.offsetTop;
          if (scrollPosition >= offsetTop && offsetTop > maxOffset) {
            maxOffset = offsetTop;
            currentSection = section;
          }
        }
      }

      // Keep contact active near the footer/contact bottom of the page
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 100) {
        currentSection = 'contact';
      }

      if (currentSection !== activeSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener('scroll', handleScrollSpy, { passive: true });
    // Run once on mount / update
    handleScrollSpy();

    return () => window.removeEventListener('scroll', handleScrollSpy);
  }, [activeSection, sectionRefs, showIntro]);

  return (
    <div className="min-h-screen bg-matte-black text-ivory-100 overflow-x-hidden">
      <AnimatePresence mode="wait">
        {showIntro ? (
          <IntroScreen key="intro" onComplete={() => setShowIntro(false)} />
        ) : (
          <motion.div
            key="main-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Navbar */}
            <Navbar 
              activeSection={activeSection} 
              onNavigate={handleNavigate} 
              onOpenBooking={() => setShowBookingModal(true)}
            />

            {/* Sections */}
            <main>
              {/* Hero Section */}
              <div ref={homeRef} id="home">
                <Hero onNavigate={handleNavigate} />
              </div>

              {/* Stats Section */}
              <Stats />

              {/* Featured Properties */}
              <div ref={propertiesRef} id="properties">
                <FeaturedProperties
                  onPropertyClick={handlePropertyClick}
                  onViewAll={() => handleNavigate('properties')}
                />
              </div>

              {/* Featured Video Section */}
              <FeaturedVideo onNavigate={handleNavigate} />

              {/* Property Filters */}
              <div ref={filterRef}>
                <PropertyFilters onPropertyClick={handlePropertyClick} />
              </div>

              {/* Lifestyle Section */}
              <div ref={lifestyleRef}>
                <Lifestyle />
              </div>

              {/* Why Choose Us & Team (About) */}
              <div ref={aboutRef}>
                <WhyChooseUs />
                <Team />
              </div>



              {/* Purchase Journey */}
              <Process />

              {/* Testimonials */}
              <div>
                <Testimonials />
              </div>

              {/* Contact Section */}
              <div ref={contactRef}>
                <Contact />
              </div>
            </main>

            {/* Footer */}
            <Footer />



            {/* Premium Floating Property Concierge */}
            <AIConcierge 
              onPropertyClick={handlePropertyClick} 
              onOpenEmiCalculator={() => setShowEmiModal(true)}
              isOpen={showConcierge}
              onOpen={() => setShowConcierge(true)}
              onClose={() => setShowConcierge(false)}
            />

            {/* Property Details Modal */}
            <PropertyDetailsModal
              property={selectedProperty}
              onClose={handleCloseModal}
              onBookVisit={handleBookVisit}
            />

            {/* EMI Calculator Modal */}
            <AnimatePresence>
              {showEmiModal && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
                  onClick={() => setShowEmiModal(false)}
                >
                  <motion.div
                    initial={{ scale: 0.95, y: 20 }}
                    animate={{ scale: 1, y: 0 }}
                    exit={{ scale: 0.95, y: 20 }}
                    onClick={(e) => e.stopPropagation()}
                    className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl border border-gold-500/20 bg-matte-950 p-6 md:p-10 shadow-2xl hide-scrollbar"
                  >
                    <button
                      onClick={() => setShowEmiModal(false)}
                      className="absolute top-6 right-6 w-10 h-10 rounded-full border border-ivory-400/10 hover:border-gold-500/40 hover:text-gold-400 flex items-center justify-center text-ivory-400 transition-all cursor-pointer z-10"
                    >
                      <X className="w-5 h-5" />
                    </button>
                    
                    <EMICalculator isModalView={true} />
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Booking Form Modal */}
            <AnimatePresence>
              {showBookingModal && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
                  onClick={() => setShowBookingModal(false)}
                >
                  <motion.div
                    initial={{ scale: 0.95, y: 20 }}
                    animate={{ scale: 1, y: 0 }}
                    exit={{ scale: 0.95, y: 20 }}
                    onClick={(e) => e.stopPropagation()}
                    className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl border border-gold-500/20 bg-matte-950 p-6 md:p-10 shadow-2xl hide-scrollbar"
                  >
                    <button
                      onClick={() => setShowBookingModal(false)}
                      className="absolute top-6 right-6 w-10 h-10 rounded-full border border-ivory-400/10 hover:border-gold-500/40 hover:text-gold-400 flex items-center justify-center text-ivory-400 transition-all cursor-pointer z-10"
                    >
                      <X className="w-5 h-5" />
                    </button>
                    
                    <BookingForm isModalView={true} />
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
