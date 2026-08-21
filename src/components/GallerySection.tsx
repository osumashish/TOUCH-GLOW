'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { GALLERY_ITEMS, GalleryItem } from '@/data/salonData';
import { Sparkles, Maximize2, X, ChevronLeft, ChevronRight } from 'lucide-react';

export const GallerySection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);

  const categories = [
    { id: 'all', name: 'All' },
    { id: 'bridal', name: 'Bridal' },
    { id: 'party', name: 'Party' },
    { id: 'makeup', name: 'Makeup' },
    { id: 'hairstyle', name: 'Hairstyle' },
    { id: 'academy', name: 'Academy' },
    { id: 'salon', name: 'Salon' },
  ];

  const filteredItems = activeCategory === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === activeCategory);

  const openLightbox = (index: number) => {
    setSelectedImageIndex(index);
  };

  const closeLightbox = () => {
    setSelectedImageIndex(null);
  };

  const nextImage = () => {
    if (selectedImageIndex !== null) {
      setSelectedImageIndex((selectedImageIndex + 1) % filteredItems.length);
    }
  };

  const prevImage = () => {
    if (selectedImageIndex !== null) {
      setSelectedImageIndex((selectedImageIndex - 1 + filteredItems.length) % filteredItems.length);
    }
  };

  return (
    <section className="py-24 bg-luxury-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 mb-3">
            <Sparkles size={16} className="text-gold" />
            <span className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">
              OUR PORTFOLIO & WORK
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-ivory tracking-tight mb-4">
            GALLERY OF <span className="text-transparent bg-clip-text bg-gold-gradient">TRANSFORMATIONS</span>
          </h2>

          <p className="text-ivory/70 text-base font-sans font-light">
            Real Clients, Real Brides, Student Masterclasses & Salon Experiences
          </p>

          <div className="w-20 h-1 bg-gold-gradient rounded-full mx-auto mt-4" />
        </div>

        {/* Filter Categories Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                activeCategory === cat.id
                  ? 'bg-gold-gradient text-luxury-black shadow-gold-glow scale-105'
                  : 'bg-luxury-charcoal text-ivory/70 hover:text-gold border border-gold/20'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Masonry / Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item: GalleryItem, idx: number) => (
            <div
              key={item.id}
              onClick={() => openLightbox(idx)}
              className="group relative h-80 rounded-2xl overflow-hidden border border-gold/20 hover:border-gold shadow-xl cursor-pointer transition-all duration-500 transform hover:-translate-y-1.5"
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/90 via-luxury-black/30 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

              {/* Hover Fullscreen Icon */}
              <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-luxury-black/70 border border-gold/40 flex items-center justify-center text-gold opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 size={16} />
              </div>

              {/* Caption */}
              <div className="absolute bottom-4 left-4 right-4">
                <span className="text-[10px] font-bold uppercase tracking-widest text-blush block mb-1">
                  {item.category}
                </span>
                <h3 className="font-serif text-lg font-bold text-ivory leading-tight group-hover:text-gold transition-colors">
                  {item.title}
                </h3>
                {item.subtitle && (
                  <p className="text-xs text-ivory/70 mt-1 font-sans">
                    {item.subtitle}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {selectedImageIndex !== null && (
        <div className="fixed inset-0 z-50 bg-luxury-black/95 backdrop-blur-xl flex items-center justify-center p-4">
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 p-3 rounded-full bg-luxury-charcoal border border-gold/40 text-ivory hover:text-gold transition-colors"
          >
            <X size={24} />
          </button>

          <button
            onClick={prevImage}
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-luxury-charcoal/80 border border-gold/30 text-gold hover:scale-110 transition-transform"
          >
            <ChevronLeft size={28} />
          </button>

          <button
            onClick={nextImage}
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-luxury-charcoal/80 border border-gold/30 text-gold hover:scale-110 transition-transform"
          >
            <ChevronRight size={28} />
          </button>

          <div className="max-w-4xl w-full max-h-[85vh] flex flex-col items-center">
            <div className="relative w-full h-[65vh] rounded-2xl overflow-hidden border border-gold/50 shadow-2xl">
              <Image
                src={filteredItems[selectedImageIndex].image}
                alt={filteredItems[selectedImageIndex].title}
                fill
                className="object-contain"
              />
            </div>
            <div className="mt-4 text-center">
              <h3 className="font-serif text-2xl font-bold text-gold">
                {filteredItems[selectedImageIndex].title}
              </h3>
              <p className="text-sm text-ivory/80">
                {filteredItems[selectedImageIndex].subtitle}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
