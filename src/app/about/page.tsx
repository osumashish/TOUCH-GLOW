'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { BrandIntro } from '@/components/BrandIntro';
import { SALON_INFO } from '@/data/salonData';
import { Sparkles, Award, Heart, CheckCircle2, ArrowRight } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="pt-24 pb-16 bg-luxury-black">
      {/* Header Banner */}
      <section className="relative py-20 bg-luxury-charcoal border-b border-gold/20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 mb-3">
            <Sparkles size={16} className="text-gold" />
            <span className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">
              OUR JOURNEY & VISION
            </span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl font-bold text-ivory tracking-tight mb-4">
            WHERE BEAUTY <span className="text-transparent bg-clip-text bg-gold-gradient">MEETS CONFIDENCE</span>
          </h1>

          <p className="text-ivory/70 text-base sm:text-lg max-w-2xl mx-auto font-sans font-light">
            Hadapsar's Trusted Luxury Salon & Professional Makeup Academy
          </p>
        </div>
      </section>

      <BrandIntro />

      {/* Philosophy Section */}
      <section className="py-20 bg-luxury-charcoal relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="p-10 rounded-3xl bg-gradient-to-br from-luxury-black via-luxury-charcoal-light to-luxury-black border border-gold/40 shadow-2xl">
            <span className="text-xs uppercase tracking-widest text-blush font-semibold mb-2 block">
              OUR CORE PHILOSOPHY
            </span>
            <h2 className="font-accent text-4xl sm:text-5xl text-gold font-normal mb-6">
              "Learn. Create. Transform Your Future."
            </h2>
            <p className="text-ivory/80 text-base max-w-3xl mx-auto leading-relaxed font-sans mb-8">
              Whether preparing a bride for her most unforgettable moment or mentoring an aspiring makeup artist to start her career, Touch & Glow Salon is built on precision, luxury cosmetics, and empowering confidence.
            </p>
            
            <div className="flex flex-wrap items-center justify-center gap-6 pt-6 border-t border-gold/20 text-xs font-semibold text-ivory/90 uppercase tracking-widest">
              <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-gold" /> Professional Makeup</span>
              <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-gold" /> Hair Styling</span>
              <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-gold" /> Skin Care</span>
              <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-gold" /> Nail Care</span>
              <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-gold" /> Makeup Education</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
