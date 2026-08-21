'use client';

import React from 'react';
import { ServicesSection } from '@/components/ServicesSection';
import { BridalSection } from '@/components/BridalSection';
import { AppointmentForm } from '@/components/AppointmentForm';
import { Sparkles } from 'lucide-react';

export default function ServicesPage() {
  return (
    <div className="pt-24 pb-16 bg-luxury-black">
      {/* Banner */}
      <section className="py-16 bg-luxury-charcoal border-b border-gold/20 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 mb-3">
            <Sparkles size={16} className="text-gold" />
            <span className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">
              LUXURY BEAUTY & GROOMING
            </span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl font-bold text-ivory tracking-tight mb-4">
            OUR SALON <span className="text-transparent bg-clip-text bg-gold-gradient">SERVICES</span>
          </h1>

          <p className="text-ivory/70 text-base sm:text-lg max-w-2xl mx-auto font-sans font-light">
            Professional Makeup, Hair, Skin & Nail Transformations in Hadapsar, Pune
          </p>
        </div>
      </section>

      <ServicesSection />
      <BridalSection />
      <AppointmentForm />
    </div>
  );
}
