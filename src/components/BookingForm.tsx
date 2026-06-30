import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Calendar, User, Mail, Phone, Home, MessageSquare, Check, Loader2 } from 'lucide-react';
import { properties } from '../data/sampleData';

interface BookingFormProps {
  isModalView?: boolean;
}

export default function BookingForm({ isModalView = false }: BookingFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    property: '',
    date: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setSubmitted(true);
    setLoading(false);
  };

  const formContent = (
    <div className={`relative z-10 max-w-5xl mx-auto ${isModalView ? 'px-0' : 'px-6 lg:px-8'}`}>
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center mb-12"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-champagne-500/10 border border-champagne-500/20 rounded-full mb-6">
          <Calendar className="w-4 h-4 text-champagne-400" />
          <span className="font-body text-champagne-400 text-sm">Schedule a Visit</span>
        </div>
        <h2 className="section-heading mb-4">
          Book Your <span className="text-gradient-gold">Site Visit</span>
        </h2>
        <p className="font-body text-ivory-400 max-w-2xl mx-auto">
          Experience luxury firsthand. Schedule a personalized site visit and let our experts guide you through your dream property.
        </p>
      </motion.div>

      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="glass-card p-12 text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 15 }}
              className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-emerald-400 to-emerald-500 rounded-full flex items-center justify-center"
            >
              <Check className="w-10 h-10 text-white" />
            </motion.div>
            <h3 className="font-display text-3xl text-ivory-50 mb-4">
              Booking Confirmed!
            </h3>
            <p className="font-body text-ivory-400 mb-8 max-w-md mx-auto">
              Thank you, {formData.name}! Our team will contact you shortly to confirm your site visit to {formData.property}. Check your email for confirmation details.
            </p>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                setSubmitted(false);
                setFormData({
                  name: '',
                  phone: '',
                  email: '',
                  property: '',
                  date: '',
                  message: '',
                });
              }}
              className="btn-primary"
            >
              Book Another Visit
            </motion.button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            onSubmit={handleSubmit}
            className="glass-card p-8 md:p-12"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Name */}
              <div>
                <label className="flex items-center gap-2 text-ivory-400 text-sm font-body mb-2">
                  <User className="w-4 h-4 text-champagne-400" />
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="input-luxury"
                  placeholder="Enter your name"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="flex items-center gap-2 text-ivory-400 text-sm font-body mb-2">
                  <Phone className="w-4 h-4 text-champagne-400" />
                  Phone Number
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="input-luxury"
                  placeholder="Enter your phone number"
                />
              </div>

              {/* Email */}
              <div>
                <label className="flex items-center gap-2 text-ivory-400 text-sm font-body mb-2">
                  <Mail className="w-4 h-4 text-champagne-400" />
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="input-luxury"
                  placeholder="Enter your email"
                />
              </div>

              {/* Property Select */}
              <div>
                <label className="flex items-center gap-2 text-ivory-400 text-sm font-body mb-2">
                  <Home className="w-4 h-4 text-champagne-400" />
                  Select Property
                </label>
                <div className="relative">
                  <select
                    required
                    value={formData.property}
                    onChange={(e) => setFormData({ ...formData, property: e.target.value })}
                    className="select-luxury pr-10"
                  >
                    <option value="" disabled>Select a property</option>
                    {properties.map((prop) => (
                      <option key={prop.id} value={prop.name}>
                        {prop.name}
                      </option>
                    ))}
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-ivory-400/50">
                    ▼
                  </div>
                </div>
              </div>

              {/* Date */}
              <div className="md:col-span-2">
                <label className="flex items-center gap-2 text-ivory-400 text-sm font-body mb-2">
                  <Calendar className="w-4 h-4 text-champagne-400" />
                  Preferred Date
                </label>
                <input
                  type="date"
                  required
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="input-luxury"
                />
              </div>

              {/* Message */}
              <div className="md:col-span-2">
                <label className="flex items-center gap-2 text-ivory-400 text-sm font-body mb-2">
                  <MessageSquare className="w-4 h-4 text-champagne-400" />
                  Additional Message
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={4}
                  className="input-luxury resize-none"
                  placeholder="Any specific requirements or questions..."
                />
              </div>
            </div>

            {/* Submit Button */}
            <div className="mt-8">
              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: loading ? 1 : 1.02 }}
                whileTap={{ scale: loading ? 1 : 0.98 }}
                className="btn-primary w-full justify-center disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Confirming Booking...</span>
                  </>
                ) : (
                  <>
                    <Calendar className="w-5 h-5" />
                    <span>Confirm Site Visit</span>
                  </>
                )}
              </motion.button>
            </div>

            <p className="text-center font-body text-ivory-400/60 text-xs mt-4">
              By submitting, you agree to receive communications from AUREN ESTATES regarding your booking and property updates.
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );

  if (isModalView) {
    return formContent;
  }

  return (
    <section className="relative py-24 md:py-32 overflow-hidden bg-gradient-dark">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-champagne-400/30 to-transparent" />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(circle at 30% 20%, rgba(212, 175, 55, 0.08) 0%, transparent 50%), radial-gradient(circle at 70% 80%, rgba(212, 175, 55, 0.08) 0%, transparent 50%)',
          }}
        />
      </div>
      {formContent}
    </section>
  );
}
