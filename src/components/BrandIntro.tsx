'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Sparkles, Heart, CheckCircle2, ArrowRight } from 'lucide-react';
import { SALON_INFO } from '@/data/salonData';

export const BrandIntro: React.FC = () => {
  return (
    <section className="py-20 bg-luxury-black relative overflow-hidden">
      {/* Decorative Gold Accent Lines */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Image Column */}
          <div className="lg:col-span-6 relative">
            <div className="relative z-10 rounded-2xl overflow-hidden border border-gold/30 shadow-2xl group">
              <Image
                src="/images/salon_interior.jpg"
                alt="Touch & Glow Salon Interior Pune"
                width={700}
                height={550}
                className="object-cover w-full h-[450px] sm:h-[500px] transform group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/80 via-transparent to-transparent" />
              
              {/* Floating Badge */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-luxury-black/90 backdrop-blur-md border border-gold/40 flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-widest text-gold font-semibold">Hadapsar, Pune</p>
                  <p className="text-sm text-ivory font-serif font-bold">Premium Makeup & Academy Studio</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-gold-gradient flex items-center justify-center text-luxury-black font-bold">
                  TG
                </div>
              </div>
            </div>

            {/* Back Glow Effect */}
            <div className="absolute -inset-4 rounded-3xl bg-gold/10 blur-2xl z-0" />
          </div>

          {/* Text Column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 mb-3">
              <Sparkles size={16} className="text-blush" />
              <span className="text-xs uppercase tracking-[0.25em] text-blush font-semibold">
                ABOUT OUR BRAND
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-ivory mb-4 tracking-tight leading-tight">
              WELCOME TO <span className="text-transparent bg-clip-text bg-gold-gradient">TOUCH & GLOW</span>
            </h2>

            {/* Gold Decorative Line */}
            <div className="w-24 h-1 bg-gold-gradient rounded-full mb-6" />

            <p className="text-ivory/80 text-base leading-relaxed font-sans mb-6">
              Touch & Glow Salon is a destination for beauty, confidence and transformation. From professional makeup and hairstyling to skincare and personal grooming, we bring together expertise, creativity and premium beauty experiences.
            </p>

            {/* Highlighted Mission Banner */}
            <div className="p-6 rounded-2xl bg-gradient-to-r from-luxury-charcoal via-luxury-charcoal-light to-luxury-charcoal border-l-4 border-gold shadow-lg mb-8">
              <p className="text-xs uppercase tracking-widest text-blush font-semibold mb-1 flex items-center gap-2">
                <Heart size={14} className="text-blush" />
                OUR CORE GOAL
              </p>
              <h3 className="font-serif text-xl sm:text-2xl text-ivory font-bold italic">
                "{SALON_INFO.mission}"
              </h3>
            </div>

            {/* Feature Bullets */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <div className="flex items-center gap-3">
                <CheckCircle2 size={18} className="text-gold flex-shrink-0" />
                <span className="text-sm text-ivory/90 font-medium">Certified Makeup Masters</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 size={18} className="text-gold flex-shrink-0" />
                <span className="text-sm text-ivory/90 font-medium">International Cosmetics</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 size={18} className="text-gold flex-shrink-0" />
                <span className="text-sm text-ivory/90 font-medium">100% Practical Academy</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 size={18} className="text-gold flex-shrink-0" />
                <span className="text-sm text-ivory/90 font-medium">Bespoke Bridal Styling</span>
              </div>
            </div>

            {/* CTA */}
            <div>
              <Link
                href="/about"
                className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-gold hover:text-gold-light transition-colors group"
              >
                <span>DISCOVER OUR STORY & PHILOSOPHY</span>
                <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
