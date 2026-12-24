'use client';

import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Clock } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const PENDING_APPOINTMENT_STORAGE_KEY = 'pending_appointment_whatsapp';
const WHATSAPP_NUMBER = '919910195029';
const REDIRECT_DELAY_MS = 3000;
const MAX_PAYLOAD_AGE_MS = 5 * 60 * 1000;

interface PendingAppointment {
  name: string;
  phone: string;
  category: string;
  treatment: string;
  date: string;
  time: string;
  message?: string;
  createdAt: number;
}

const isValidPendingAppointment = (value: unknown): value is PendingAppointment => {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const record = value as Record<string, unknown>;
  return (
    typeof record.name === 'string' &&
    record.name.length > 0 &&
    typeof record.phone === 'string' &&
    record.phone.length > 0 &&
    typeof record.category === 'string' &&
    record.category.length > 0 &&
    typeof record.treatment === 'string' &&
    record.treatment.length > 0 &&
    typeof record.date === 'string' &&
    record.date.length > 0 &&
    typeof record.time === 'string' &&
    record.time.length > 0 &&
    (record.message === undefined || typeof record.message === 'string') &&
    typeof record.createdAt === 'number' &&
    Date.now() - record.createdAt >= 0 &&
    Date.now() - record.createdAt < MAX_PAYLOAD_AGE_MS
  );
};

const ThankYouPage = () => {
  useEffect(() => {
    let raw: string | null = null;
    try {
      raw = window.sessionStorage.getItem(PENDING_APPOINTMENT_STORAGE_KEY);
    } catch {
      return;
    }
    if (!raw) return;

    let parsed: unknown;
    try {
      parsed = JSON.parse(raw);
    } catch {
      try {
        window.sessionStorage.removeItem(PENDING_APPOINTMENT_STORAGE_KEY);
      } catch {
        // Ignore storage cleanup errors
      }
      return;
    }

    if (!isValidPendingAppointment(parsed)) {
      try {
        window.sessionStorage.removeItem(PENDING_APPOINTMENT_STORAGE_KEY);
      } catch {
        // Ignore storage cleanup errors
      }
      return;
    }

    const { name, phone, category, treatment, date, time, message } = parsed;
    const professionalMessage = `Hello Dr. Shifa Yadav Clinic,\n\n` +
      `I would like to book a consultation appointment.\n\n` +
      `Name: ${name}\n` +
      `Phone Number: ${phone}\n` +
      `Category: ${category}\n` +
      `Treatment: ${treatment}\n` +
      `Preferred Date: ${date}\n` +
      `Preferred Time: ${time}\n\n` +
      `Message:\n${message || 'No additional message.'}`;

    const encodedMessage = encodeURIComponent(professionalMessage);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

    const timer = window.setTimeout(() => {
      try {
        window.sessionStorage.removeItem(PENDING_APPOINTMENT_STORAGE_KEY);
      } catch {
        // Ignore storage cleanup errors
      }
      window.location.href = whatsappUrl;
    }, REDIRECT_DELAY_MS);

    return () => {
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <main className="min-h-screen flex flex-col bg-brand-cream selection:bg-brand-gold/20">
      <Navbar />

      <section className="relative flex-1 flex items-center justify-center pt-[118px] sm:pt-32 pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Subtle ambient shapes matching the Book Appointment page */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full -z-10 pointer-events-none">
          <div className="absolute top-[-10%] right-[-10%] w-[420px] h-[420px] bg-brand-sand/30 rounded-full blur-3xl opacity-50" />
          <div className="absolute bottom-[10%] left-[-5%] w-[280px] h-[280px] bg-brand-gold/10 rounded-full blur-3xl opacity-50" />
        </div>

        <div className="w-full max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="bg-white rounded-[2.5rem] sm:rounded-[3rem] shadow-xl shadow-brand-sand/30 border border-brand-sand/40 px-6 py-12 sm:px-12 sm:py-16 text-center"
          >
            {/* Section 1: Main Thank You Message */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="w-16 h-16 sm:w-20 sm:h-20 bg-green-50 border border-green-200 text-green-600 sm:bg-brand-cream sm:border-brand-sand/60 sm:text-brand-gold rounded-full flex items-center justify-center mx-auto mb-5 sm:mb-7"
            >
              <CheckCircle2 className="w-8 h-8 sm:w-10 sm:h-10" strokeWidth={1.75} />
            </motion.div>

            <h1 className="text-4xl sm:text-5xl font-serif font-bold text-brand-dark tracking-tight mb-4">
              Thank You!
            </h1>

            <p className="text-lg sm:text-xl font-medium text-brand-brown mb-4">
              Your Appointment Request Has Been Received.
            </p>

            <p className="text-base text-brand-text-light leading-relaxed max-w-md mx-auto">
              Thank you for choosing Dr. Shifa Yadav for your skin and hair care needs.
            </p>

            {/* Subtle Divider */}
            <div className="w-16 h-px bg-brand-sand mx-auto my-4 sm:my-10" />

            {/* Section 2: WhatsApp Redirection Notice */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="bg-[#EDFBF2] border border-[#25D366]/35 rounded-[2rem] px-6 py-9 sm:px-10 sm:py-10 text-center"
            >
              <div className="w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center mx-auto mb-5 shadow-md shadow-[#25D366]/20">
                <svg
                  role="img"
                  aria-label="WhatsApp"
                  viewBox="0 0 24 24"
                  className="w-8 h-8 fill-current"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
              </div>

              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#14532D] leading-snug tracking-tight mb-3">
                You&apos;ll be redirected to WhatsApp shortly.
              </h2>

              <p className="text-sm sm:text-base text-[#275138] leading-relaxed max-w-md mx-auto mb-6">
                We&apos;ll open a WhatsApp chat with your appointment details so our team can assist you with the next steps.
              </p>

              <div className="inline-flex items-center justify-center gap-2 text-xs font-medium text-brand-muted bg-white border border-[#25D366]/25 rounded-full px-4 py-2">
                <Clock size={14} className="text-[#1F9E4E] shrink-0" />
                <span>Please stay on this page for a few seconds.</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default ThankYouPage;
