'use client';

import { AnimatedSection } from '@/components/primitives/AnimatedSection';
import { MapPin, Phone, Clock, Navigation } from 'lucide-react';

const HOURS = [
  { day: 'Monday - Wednesday', time: '12:00 PM - 11:00 PM' },
  { day: 'Thursday', time: '12:00 PM - 12:00 AM' },
  { day: 'Friday', time: '12:00 PM - 24hrs (Sat)' },
  { day: 'Saturday', time: '24 Hours' },
  { day: 'Sunday', time: '12:00 PM - 10:00 PM' },
];

export function LocationSection() {
  return (
    <AnimatedSection id="contact" className="relative py-24 sm:py-32">
      <div className="section-divider max-w-5xl mx-auto mb-24" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
            <MapPin className="w-3.5 h-3.5" />
            Find Us
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl mb-6 leading-tight">
            Come Find Us In{' '}
            <span className="text-gradient-purple-pink">Kyanja</span>
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg">
            We&apos;re easy to find and always ready to welcome you.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Info Cards */}
          <div className="lg:col-span-2 space-y-6">
            {/* Address */}
            <div className="rounded-2xl border border-border/50 bg-surface/30 backdrop-blur-sm p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="font-heading font-semibold text-foreground mb-1">
                    Address
                  </p>
                  <p className="text-muted-foreground text-sm">
                    Kyanja, Kampala
                    <br />
                    Uganda
                  </p>
                  <a
                    href="https://maps.google.com/?q=Kyanja+Kampala+Uganda"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-primary text-sm mt-2 hover:underline"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    Get Directions
                  </a>
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className="rounded-2xl border border-border/50 bg-surface/30 backdrop-blur-sm p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-secondary/10 border border-secondary/20 flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <p className="font-heading font-semibold text-foreground mb-1">
                    Call or WhatsApp
                  </p>
                  <a
                    href="tel:+256774125133"
                    className="text-muted-foreground text-sm hover:text-primary transition-colors"
                  >
                    +256 774 125 133
                  </a>
                  <p className="text-muted-foreground/60 text-xs mt-1">
                    Call for reservations, event bookings, or inquiries
                  </p>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="rounded-2xl border border-border/50 bg-surface/30 backdrop-blur-sm p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6 text-gold" />
                </div>
                <div className="flex-1">
                  <p className="font-heading font-semibold text-foreground mb-3">
                    Opening Hours
                  </p>
                  <div className="space-y-2">
                    {HOURS.map((h) => (
                      <div
                        key={h.day}
                        className="flex justify-between items-center text-sm"
                      >
                        <span className="text-muted-foreground">{h.day}</span>
                        <span
                          className={`font-medium ${
                            h.time === '24 Hours'
                              ? 'text-gold'
                              : h.time.includes('24hrs')
                              ? 'text-secondary'
                              : 'text-foreground'
                          }`}
                        >
                          {h.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="lg:col-span-3">
            <div className="relative rounded-2xl overflow-hidden h-[400px] lg:h-full min-h-[400px] border border-border/50">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15959.5!2d32.6!3d0.3333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sKyanja!5e0!3m2!1sen!2sug!4v1"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'invert(0.9) hue-rotate(180deg)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="The Klassroom Patio & Lounge Location"
                className="absolute inset-0"
              />
              <div className="absolute inset-0 bg-primary/5 pointer-events-none" />
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
