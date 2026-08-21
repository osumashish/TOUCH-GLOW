'use client';

import React from 'react';
import { MASTERCLASS_INFO } from '@/data/salonData';
import { Sparkles, Award, UserCheck, PackageCheck, HeartHandshake } from 'lucide-react';

export const WhyLearnSection: React.FC = () => {
  const iconMap: Record<string, React.ReactNode> = {
    Sparkles: <Sparkles size={28} className="text-gold" />,
    UserCheck: <UserCheck size={28} className="text-gold" />,
    PackageCheck: <PackageCheck size={28} className="text-gold" />,
    Award: <HeartHandshake size={28} className="text-gold" />,
  };

  return (
    <section className="py-20 bg-luxury-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 mb-3">
            <Sparkles size={16} className="text-gold" />
            <span className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">
              ACADEMY HIGHLIGHTS
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-ivory tracking-tight mb-4">
            WHY LEARN WITH <span className="text-transparent bg-clip-text bg-gold-gradient">TOUCH & GLOW?</span>
          </h2>

          <p className="text-ivory/70 text-base font-sans font-light">
            Building Industry Leaders Through Excellence & Personalized Care
          </p>

          <div className="w-20 h-1 bg-gold-gradient rounded-full mx-auto mt-4" />
        </div>

        {/* 4 Feature Blocks */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {MASTERCLASS_INFO.whyLearnFeatures.map((feat, idx) => (
            <div
              key={idx}
              className="p-8 rounded-2xl bg-luxury-charcoal/80 border border-gold/20 hover:border-gold/60 shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1.5"
            >
              <div>
                <div className="w-14 h-14 rounded-2xl bg-luxury-black border border-gold/30 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {iconMap[feat.icon] || <Sparkles size={28} className="text-gold" />}
                </div>

                <h3 className="font-serif text-xl font-bold text-ivory mb-3 group-hover:text-gold transition-colors">
                  {feat.title}
                </h3>

                <p className="text-ivory/70 text-sm font-sans leading-relaxed">
                  {feat.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/5 text-[10px] uppercase tracking-widest text-blush font-semibold">
                MODULE 0{idx + 1}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
