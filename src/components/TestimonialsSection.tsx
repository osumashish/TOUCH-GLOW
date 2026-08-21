'use client';

import React from 'react';
import { TESTIMONIALS, TestimonialItem } from '@/data/salonData';
import { Sparkles, Star, Quote, Info } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-24 bg-luxury-charcoal relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 mb-3">
            <Sparkles size={16} className="text-gold" />
            <span className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">
              REVIEWS & EXPERIENCES
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-ivory tracking-tight mb-4">
            WHAT OUR <span className="text-transparent bg-clip-text bg-gold-gradient">CLIENTS SAY</span>
          </h2>

          <p className="text-ivory/70 text-base font-sans font-light">
            Real Feedback from Brides, Salon Clients & Academy Graduates
          </p>

          <div className="w-20 h-1 bg-gold-gradient rounded-full mx-auto mt-4" />
        </div>

        {/* Owner Editable Placeholder Note */}
        <div className="max-w-2xl mx-auto mb-12 p-3 rounded-xl bg-gold/10 border border-gold/30 flex items-center justify-center gap-2 text-xs text-gold-light text-center">
          <Info size={16} className="text-gold flex-shrink-0" />
          <span>Note for Salon Owner: Testimonials below are formatted templates. Replace or update reviews easily in <code className="bg-luxury-black/60 px-1.5 py-0.5 rounded text-gold">src/data/salonData.ts</code></span>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {TESTIMONIALS.map((item: TestimonialItem) => (
            <div
              key={item.id}
              className="p-8 rounded-2xl bg-luxury-black/90 border border-gold/20 hover:border-gold/60 shadow-xl transition-all duration-300 flex flex-col justify-between relative group"
            >
              <Quote size={40} className="text-gold/15 absolute top-6 right-6 group-hover:text-gold/30 transition-colors" />

              <div>
                {/* Gold Stars */}
                <div className="flex items-center gap-1 mb-4 text-gold">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>

                {/* Comment */}
                <p className="text-ivory/80 text-sm sm:text-base italic font-sans leading-relaxed mb-6">
                  "{item.comment}"
                </p>
              </div>

              {/* Client Info */}
              <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                <div>
                  <h3 className="font-serif font-bold text-lg text-ivory">
                    {item.name}
                  </h3>
                  <p className="text-xs text-blush font-medium">
                    {item.role} • {item.serviceOrCourse}
                  </p>
                </div>
                <span className="text-[10px] text-ivory/50 uppercase tracking-widest font-mono">
                  {item.date}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
