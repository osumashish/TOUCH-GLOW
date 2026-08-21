'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { MasterclassSection } from '@/components/MasterclassSection';
import { CourseCategories } from '@/components/CourseCategories';
import { WhoCanJoin } from '@/components/WhoCanJoin';
import { WhyLearnSection } from '@/components/WhyLearnSection';
import { ACADEMY_CURRICULUM } from '@/data/salonData';
import { Sparkles, Calendar, Clock, Award, CheckCircle2, ArrowRight, BookOpen } from 'lucide-react';

export default function AcademyPage() {
  return (
    <div className="pt-24 pb-16 bg-luxury-black">
      
      {/* Academy Hero Banner */}
      <section className="relative py-20 bg-gradient-to-b from-luxury-charcoal to-luxury-black border-b border-gold/20 overflow-hidden text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold/10 border border-gold/30 text-gold text-xs font-bold uppercase tracking-widest mb-4">
            <Sparkles size={14} />
            <span>CERTIFIED PROFESSIONAL MAKEUP ACADEMY</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl font-bold text-ivory tracking-tight mb-4">
            MASTER THE <span className="text-transparent bg-clip-text bg-gold-gradient">ART OF MAKEUP</span>
          </h1>

          <p className="text-blush text-xl sm:text-2xl font-serif font-bold italic mb-6">
            1 Month Professional Makeup Course (Basic to Advance)
          </p>

          <p className="text-ivory/80 text-base max-w-2xl mx-auto font-sans leading-relaxed mb-8">
            Turn your passion into a lucrative career. Learn directly from industry experts with hands-on practice on real models, shade knowledge, airbrush techniques, and bridal styling.
          </p>

          <Link
            href="/book?service=Makeup%20Course"
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full text-xs font-extrabold uppercase tracking-[0.2em] text-luxury-black bg-gold-gradient hover:bg-gold-gradient-hover shadow-gold-glow-lg transition-all transform hover:scale-105"
          >
            <Calendar size={16} />
            <span>ENROLL NOW IN NEXT BATCH</span>
          </Link>
        </div>
      </section>

      {/* Main Masterclass Section */}
      <MasterclassSection />

      {/* Detailed Curriculum Section */}
      <section className="py-24 bg-luxury-charcoal relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 mb-3">
              <BookOpen size={16} className="text-gold" />
              <span className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">
                COMPLETE SYLLABUS BREAKDOWN
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-ivory tracking-tight mb-4">
              COURSE <span className="text-transparent bg-clip-text bg-gold-gradient">CURRICULUM</span>
            </h2>

            <p className="text-ivory/70 text-base font-sans font-light">
              Structured Step-by-Step Training from Day 1 to Graduation
            </p>

            <div className="w-20 h-1 bg-gold-gradient rounded-full mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {ACADEMY_CURRICULUM.map((module, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-luxury-black/80 border border-gold/20 hover:border-gold/50 shadow-xl transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4 pb-3 border-b border-gold/20">
                    <h3 className="font-serif text-xl font-bold text-gold">
                      {module.category}
                    </h3>
                    <span className="text-[10px] font-mono font-bold text-blush bg-blush/10 px-2.5 py-1 rounded-full">
                      MODULE 0{idx + 1}
                    </span>
                  </div>

                  <ul className="space-y-3">
                    {module.topics.map((topic, tIdx) => (
                      <li key={tIdx} className="flex items-start gap-2.5 text-xs text-ivory/90 font-medium">
                        <CheckCircle2 size={16} className="text-gold flex-shrink-0 mt-0.5" />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Sticky Enroll Banner CTA */}
          <div className="mt-16 p-8 rounded-3xl bg-gradient-to-r from-luxury-black via-luxury-charcoal-light to-luxury-black border border-gold/40 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
            <div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-ivory">Ready to Become a Certified Makeup Artist?</h3>
              <p className="text-xs text-ivory/70 mt-1 font-sans">Classes run 11 AM to 2 PM daily. Certificate provided upon completion.</p>
            </div>

            <Link
              href="/book?service=Makeup%20Course"
              className="px-8 py-4 rounded-full text-xs font-extrabold uppercase tracking-[0.2em] text-luxury-black bg-gold-gradient hover:bg-gold-gradient-hover shadow-gold-glow flex-shrink-0 transition-transform transform hover:scale-105"
            >
              ENROLL NOW
            </Link>
          </div>

        </div>
      </section>

      <CourseCategories />
      <WhoCanJoin />
      <WhyLearnSection />
    </div>
  );
}
