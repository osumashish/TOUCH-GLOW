'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { SALON_SERVICES, ServiceItem } from '@/data/salonData';
import { Sparkles, ArrowRight, Calendar } from 'lucide-react';

export const ServicesSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', name: 'All Services' },
    { id: 'makeup', name: 'Makeup' },
    { id: 'hair', name: 'Hair' },
    { id: 'skin', name: 'Skin' },
    { id: 'nails', name: 'Nails' },
  ];

  const filteredServices = activeCategory === 'all'
    ? SALON_SERVICES
    : SALON_SERVICES.filter(service => service.category === activeCategory);

  return (
    <section className="py-24 bg-luxury-charcoal relative overflow-hidden">
      {/* Background Subtle Gradient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 mb-3">
            <Sparkles size={16} className="text-gold" />
            <span className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">
              PREMIUM SALON OFFERINGS
            </span>
            <Sparkles size={16} className="text-gold" />
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-ivory tracking-tight mb-4">
            BEAUTY, <span className="text-transparent bg-clip-text bg-gold-gradient">REDEFINED</span>
          </h2>

          <p className="text-ivory/70 text-base sm:text-lg font-sans font-light">
            Everything You Need to Look & Feel Your Best
          </p>

          <div className="w-20 h-1 bg-gold-gradient rounded-full mx-auto mt-4" />
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-widest transition-all duration-300 ${
                activeCategory === cat.id
                  ? 'bg-gold-gradient text-luxury-black shadow-gold-glow scale-105'
                  : 'bg-luxury-black/60 text-ivory/80 hover:text-gold border border-gold/20 hover:border-gold/40'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service: ServiceItem) => (
            <div
              key={service.id}
              className="group rounded-2xl bg-luxury-black/80 border border-gold/20 hover:border-gold/60 overflow-hidden shadow-xl hover:shadow-gold-glow transition-all duration-500 flex flex-col justify-between transform hover:-translate-y-1.5"
            >
              <div>
                {/* Service Card Image */}
                <div className="relative h-60 w-full overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/30 to-transparent" />
                  
                  {/* Category Pill */}
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-blush-gradient text-luxury-black shadow-md">
                    {service.category}
                  </span>

                  {/* Price Tag if available */}
                  {service.price && (
                    <span className="absolute bottom-4 right-4 px-3 py-1 rounded-full text-xs font-semibold bg-luxury-black/90 text-gold border border-gold/30">
                      {service.price}
                    </span>
                  )}
                </div>

                {/* Service Details */}
                <div className="p-6">
                  <h3 className="font-serif text-2xl font-bold text-ivory group-hover:text-gold transition-colors mb-3">
                    {service.name}
                  </h3>
                  <p className="text-ivory/70 text-sm leading-relaxed mb-6 font-sans">
                    {service.description}
                  </p>
                </div>
              </div>

              {/* Card Footer CTA */}
              <div className="px-6 pb-6 pt-0 flex items-center justify-between border-t border-white/5 pt-4">
                <Link
                  href={`/book?service=${encodeURIComponent(service.name)}`}
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold group-hover:text-gold-light transition-colors"
                >
                  <Calendar size={14} />
                  <span>BOOK SERVICE</span>
                </Link>

                <Link
                  href="/services"
                  className="w-8 h-8 rounded-full bg-gold/10 group-hover:bg-gold-gradient text-gold group-hover:text-luxury-black flex items-center justify-center transition-all duration-300"
                >
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-3 px-8 py-3.5 rounded-full text-xs font-bold uppercase tracking-[0.2em] text-ivory border border-gold/40 hover:border-gold bg-luxury-black/80 hover:bg-gold/10 transition-all duration-300"
          >
            <span>VIEW ALL SALON PACKAGES & PRICING</span>
            <ArrowRight size={16} className="text-gold" />
          </Link>
        </div>

      </div>
    </section>
  );
};
