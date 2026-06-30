import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import {
  X,
  MapPin,
  BedDouble,
  Maximize,
  Home,
  Download,
  Calendar,
  Phone,
  MessageCircle,
  ChevronLeft,
  ChevronRight,
  Check,
  Building2,
  Compass,
} from 'lucide-react';
import type { Property } from '../data/sampleData';

interface PropertyDetailsModalProps {
  property: Property | null;
  onClose: () => void;
  onBookVisit: () => void;
}

export default function PropertyDetailsModal({ property, onClose, onBookVisit }: PropertyDetailsModalProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!property) return null;

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % property.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + property.images.length) % property.images.length);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-matte-black/95 backdrop-blur-lg overflow-y-auto"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-6xl my-8 glass-card overflow-hidden"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center bg-matte-black/80 backdrop-blur-sm rounded-full border border-ivory-400/20 text-ivory-300 hover:text-ivory-50 hover:border-ivory-400/40 transition-all"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Image Gallery */}
            <div className="relative aspect-[4/3] lg:aspect-auto">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentImageIndex}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  src={property.images[currentImageIndex]}
                  alt={property.name}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>

              {/* Navigation Arrows */}
              {property.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-matte-black/60 backdrop-blur-sm rounded-full border border-ivory-400/20 text-ivory-200 hover:bg-matte-black/80 transition-all"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-matte-black/60 backdrop-blur-sm rounded-full border border-ivory-400/20 text-ivory-200 hover:bg-matte-black/80 transition-all"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}

              {/* Image Thumbnails */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {property.images.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      index === currentImageIndex
                        ? 'bg-champagne-400 w-6'
                        : 'bg-ivory-400/50 hover:bg-ivory-400/70'
                    }`}
                  />
                ))}
              </div>

              {/* Status Badge */}
              <div className="absolute top-4 left-4">
                <span
                  className={`inline-flex px-4 py-2 text-sm font-body font-medium rounded-full border backdrop-blur-sm ${
                    property.status === 'Ready to Move'
                      ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                      : property.status === 'Upcoming'
                      ? 'bg-sky-500/20 text-sky-400 border-sky-500/30'
                      : 'bg-champagne-500/20 text-champagne-400 border-champagne-500/30'
                  }`}
                >
                  {property.status}
                </span>
              </div>
            </div>

            {/* Property Details */}
            <div className="p-6 md:p-8 lg:p-10 overflow-y-auto max-h-[70vh] hide-scrollbar">
              {/* Header */}
              <div className="mb-8">
                <div className="flex items-center gap-2 text-champagne-400 text-sm font-body mb-2">
                  <Home className="w-4 h-4" />
                  {property.type}
                </div>
                <h2 className="font-display text-3xl md:text-4xl font-semibold text-ivory-50 mb-3">
                  {property.name}
                </h2>
                <div className="flex items-center gap-1.5 text-ivory-400">
                  <MapPin className="w-4 h-4 text-champagne-400" />
                  <span className="font-body">{property.location} - {property.area}</span>
                </div>
              </div>

              {/* Price */}
              <div className="glass-card p-6 mb-8">
                <div className="font-body text-ivory-400 text-sm mb-1">Starting Price</div>
                <div className="font-display text-4xl font-bold text-gradient-gold">
                  {property.priceDisplay}
                </div>
              </div>

              {/* Key Details */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                {property.bhk !== 'NA' && (
                  <div className="bg-charcoal-800/40 rounded-xl p-4 border border-ivory-400/10">
                    <div className="flex items-center gap-2 text-ivory-400 text-sm mb-1">
                      <BedDouble className="w-4 h-4" />
                      <span className="font-body">Bedrooms</span>
                    </div>
                    <div className="font-display text-xl text-ivory-50">{property.bhk}</div>
                  </div>
                )}
                <div className="bg-charcoal-800/40 rounded-xl p-4 border border-ivory-400/10">
                  <div className="flex items-center gap-2 text-ivory-400 text-sm mb-1">
                    <Maximize className="w-4 h-4" />
                    <span className="font-body">{property.type === 'Plot' ? 'Land Area' : 'Built-up Area'}</span>
                  </div>
                  <div className="font-display text-xl text-ivory-50">
                    {property.sqft > 0 ? `${property.sqft.toLocaleString()} sqft` : property.landArea}
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="mb-8">
                <h3 className="font-display text-xl text-ivory-50 mb-3">About this Property</h3>
                <p className="font-body text-ivory-400 leading-relaxed">{property.description}</p>
              </div>

              {/* Amenities */}
              <div className="mb-8">
                <h3 className="font-display text-xl text-ivory-50 mb-4">Amenities</h3>
                <div className="grid grid-cols-2 gap-3">
                  {property.amenities.map((amenity) => (
                    <div
                      key={amenity}
                      className="flex items-center gap-2 text-ivory-300"
                    >
                      <div className="w-5 h-5 flex items-center justify-center bg-champagne-500/20 rounded-full">
                        <Check className="w-3 h-3 text-champagne-400" />
                      </div>
                      <span className="font-body text-sm">{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Nearby Places */}
              <div className="mb-8">
                <h3 className="font-display text-xl text-ivory-50 mb-4">Nearby Places</h3>
                <div className="space-y-3">
                  {property.nearby.map((place) => (
                    <div
                      key={place.name}
                      className="flex items-center justify-between p-3 bg-charcoal-800/40 rounded-xl border border-ivory-400/10"
                    >
                      <div className="flex items-center gap-3">
                        <Compass className="w-4 h-4 text-champagne-400" />
                        <span className="font-body text-ivory-300">{place.name}</span>
                      </div>
                      <span className="font-body text-ivory-400 text-sm">{place.distance}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floor Plan & Map Placeholder */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="aspect-video bg-charcoal-800/40 rounded-xl border border-ivory-400/10 flex flex-col items-center justify-center">
                  <Building2 className="w-8 h-8 text-ivory-400/40 mb-2" />
                  <span className="font-body text-ivory-400/60 text-sm">Floor Plan</span>
                </div>
                <div className="aspect-video bg-charcoal-800/40 rounded-xl border border-ivory-400/10 flex flex-col items-center justify-center">
                  <MapPin className="w-8 h-8 text-ivory-400/40 mb-2" />
                  <span className="font-body text-ivory-400/60 text-sm">Map View</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onBookVisit}
                  className="btn-primary w-full justify-center"
                >
                  <Calendar className="w-5 h-5" />
                  <span>Book Site Visit</span>
                </motion.button>

                <div className="grid grid-cols-3 gap-3">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="btn-secondary py-3 px-4 justify-center text-sm"
                  >
                    <Download className="w-4 h-4" />
                    <span className="hidden sm:inline">Brochure</span>
                  </motion.button>

                  <motion.a
                    href="tel:+919995008000"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="btn-secondary py-3 px-4 justify-center text-sm"
                  >
                    <Phone className="w-4 h-4" />
                    <span className="hidden sm:inline">Call</span>
                  </motion.a>

                  <motion.a
                    href="https://wa.me/919995008000"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="btn-secondary py-3 px-4 justify-center text-sm border-emerald-500/30 hover:bg-emerald-500/10 text-emerald-400"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span className="hidden sm:inline">WhatsApp</span>
                  </motion.a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
