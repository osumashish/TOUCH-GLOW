'use client';

import React from 'react';
import { Hero } from '@/components/Hero';
import { BrandIntro } from '@/components/BrandIntro';
import { ServicesSection } from '@/components/ServicesSection';
import { MasterclassSection } from '@/components/MasterclassSection';
import { CourseCategories } from '@/components/CourseCategories';
import { WhoCanJoin } from '@/components/WhoCanJoin';
import { WhyLearnSection } from '@/components/WhyLearnSection';
import { BridalSection } from '@/components/BridalSection';
import { GallerySection } from '@/components/GallerySection';
import { TestimonialsSection } from '@/components/TestimonialsSection';
import { AppointmentForm } from '@/components/AppointmentForm';
import { ContactSection } from '@/components/ContactSection';

export default function Home() {
  return (
    <div className="overflow-hidden">
      <Hero />
      <BrandIntro />
      <MasterclassSection />
      <CourseCategories />
      <WhoCanJoin />
      <WhyLearnSection />
      <ServicesSection />
      <BridalSection />
      <GallerySection />
      <TestimonialsSection />
      <AppointmentForm />
      <ContactSection />
    </div>
  );
}
