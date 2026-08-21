'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Sparkles, CheckCircle2, Calendar, Crown } from 'lucide-react';

export const BridalSection: React.FC = () => {
  const bridalServices = [
    'Traditional HD Bridal Makeup',
    'Airbrush Bridal Makeup',
    'Engagement & Roka Looks',
    'Reception Glamour Makeup',
    'Bridal Floral Hairstyling',
    'Saree Draping (Nauvari & Classic)',
    'Dupatta & Head Veil Setting',
    'Pre-Bridal Skincare Preparation',
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-luxury-black via-luxury-charcoal to-luxury-black relative overflow-hidden">
      {/* Subtle Rose/Gold Aura */}
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-blush/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Content Column */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blush/20 border border-blush/40 text-blush text-xs font-semibold uppercase tracking-widest mb-4">
              <Crown size={14} />
              <span>BESPOKE BRIDAL EXPERIENCE</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-ivory tracking-tight mb-4 leading-tight">
              YOUR SPECIAL DAY. <br />
              <span className="text-transparent bg-clip-text bg-gold-gradient">YOUR PERFECT LOOK.</span>
            </h2>

            <div className="w-20 h-1 bg-gold-gradient rounded-full mb-6" />

            <p className="text-ivory/80 text-base leading-relaxed mb-8 font-sans">
              At Touch & Glow, we understand that your wedding is the most cherished milestone of your life. Our bridal transformations combine regal Indian aesthetic elegance with camera-ready HD and airbrush technology to ensure you glow from morning rituals to evening reception.
            </p>

            {/* Bridal Services List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-10">
              {bridalServices.map((service, idx) => (
                <div key={idx} className="flex items-center gap-3 p-2.5 rounded-lg bg-luxury-black/60 border border-white/5">
                  <CheckCircle2 size={16} className="text-gold flex-shrink-0" />
                  <span className="text-xs sm:text-sm text-ivory/90 font-medium">{service}</span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <Link
                href="/book?service=Bridal%20Makeup"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-xs font-bold uppercase tracking-[0.15em] text-luxury-black bg-gold-gradient hover:bg-gold-gradient-hover transition-all duration-300 shadow-gold-glow-lg"
              >
                <Calendar size={16} />
                <span>BOOK BRIDAL CONSULTATION</span>
              </Link>
            </div>
          </div>

          {/* Regal Bridal Image Column */}
          <div className="lg:col-span-6 relative">
            <div className="relative z-10 rounded-3xl overflow-hidden border-2 border-gold/40 shadow-2xl group">
              <Image
                src="/images/bridal_look.jpg"
                alt="Touch & Glow HD Bridal Makeup Pune"
                width={700}
                height={850}
                className="object-cover w-full h-[500px] sm:h-[600px] group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/90 via-transparent to-transparent" />
              
              <div className="absolute bottom-6 left-6 right-6 p-5 rounded-2xl bg-luxury-black/85 backdrop-blur-md border border-gold/30">
                <p className="text-xs uppercase tracking-widest text-gold font-semibold">Regal Indian Bride</p>
                <p className="text-sm text-ivory font-serif font-bold">HD Base • Traditional Accessories • Veil Draping</p>
              </div>
            </div>

            {/* Background Glow */}
            <div className="absolute -inset-4 rounded-3xl bg-gold/15 blur-3xl z-0" />
          </div>

        </div>

      </div>
    </section>
  );
};
