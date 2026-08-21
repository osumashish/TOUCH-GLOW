'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { MASTERCLASS_INFO } from '@/data/salonData';
import { Sparkles, ArrowRight } from 'lucide-react';

export const CourseCategories: React.FC = () => {
  return (
    <section className="py-20 bg-luxury-black relative overflow-hidden border-t border-gold/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 mb-3">
            <Sparkles size={16} className="text-blush" />
            <span className="text-xs uppercase tracking-[0.25em] text-blush font-semibold">
              SPECIALIZED TRAINING MODULES
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-ivory tracking-tight mb-4">
            COURSE <span className="text-transparent bg-clip-text bg-gold-gradient">VISUAL CATEGORIES</span>
          </h2>

          <p className="text-ivory/70 text-base font-sans font-light">
            Master Every Key Style & Technique Required in the Beauty Industry
          </p>

          <div className="w-20 h-1 bg-gold-gradient rounded-full mx-auto mt-4" />
        </div>

        {/* 4 Poster Inspired Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {MASTERCLASS_INFO.courseVisualCategories.map((cat, idx) => (
            <div
              key={idx}
              className="group rounded-2xl bg-luxury-charcoal border border-gold/30 hover:border-gold shadow-xl hover:shadow-gold-glow transition-all duration-500 overflow-hidden flex flex-col justify-between transform hover:-translate-y-2"
            >
              <div>
                {/* Image Container with Gold Border */}
                <div className="relative h-80 w-full overflow-hidden p-2">
                  <div className="relative h-full w-full rounded-xl overflow-hidden border border-gold/40">
                    <Image
                      src={cat.image}
                      alt={cat.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/30 to-transparent" />
                    
                    {/* Pink Accent Ribbon Badge */}
                    <div className="absolute bottom-3 left-3 right-3 bg-blush-gradient text-luxury-black px-4 py-1.5 rounded-lg shadow-md text-center">
                      <span className="font-serif font-bold text-base tracking-wider uppercase">
                        {cat.title}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-5 text-center">
                  <span className="text-[10px] uppercase tracking-widest text-gold font-semibold block mb-1">
                    {cat.tag}
                  </span>
                  <p className="text-ivory/70 text-xs font-sans leading-relaxed">
                    {cat.description}
                  </p>
                </div>
              </div>

              {/* View Training Link */}
              <div className="p-4 pt-0 border-t border-white/5 text-center">
                <Link
                  href="/academy"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-ivory group-hover:text-gold transition-colors"
                >
                  <span>VIEW TRAINING</span>
                  <ArrowRight size={14} className="transform group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
