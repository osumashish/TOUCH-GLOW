'use client';

import React from 'react';
import { ContactSection } from '@/components/ContactSection';
import { AppointmentForm } from '@/components/AppointmentForm';

export default function ContactPage() {
  return (
    <div className="pt-24 pb-16 bg-luxury-black">
      <ContactSection />
      <AppointmentForm />
    </div>
  );
}
