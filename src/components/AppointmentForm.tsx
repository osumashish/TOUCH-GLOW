'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { SALON_INFO } from '@/data/salonData';
import { Calendar, Clock, User, Phone, Mail, Sparkles, CheckCircle2, MessageSquare } from 'lucide-react';

const AppointmentFormContent: React.FC = () => {
  const searchParams = useSearchParams();
  const preselectedService = searchParams.get('service') || '';

  const [formData, setFormData] = useState({
    fullName: '',
    mobileNumber: '',
    email: '',
    service: preselectedService || 'Bridal Makeup',
    preferredDate: '',
    preferredTime: '11:00 AM',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setFormData(prev => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const serviceOptions = [
    'Bridal Makeup',
    'Party Makeup',
    'Engagement Makeup',
    'HD & Airbrush Makeup',
    '1 Month Makeup Masterclass (Course)',
    'Hair Styling & Updos',
    'Skin Care & Facials',
    'Nail Services & Art',
    'Bridal Consultation',
    'Other Service',
  ];

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full Name is required';
    if (!formData.mobileNumber.trim()) {
      newErrors.mobileNumber = 'Mobile Number is required';
    } else if (!/^[0-9+\s-]{10,15}$/.test(formData.mobileNumber.trim())) {
      newErrors.mobileNumber = 'Please enter a valid 10-digit phone number';
    }
    if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.preferredDate) newErrors.preferredDate = 'Please select a preferred date';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitted(true);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="rounded-3xl bg-gradient-to-b from-luxury-charcoal via-luxury-charcoal-light to-luxury-black border border-gold/40 p-6 sm:p-10 shadow-2xl">
        
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 mb-3">
            <Sparkles size={16} className="text-gold" />
            <span className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">
              RESERVE YOUR SLOT
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-ivory tracking-tight mb-3">
            BOOK AN <span className="text-transparent bg-clip-text bg-gold-gradient">APPOINTMENT</span>
          </h2>

          <p className="text-ivory/70 text-sm font-sans">
            Schedule your salon service or reserve a seat for our 1 Month Makeup Masterclass
          </p>
        </div>

        {isSubmitted ? (
          <div className="p-8 sm:p-12 rounded-2xl bg-luxury-black/90 border border-gold/50 text-center animate-fadeIn">
            <div className="w-16 h-16 rounded-full bg-gold-gradient text-luxury-black flex items-center justify-center mx-auto mb-6 shadow-gold-glow">
              <CheckCircle2 size={36} />
            </div>

            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-ivory mb-3">
              Appointment Request Received!
            </h3>

            <p className="text-gold-light text-base font-medium mb-6">
              Thank you! Your appointment request has been received. Our team will contact you shortly to confirm your booking.
            </p>

            <div className="p-4 rounded-xl bg-luxury-charcoal border border-gold/20 text-xs text-ivory/80 max-w-md mx-auto mb-8 text-left space-y-2">
              <p><strong>Name:</strong> {formData.fullName}</p>
              <p><strong>Service:</strong> {formData.service}</p>
              <p><strong>Date:</strong> {formData.preferredDate} at {formData.preferredTime}</p>
              <p><strong>Phone:</strong> {formData.mobileNumber}</p>
            </div>

            <button
              onClick={() => setIsSubmitted(false)}
              className="px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest text-luxury-black bg-gold-gradient hover:bg-gold-gradient-hover transition-all shadow-md"
            >
              BOOK ANOTHER APPOINTMENT
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Full Name */}
              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-ivory/90 mb-2 flex items-center gap-2">
                  <User size={14} className="text-gold" />
                  <span>Full Name *</span>
                </label>
                <input
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  placeholder="Enter your full name"
                  className="w-full px-4 py-3.5 rounded-xl bg-luxury-black/80 border border-gold/30 text-ivory text-sm focus:outline-none focus:border-gold transition-colors"
                />
                {errors.fullName && <p className="text-blush text-xs mt-1">{errors.fullName}</p>}
              </div>

              {/* Mobile Number */}
              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-ivory/90 mb-2 flex items-center gap-2">
                  <Phone size={14} className="text-gold" />
                  <span>Mobile Number *</span>
                </label>
                <input
                  type="tel"
                  value={formData.mobileNumber}
                  onChange={(e) => setFormData({ ...formData, mobileNumber: e.target.value })}
                  placeholder="e.g. 8149712174"
                  className="w-full px-4 py-3.5 rounded-xl bg-luxury-black/80 border border-gold/30 text-ivory text-sm focus:outline-none focus:border-gold transition-colors"
                />
                {errors.mobileNumber && <p className="text-blush text-xs mt-1">{errors.mobileNumber}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Email */}
              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-ivory/90 mb-2 flex items-center gap-2">
                  <Mail size={14} className="text-gold" />
                  <span>Email Address (Optional)</span>
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="yourname@gmail.com"
                  className="w-full px-4 py-3.5 rounded-xl bg-luxury-black/80 border border-gold/30 text-ivory text-sm focus:outline-none focus:border-gold transition-colors"
                />
                {errors.email && <p className="text-blush text-xs mt-1">{errors.email}</p>}
              </div>

              {/* Service Dropdown */}
              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-ivory/90 mb-2 flex items-center gap-2">
                  <Sparkles size={14} className="text-gold" />
                  <span>Select Service / Course *</span>
                </label>
                <select
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-xl bg-luxury-black/80 border border-gold/30 text-ivory text-sm focus:outline-none focus:border-gold transition-colors"
                >
                  {serviceOptions.map((opt, idx) => (
                    <option key={idx} value={opt} className="bg-luxury-black text-ivory">
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Preferred Date */}
              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-ivory/90 mb-2 flex items-center gap-2">
                  <Calendar size={14} className="text-gold" />
                  <span>Preferred Date *</span>
                </label>
                <input
                  type="date"
                  value={formData.preferredDate}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-xl bg-luxury-black/80 border border-gold/30 text-ivory text-sm focus:outline-none focus:border-gold transition-colors"
                />
                {errors.preferredDate && <p className="text-blush text-xs mt-1">{errors.preferredDate}</p>}
              </div>

              {/* Preferred Time */}
              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-ivory/90 mb-2 flex items-center gap-2">
                  <Clock size={14} className="text-gold" />
                  <span>Preferred Time</span>
                </label>
                <select
                  value={formData.preferredTime}
                  onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-xl bg-luxury-black/80 border border-gold/30 text-ivory text-sm focus:outline-none focus:border-gold transition-colors"
                >
                  <option value="10:00 AM">10:00 AM</option>
                  <option value="11:00 AM">11:00 AM (Academy Batch)</option>
                  <option value="01:00 PM">01:00 PM</option>
                  <option value="03:00 PM">03:00 PM</option>
                  <option value="05:00 PM">05:00 PM</option>
                  <option value="07:00 PM">07:00 PM</option>
                </select>
              </div>
            </div>

            {/* Message */}
            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold text-ivory/90 mb-2 flex items-center gap-2">
                <MessageSquare size={14} className="text-gold" />
                <span>Special Requirements or Message</span>
              </label>
              <textarea
                rows={3}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Tell us any specific requirements, function date, or questions..."
                className="w-full px-4 py-3.5 rounded-xl bg-luxury-black/80 border border-gold/30 text-ivory text-sm focus:outline-none focus:border-gold transition-colors resize-none"
              />
            </div>

            {/* Submit CTA */}
            <div className="pt-4 text-center">
              <button
                type="submit"
                className="w-full sm:w-auto px-10 py-4 rounded-full text-xs font-extrabold uppercase tracking-[0.2em] text-luxury-black bg-gold-gradient hover:bg-gold-gradient-hover transition-all duration-300 shadow-gold-glow-lg transform hover:-translate-y-0.5"
              >
                REQUEST APPOINTMENT
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
};

export const AppointmentForm: React.FC = () => {
  return (
    <section className="py-20 bg-luxury-black relative overflow-hidden" id="book-form">
      <Suspense fallback={
        <div className="text-center text-gold py-10 font-serif text-lg">Loading Appointment Form...</div>
      }>
        <AppointmentFormContent />
      </Suspense>
    </section>
  );
};
