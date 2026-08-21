'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { TgLogo } from './TgLogo';
import { Menu, X, Phone, Calendar, Sparkles } from 'lucide-react';
import { SALON_INFO } from '@/data/salonData';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Academy', href: '/academy' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Testimonials', href: '/testimonials' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-luxury-black/90 backdrop-blur-md border-b border-gold/30 py-3 shadow-2xl'
          : 'bg-gradient-to-b from-luxury-black/90 via-luxury-black/50 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="group flex items-center">
          <TgLogo size="sm" />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`text-xs uppercase tracking-[0.2em] font-medium transition-all relative py-1 ${
                  isActive
                    ? 'text-gold font-semibold'
                    : 'text-ivory/80 hover:text-gold'
                }`}
              >
                {link.name}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-gold-gradient rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Action CTAs */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href={`tel:${SALON_INFO.phone}`}
            className="flex items-center gap-2 text-xs tracking-wider text-ivory/80 hover:text-gold transition-colors py-2 px-3 border border-gold/20 rounded-full hover:border-gold/50"
          >
            <Phone size={14} className="text-gold" />
            <span>{SALON_INFO.phone}</span>
          </a>

          <Link
            href="/book"
            className="relative group inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-[0.15em] text-luxury-black bg-gold-gradient hover:bg-gold-gradient-hover transition-all duration-300 shadow-gold-glow hover:shadow-gold-glow-lg transform hover:-translate-y-0.5"
          >
            <Calendar size={14} />
            <span>BOOK NOW</span>
          </Link>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-gold focus:outline-none"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-[70px] z-40 bg-luxury-black/95 backdrop-blur-xl border-t border-gold/20 flex flex-col justify-between p-6 animate-fadeIn">
          <div className="flex flex-col gap-5 py-4">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-lg font-serif tracking-widest uppercase transition-colors flex items-center justify-between border-b border-white/5 pb-3 ${
                    isActive ? 'text-gold font-bold' : 'text-ivory/90 hover:text-gold'
                  }`}
                >
                  <span>{link.name}</span>
                  {isActive && <Sparkles size={16} className="text-gold" />}
                </Link>
              );
            })}
          </div>

          <div className="flex flex-col gap-3 pt-4 border-t border-gold/20">
            <Link
              href="/book"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-3.5 rounded-full text-sm font-bold uppercase tracking-widest text-luxury-black bg-gold-gradient shadow-gold-glow"
            >
              BOOK APPOINTMENT
            </Link>

            <a
              href={`tel:${SALON_INFO.phone}`}
              className="w-full text-center py-3 rounded-full text-xs tracking-widest uppercase text-gold border border-gold/40 flex items-center justify-center gap-2"
            >
              <Phone size={14} />
              <span>CALL {SALON_INFO.phone}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
