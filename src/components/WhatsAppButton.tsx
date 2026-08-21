'use client';

import React from 'react';
import { SALON_INFO } from '@/data/salonData';
import { MessageCircle } from 'lucide-react';

export const WhatsAppButton: React.FC = () => {
  const whatsappUrl = `https://wa.me/${SALON_INFO.whatsappNumber}?text=${encodeURIComponent(
    SALON_INFO.whatsappDefaultMessage
  )}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-20 right-4 sm:bottom-8 sm:right-8 z-40 w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white flex items-center justify-center shadow-2xl hover:scale-110 transition-all duration-300 group border-2 border-white/20 animate-pulse-slow"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={28} className="group-hover:rotate-12 transition-transform" />
      <span className="absolute -top-10 right-0 hidden sm:group-hover:flex px-3 py-1 bg-luxury-black text-ivory text-xs font-semibold rounded-lg border border-gold/30 whitespace-nowrap shadow-lg">
        Chat with Us
      </span>
    </a>
  );
};
