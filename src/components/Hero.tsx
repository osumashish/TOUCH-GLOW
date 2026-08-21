'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Calendar, GraduationCap, Sparkles, Award, Clock } from 'lucide-react';
import { SALON_INFO, MASTERCLASS_INFO } from '@/data/salonData';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center pt-24 pb-16 overflow-hidden bg-luxury-black">
      {/* Background Image with Dark Vignette Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero.jpg"
          alt="Touch & Glow Salon Professional Makeup Artist"
          fill
          priority
          className="object-cover object-center opacity-40 scale-105 transition-transform duration-10000 animate-pulse-slow"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/70 to-luxury-black/40" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gold/10 via-transparent to-luxury-black/90" />
      </div>

      {/* Floating Gold Sparkle Accents */}
      <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-10 w-2 h-2 rounded-full bg-gold animate-float opacity-70 blur-[1px]" />
        <div className="absolute top-1/3 right-16 w-3 h-3 rounded-full bg-gold-light animate-float opacity-50 blur-[1px] delay-1000" />
        <div className="absolute bottom-1/4 left-1/4 w-2 h-2 rounded-full bg-blush animate-float opacity-60 delay-2000" />
        <div className="absolute top-2/3 right-1/3 w-2.5 h-2.5 rounded-full bg-gold animate-float opacity-80 delay-1500" />
      </div>

      {/* Ribbon Badge (Top Corner Accent) */}
      <div className="absolute top-28 right-4 sm:right-10 z-20 transform rotate-2">
        <div className="bg-blush-gradient text-luxury-black text-[10px] sm:text-xs font-bold tracking-widest uppercase py-1.5 px-4 rounded-full shadow-blush-glow border border-white/20 flex items-center gap-1.5 animate-pulse">
          <Sparkles size={13} className="text-luxury-black" />
          <span>{MASTERCLASS_INFO.badge}</span>
        </div>
      </div>

      <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 text-center flex flex-col items-center">
        {/* Subtitle / Script Tagline */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/40 bg-gold/10 backdrop-blur-md mb-6">
          <Sparkles size={14} className="text-gold" />
          <span className="font-accent text-xl sm:text-2xl text-gold-light tracking-wide">
            {SALON_INFO.slogan}
          </span>
          <Sparkles size={14} className="text-gold" />
        </div>

        {/* Main Headline */}
        <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-ivory mb-6 leading-[1.15]">
          Become a <span className="text-transparent bg-clip-text bg-gold-gradient italic">Confident</span> Makeup Artist.
        </h1>

        {/* Supporting Text */}
        <p className="max-w-2xl text-base sm:text-lg text-ivory/80 font-sans font-light tracking-wide mb-10 leading-relaxed">
          {SALON_INFO.heroSubheadline}
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          <Link
            href="/book"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-xs font-bold uppercase tracking-[0.2em] text-luxury-black bg-gold-gradient hover:bg-gold-gradient-hover transition-all duration-300 shadow-gold-glow-lg transform hover:-translate-y-1"
          >
            <Calendar size={16} />
            <span>BOOK AN APPOINTMENT</span>
          </Link>

          <Link
            href="/academy"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-xs font-bold uppercase tracking-[0.2em] text-ivory border border-gold/50 hover:border-gold bg-luxury-charcoal/80 hover:bg-gold/10 backdrop-blur-md transition-all duration-300"
          >
            <GraduationCap size={16} className="text-gold" />
            <span>EXPLORE MAKEUP COURSES</span>
          </Link>
        </div>

        {/* Quick Highlights Bar */}
        <div className="mt-14 pt-8 border-t border-gold/20 w-full grid grid-cols-2 md:grid-cols-4 gap-4 text-left">
          <div className="flex items-center gap-3 p-3 rounded-lg bg-luxury-charcoal/40 border border-white/5">
            <div className="p-2.5 rounded-full bg-gold/10 text-gold">
              <Clock size={18} />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-wider text-blush font-semibold">1 Month Class</p>
              <p className="text-xs text-ivory/90 font-medium">11 AM – 2 PM Daily</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-lg bg-luxury-charcoal/40 border border-white/5">
            <div className="p-2.5 rounded-full bg-gold/10 text-gold">
              <Award size={18} />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-wider text-blush font-semibold">Certification</p>
              <p className="text-xs text-ivory/90 font-medium">Govt. Recognized</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-lg bg-luxury-charcoal/40 border border-white/5">
            <div className="p-2.5 rounded-full bg-gold/10 text-gold">
              <Sparkles size={18} />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-wider text-blush font-semibold">HD & Airbrush</p>
              <p className="text-xs text-ivory/90 font-medium">Pro Tools Provided</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-lg bg-luxury-charcoal/40 border border-white/5">
            <div className="p-2.5 rounded-full bg-gold/10 text-gold">
              <GraduationCap size={18} />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-wider text-blush font-semibold">Bridal & Hair</p>
              <p className="text-xs text-ivory/90 font-medium">Basic to Advance</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
