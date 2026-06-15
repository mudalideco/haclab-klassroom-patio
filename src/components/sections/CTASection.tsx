'use client';

import { AnimatedSection } from '@/components/primitives/AnimatedSection';
import { motion } from 'framer-motion';
import { Phone, MapPin } from 'lucide-react';

export function CTASection() {
  return (
    <AnimatedSection className="relative py-24 sm:py-32">
      <div className="section-divider max-w-5xl mx-auto mb-24" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden"
        >
          {/* Background */}
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1600&auto=format&fit=crop"
              alt="The Klassroom Patio & Lounge interior atmosphere"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/70" />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-primary/10 to-transparent" />
          </div>

          {/* Content */}
          <div className="relative z-10 px-8 py-16 sm:px-16 sm:py-24 text-center lg:text-left">
            <div className="max-w-2xl">
              <p className="text-primary font-heading font-semibold text-sm uppercase tracking-widest mb-4">
                Ready for the Experience?
              </p>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl mb-6 leading-tight">
                Your Table Is{' '}
                <span className="text-gradient-purple-pink">Waiting</span>
              </h2>
              <p className="text-muted-foreground text-base sm:text-lg mb-8 max-w-lg">
                Whether it&apos;s a weekend blowout, a quiet dinner, or a car
                wash while you unwind — we&apos;ve got you covered. Come as you
                are, leave with stories.
              </p>

              <div className="flex flex-col sm:flex-row items-center gap-4">
                <motion.a
                  href="tel:+256774125133"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-primary to-secondary text-white font-semibold text-base hover:opacity-90 transition-all duration-300 shadow-lg shadow-primary/25"
                >
                  <Phone className="w-5 h-5" />
                  Book Now
                </motion.a>
                <a
                  href="https://maps.google.com/?q=Kyanja+Kampala+Uganda"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-border text-foreground font-semibold text-base hover:bg-muted/50 transition-all duration-300"
                >
                  <MapPin className="w-5 h-5" />
                  Get Directions
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatedSection>
  );
}
