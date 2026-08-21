'use client';

import React from 'react';
import { SALON_INFO } from '@/data/salonData';
import { Phone, MapPin, Clock, Mail, MessageCircle, Navigation, Sparkles } from 'lucide-react';

export const ContactSection: React.FC = () => {
  return (
    <section className="py-24 bg-luxury-charcoal relative overflow-hidden" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 mb-3">
            <Sparkles size={16} className="text-gold" />
            <span className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">
              LOCATION & INQUIRIES
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-ivory tracking-tight mb-4">
            VISIT <span className="text-transparent bg-clip-text bg-gold-gradient">TOUCH & GLOW</span>
          </h2>

          <p className="text-ivory/70 text-base font-sans font-light">
            Conveniently Located in Hadapsar, Pune — Connect with Us Today
          </p>

          <div className="w-20 h-1 bg-gold-gradient rounded-full mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Contact Details Card */}
          <div className="lg:col-span-5 rounded-3xl bg-luxury-black/90 border border-gold/30 p-8 shadow-2xl flex flex-col justify-between">
            <div>
              <h3 className="font-serif text-2xl font-bold text-ivory mb-6 pb-4 border-b border-gold/20 flex items-center gap-3">
                <MapPin className="text-gold" size={24} />
                <span>SALON ADDRESS</span>
              </h3>

              {/* Address Display */}
              <div className="mb-8">
                <p className="text-xs uppercase tracking-widest text-blush font-semibold mb-2">
                  SASANE NAGAR, HADAPSAR
                </p>
                <p className="text-base text-ivory font-medium leading-relaxed">
                  {SALON_INFO.address}
                </p>
              </div>

              {/* Phone & Hours */}
              <div className="space-y-6 mb-8">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-gold/10 text-gold flex-shrink-0">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-blush font-semibold">PHONE & APPOINTMENTS</p>
                    <a
                      href={`tel:${SALON_INFO.phone}`}
                      className="text-lg font-serif font-bold text-gold hover:underline"
                    >
                      {SALON_INFO.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-gold/10 text-gold flex-shrink-0">
                    <Clock size={20} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-blush font-semibold">OPERATING HOURS</p>
                    <p className="text-sm text-ivory font-medium">{SALON_INFO.openingHours}</p>
                    <p className="text-xs text-gold-light mt-0.5">{SALON_INFO.academyHours}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-gold/10 text-gold flex-shrink-0">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-blush font-semibold">EMAIL</p>
                    <p className="text-sm text-ivory/80 font-mono">{SALON_INFO.email}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Action Buttons Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-6 border-t border-white/5">
              <a
                href={`tel:${SALON_INFO.phone}`}
                className="py-3 px-4 rounded-xl bg-gold-gradient text-luxury-black text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-md hover:scale-[1.02] transition-transform"
              >
                <Phone size={15} />
                <span>CALL NOW</span>
              </a>

              <a
                href={`https://wa.me/${SALON_INFO.whatsappNumber}?text=${encodeURIComponent(SALON_INFO.whatsappDefaultMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-md hover:scale-[1.02] transition-transform"
              >
                <MessageCircle size={15} />
                <span>WHATSAPP</span>
              </a>
            </div>

          </div>

          {/* Google Maps Column */}
          <div className="lg:col-span-7 rounded-3xl overflow-hidden border border-gold/30 shadow-2xl relative flex flex-col min-h-[450px]">
            <iframe
              title="Touch & Glow Salon Location Map Hadapsar Pune"
              src={SALON_INFO.mapsEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '400px' }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full filter grayscale contrast-125 opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500 flex-grow"
            />

            {/* Map Overlay Button */}
            <div className="p-4 bg-luxury-black/95 border-t border-gold/30 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-ivory uppercase tracking-wider">HADAPSAR, PUNE</p>
                <p className="text-[11px] text-ivory/70">Savitri Shopping Complex, Sasane Nagar</p>
              </div>

              <a
                href={SALON_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest text-luxury-black bg-gold-gradient hover:bg-gold-gradient-hover transition-all flex items-center gap-2 shadow-md"
              >
                <Navigation size={14} />
                <span>GET DIRECTIONS</span>
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
