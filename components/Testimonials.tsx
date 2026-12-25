'use client';

import React, { useEffect } from 'react';
import { motion } from 'motion/react';

const SOCIABLEKIT_SCRIPT_SRC = 'https://widgets.sociablekit.com/google-reviews/widget.js';
const SOCIABLEKIT_SELECTOR = '.sk-ww-google-reviews';
const SOCIABLEKIT_EMBED_ID = '25737585';

type SociableKitWindow = Window & {
  sk_widget_mounts?: Record<string, () => void>;
};

const Testimonials = () => {
  useEffect(() => {
    const skWindow = window as SociableKitWindow;
    const remount = skWindow.sk_widget_mounts?.[SOCIABLEKIT_SELECTOR];
    if (typeof remount === 'function') {
      remount();
      return;
    }

    if (document.querySelector(`script[src="${SOCIABLEKIT_SCRIPT_SRC}"]`)) {
      return;
    }

    const script = document.createElement('script');
    script.src = SOCIABLEKIT_SCRIPT_SRC;
    script.defer = true;
    document.body.appendChild(script);
  }, []);

  return (
    <section id="testimonials" className="py-24 bg-brand-cream/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-brand-gold font-bold tracking-[.3em] uppercase text-[10px] mb-4">Trusted Presence</p>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-dark tracking-tight">Patient Reviews</h2>
          </motion.div>
        </div>

        <div className="w-full">
          <div className="sk-ww-google-reviews" data-embed-id={SOCIABLEKIT_EMBED_ID} />
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
