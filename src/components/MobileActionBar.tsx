'use client';

import React from 'react';
import Link from 'next/link';
import { SALON_INFO } from '@/data/salonData';
import { Phone, MessageCircle, Calendar } from 'lucide-react';

export const MobileActionBar: React.FC = () => {
  const whatsappUrl = `https://wa.me/${SALON_INFO.whatsappNumber}?text=${encodeURIComponent(
    SALON_INFO.whatsappDefaultMessage
  )}`;

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-luxury-black/95 backdrop-blur-lg border-t border-gold/30 p-2 grid grid-cols-3 gap-2 shadow-2xl">
      <a
        href={`tel:${SALON_INFO.phone}`}
        className="py-2.5 px-2 rounded-xl bg-luxury-charcoal border border-gold/30 text-gold text-[11px] font-bold uppercase tracking-wider flex flex-col items-center justify-center gap-1 active:scale-95 transition-transform"
      >
        <Phone size={16} />
        <span>CALL</span>
      </a>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="py-2.5 px-2 rounded-xl bg-emerald-600 text-white text-[11px] font-bold uppercase tracking-wider flex flex-col items-center justify-center gap-1 active:scale-95 transition-transform"
      >
        <MessageCircle size={16} />
        <span>WHATSAPP</span>
      </a>

      <Link
        href="/book"
        className="py-2.5 px-2 rounded-xl bg-gold-gradient text-luxury-black text-[11px] font-extrabold uppercase tracking-wider flex flex-col items-center justify-center gap-1 shadow-gold-glow active:scale-95 transition-transform"
      >
        <Calendar size={16} />
        <span>BOOK NOW</span>
      </Link>
    </div>
  );
};
