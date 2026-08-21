'use client';

import React from 'react';
import { AppointmentForm } from '@/components/AppointmentForm';
import { ContactSection } from '@/components/ContactSection';

export default function BookPage() {
  return (
    <div className="pt-24 pb-16 bg-luxury-black">
      <AppointmentForm />
      <ContactSection />
    </div>
  );
}
