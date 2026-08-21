'use client';

import React from 'react';
import Link from 'next/link';
import { MASTERCLASS_INFO } from '@/data/salonData';
import { CheckCircle2, Sparkles, ArrowRight } from 'lucide-react';

export const WhoCanJoin: React.FC = () => {
  return (
    <section className="py-20 bg-luxury-charcoal relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gold/10 via-transparent to-transparent" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="rounded-3xl bg-gradient-to-br from-luxury-black via-luxury-charcoal-light to-luxury-black border border-gold/40 p-8 sm:p-12 shadow-2xl text-center">
          
          <div className="inline-flex items-center gap-2 mb-3">
            <Sparkles size={16} className="text-gold" />
            <span className="text-xs uppercase tracking-[0.25em] text-blush font-semibold">
              ELIGIBILITY & ADMISSION
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-ivory tracking-tight mb-6">
            WHO CAN <span className="text-transparent bg-clip-text bg-gold-gradient">JOIN?</span>
          </h2>

          <div className="w-16 h-1 bg-gold-gradient rounded-full mx-auto mb-10" />

          {/* Checklist Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto mb-10 text-left">
            {MASTERCLASS_INFO.whoCanJoin.map((item, idx) => (
              <div
                key={idx}
                className="flex items-center gap-4 p-4 rounded-xl bg-luxury-black/70 border border-gold/20 shadow-md"
              >
                <div className="w-8 h-8 rounded-full bg-gold-gradient text-luxury-black flex items-center justify-center flex-shrink-0 font-bold">
                  ✓
                </div>
                <span className="text-sm sm:text-base text-ivory font-medium">
                  {item}
                </span>
              </div>
            ))}
          </div>

          {/* Quote & CTA */}
          <div className="pt-6 border-t border-gold/20 max-w-xl mx-auto">
            <p className="font-accent text-2xl text-gold mb-6 italic">
              "Learn. Create. Transform Your Future."
            </p>

            <Link
              href="/book?service=Makeup%20Course"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full text-xs font-bold uppercase tracking-[0.2em] text-luxury-black bg-gold-gradient hover:bg-gold-gradient-hover transition-all duration-300 shadow-gold-glow-lg transform hover:scale-105"
            >
              <span>START YOUR BEAUTY JOURNEY</span>
              <ArrowRight size={16} />
            </Link>
          </div>

        </div>

      </div>
    </section>
  );
};
