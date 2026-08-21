'use client';

import React from 'react';
import Link from 'next/link';
import { TgLogo } from './TgLogo';
import { SALON_INFO } from '@/data/salonData';
import { Phone, MapPin, Calendar, Heart, Instagram, Facebook, Youtube } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-luxury-black text-ivory/80 pt-16 pb-12 border-t border-gold/20 relative overflow-hidden">
      
      {/* Top Decorative Line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/5">
          
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block mb-4">
              <TgLogo size="md" />
            </Link>

            <p className="text-xs text-ivory/70 font-sans leading-relaxed mb-6 max-w-sm">
              Touch & Glow Salon is Hadapsar's premier destination for professional makeup, HD bridal transformations, hairstyling, skincare, and certified 1-month makeup education.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              <a
                href={SALON_INFO.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-luxury-charcoal border border-gold/30 hover:border-gold text-gold flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={16} />
              </a>
              <a
                href={SALON_INFO.socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-luxury-charcoal border border-gold/30 hover:border-gold text-gold flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={16} />
              </a>
              <a
                href={SALON_INFO.socialLinks.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-luxury-charcoal border border-gold/30 hover:border-gold text-gold flex items-center justify-center transition-colors"
                aria-label="YouTube"
              >
                <Youtube size={16} />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-3">
            <h4 className="font-serif text-lg font-bold text-ivory mb-4 tracking-wider uppercase border-b border-gold/20 pb-2 inline-block">
              QUICK NAVIGATION
            </h4>
            <ul className="space-y-2.5 text-xs tracking-wider uppercase font-medium">
              <li><Link href="/" className="hover:text-gold transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-gold transition-colors">About Us</Link></li>
              <li><Link href="/services" className="hover:text-gold transition-colors">Salon Services</Link></li>
              <li><Link href="/academy" className="hover:text-gold transition-colors">Makeup Academy</Link></li>
              <li><Link href="/gallery" className="hover:text-gold transition-colors">Gallery</Link></li>
              <li><Link href="/testimonials" className="hover:text-gold transition-colors">Testimonials</Link></li>
              <li><Link href="/contact" className="hover:text-gold transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Salon Services */}
          <div className="lg:col-span-2">
            <h4 className="font-serif text-lg font-bold text-ivory mb-4 tracking-wider uppercase border-b border-gold/20 pb-2 inline-block">
              SERVICES
            </h4>
            <ul className="space-y-2.5 text-xs text-ivory/70 font-sans">
              <li>Bridal HD Makeup</li>
              <li>Airbrush Makeup</li>
              <li>Party & Event Makeup</li>
              <li>Bridal Hairstyling</li>
              <li>1 Month Masterclass</li>
              <li>Pre-Makeup Skincare</li>
              <li>Nail Care & Extensions</li>
            </ul>
          </div>

          {/* Contact & CTA Column */}
          <div className="lg:col-span-3">
            <h4 className="font-serif text-lg font-bold text-ivory mb-4 tracking-wider uppercase border-b border-gold/20 pb-2 inline-block">
              GET IN TOUCH
            </h4>
            
            <div className="space-y-3 text-xs text-ivory/80 mb-6 font-sans">
              <p className="flex items-start gap-2">
                <MapPin size={16} className="text-gold flex-shrink-0 mt-0.5" />
                <span>{SALON_INFO.address}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone size={16} className="text-gold flex-shrink-0" />
                <a href={`tel:${SALON_INFO.phone}`} className="hover:text-gold font-bold text-ivory">
                  {SALON_INFO.phone}
                </a>
              </p>
            </div>

            <Link
              href="/book"
              className="w-full py-3 px-4 rounded-full text-xs font-bold uppercase tracking-widest text-luxury-black bg-gold-gradient hover:bg-gold-gradient-hover transition-all flex items-center justify-center gap-2 shadow-gold-glow"
            >
              <Calendar size={14} />
              <span>BOOK YOUR APPOINTMENT</span>
            </Link>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ivory/50">
          <p>© 2026 Touch & Glow Salon. All Rights Reserved.</p>
          <p className="flex items-center gap-1">
            <span>Made with</span>
            <Heart size={12} className="text-blush fill-blush" />
            <span>in Pune, India</span>
          </p>
        </div>

      </div>
    </footer>
  );
};
