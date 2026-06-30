import { motion } from 'framer-motion';
import { MapPin, BedDouble, Maximize, ArrowRight } from 'lucide-react';
import type { Property } from '../data/sampleData';

interface PropertyCardProps {
  property: Property;
  index: number;
  onClick: () => void;
}

export default function PropertyCard({ property, index, onClick }: PropertyCardProps) {
  const statusColors = {
    'Ready to Move': 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
    'Upcoming': 'bg-sky-500/20 text-sky-400 border-sky-500/30',
    'Premium': 'bg-champagne-500/20 text-champagne-400 border-champagne-500/30',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group"
    >
      <div
        onClick={onClick}
        className="relative glass-card-hover cursor-pointer overflow-hidden"
      >
        {/* Image Container */}
        <div className="relative aspect-[4/3] overflow-hidden rounded-t-2xl">
          <img
            src={property.image}
            alt={property.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-matte-black via-transparent to-transparent opacity-60" />

          {/* Status Badge */}
          <div className="absolute top-4 left-4">
            <span
              className={`inline-flex px-3 py-1.5 text-xs font-body font-medium rounded-full border backdrop-blur-sm ${statusColors[property.status]}`}
            >
              {property.status}
            </span>
          </div>

          {/* Type Badge */}
          <div className="absolute top-4 right-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-matte-black/60 backdrop-blur-sm text-ivory-200 text-xs font-body font-medium rounded-full border border-ivory-400/20">
              {property.type}
            </span>
          </div>

          {/* Price Overlay */}
          <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
            <div className="font-display text-2xl md:text-3xl font-bold text-ivory-50 text-shadow-elegant">
              {property.priceDisplay}
            </div>
          </div>

          {/* Hover overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            className="absolute inset-0 bg-gradient-to-t from-champagne-500/30 to-transparent flex items-end justify-center pb-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          >
            <span className="flex items-center gap-2 text-ivory-50 font-body font-medium">
              View Details
              <ArrowRight className="w-4 h-4" />
            </span>
          </motion.div>
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="font-display text-xl md:text-2xl font-semibold text-ivory-50 mb-2 group-hover:text-champagne-400 transition-colors duration-300">
            {property.name}
          </h3>

          <div className="flex items-center gap-1.5 mb-4">
            <MapPin className="w-4 h-4 text-champagne-400" />
            <span className="font-body text-ivory-400 text-sm">{property.location}</span>
          </div>

          <div className="flex items-center gap-4 pt-4 border-t border-ivory-400/10">
            {property.bhk !== 'NA' && (
              <div className="flex items-center gap-1.5">
                <BedDouble className="w-4 h-4 text-ivory-400/60" />
                <span className="font-body text-ivory-300 text-sm">{property.bhk}</span>
              </div>
            )}
            <div className="flex items-center gap-1.5">
              <Maximize className="w-4 h-4 text-ivory-400/60" />
              <span className="font-body text-ivory-300 text-sm">
                {property.sqft > 0 ? `${property.sqft.toLocaleString()} sqft` : property.landArea}
              </span>
            </div>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-champagne-400/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>
    </motion.div>
  );
}
