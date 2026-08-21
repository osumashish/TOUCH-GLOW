'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { MASTERCLASS_INFO } from '@/data/salonData';
import { CheckCircle, Clock, Calendar, Award, Sparkles, ArrowRight, BookOpen } from 'lucide-react';

export const MasterclassSection: React.FC = () => {
  return (
    <section className="py-24 bg-luxury-black relative overflow-hidden">
      {/* Decorative Side Accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blush/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Banner Card Container */}
        <div className="rounded-3xl bg-gradient-to-b from-luxury-charcoal via-luxury-charcoal-light to-luxury-black border border-gold/40 p-6 sm:p-10 lg:p-12 shadow-2xl relative overflow-hidden">
          
          {/* Top Banner Ribbon */}
          <div className="flex flex-col items-center text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-blush/20 border border-blush/40 text-blush text-xs font-bold uppercase tracking-widest mb-4">
              <Sparkles size={14} />
              <span>ACADEMY FLAGSHIP PROGRAM</span>
            </div>

            <h2 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-extrabold text-transparent bg-clip-text bg-gold-gradient tracking-tight mb-2">
              1 MONTH MAKEUP MASTERCLASS
            </h2>

            {/* Poster Ribbon Style Banner */}
            <div className="relative inline-block my-3">
              <div className="bg-blush-gradient text-luxury-black px-8 py-2.5 rounded-full shadow-blush-glow border border-white/30">
                <span className="font-serif text-xl sm:text-2xl font-bold italic tracking-wide">
                  {MASTERCLASS_INFO.subtitle}
                </span>
              </div>
            </div>

            <p className="text-ivory/80 text-sm sm:text-base max-w-2xl mt-3 font-sans">
              Master the craft of high-definition bridal, party, airbrush makeup, and professional hairstyle designing under expert guidance in Pune.
            </p>
          </div>

          {/* Key Details Cards Bar */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
            <div className="p-5 rounded-2xl bg-luxury-black/90 border border-gold/30 flex items-center gap-4 shadow-lg">
              <div className="p-3.5 rounded-xl bg-gold-gradient text-luxury-black font-bold">
                <Calendar size={24} />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-widest text-blush font-semibold">DURATION</p>
                <p className="text-lg font-serif font-bold text-ivory">{MASTERCLASS_INFO.duration}</p>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-luxury-black/90 border border-gold/30 flex items-center gap-4 shadow-lg">
              <div className="p-3.5 rounded-xl bg-gold-gradient text-luxury-black font-bold">
                <Clock size={24} />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-widest text-blush font-semibold">DAILY TIMING</p>
                <p className="text-lg font-serif font-bold text-ivory">{MASTERCLASS_INFO.timing}</p>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-luxury-black/90 border border-gold/30 flex items-center gap-4 shadow-lg">
              <div className="p-3.5 rounded-xl bg-gold-gradient text-luxury-black font-bold">
                <Award size={24} />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-widest text-blush font-semibold">CERTIFICATE</p>
                <p className="text-lg font-serif font-bold text-ivory">{MASTERCLASS_INFO.certificate}</p>
              </div>
            </div>
          </div>

          {/* Main Content Split: Curriculum Checklist & Visual Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* Checklist Column */}
            <div className="lg:col-span-7 bg-luxury-black/60 p-6 sm:p-8 rounded-2xl border border-white/5">
              <h3 className="font-serif text-2xl font-bold text-ivory mb-6 flex items-center gap-3 border-b border-gold/20 pb-4">
                <BookOpen className="text-gold" size={24} />
                <span>WHAT YOU WILL LEARN</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {MASTERCLASS_INFO.whatYouWillLearn.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5">
                    <CheckCircle size={18} className="text-gold flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-ivory/90 font-medium leading-snug">{item}</span>
                  </div>
                ))}
              </div>

              {/* Hairstyle Special Mini-Grid */}
              <div className="pt-6 border-t border-gold/20">
                <p className="text-xs uppercase tracking-widest text-blush font-bold mb-3 flex items-center gap-2">
                  <Sparkles size={14} />
                  HAIRSTYLE TRAINING INCLUDED
                </p>
                <div className="flex flex-wrap gap-2">
                  {MASTERCLASS_INFO.hairstyleTraining.map((style, idx) => (
                    <span
                      key={idx}
                      className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-gold/10 text-gold-light border border-gold/30"
                    >
                      {style}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Practical Image & ENROLL CTA Column */}
            <div className="lg:col-span-5 flex flex-col justify-between h-full">
              <div className="relative h-72 sm:h-80 rounded-2xl overflow-hidden border border-gold/30 shadow-xl mb-6 group">
                <Image
                  src="/images/academy_training.jpg"
                  alt="Touch & Glow Makeup Academy Practical Class Pune"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-transparent to-transparent" />
                
                <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-luxury-black/90 backdrop-blur-sm border border-gold/20 text-center">
                  <p className="text-xs text-blush font-semibold uppercase tracking-wider">100% Practical Training</p>
                  <p className="text-xs text-ivory/80">Personal model practice under expert supervision</p>
                </div>
              </div>

              {/* Enroll Now Circle Card */}
              <div className="p-8 rounded-2xl bg-gradient-to-br from-gold/20 via-luxury-black to-blush/20 border border-gold/50 text-center flex flex-col items-center shadow-gold-glow">
                <h4 className="font-serif text-2xl font-bold text-ivory mb-2">Ready to Become a Certified Artist?</h4>
                <p className="text-xs text-ivory/70 mb-6 max-w-xs">
                  Batch sizes are limited to ensure individual attention for every student.
                </p>

                <Link
                  href="/book?service=Makeup%20Course"
                  className="w-full py-4 rounded-full text-xs font-extrabold uppercase tracking-[0.2em] text-luxury-black bg-gold-gradient hover:bg-gold-gradient-hover transition-all duration-300 shadow-gold-glow-lg flex items-center justify-center gap-2 transform hover:scale-105"
                >
                  <span>ENROLL NOW</span>
                  <ArrowRight size={16} />
                </Link>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
