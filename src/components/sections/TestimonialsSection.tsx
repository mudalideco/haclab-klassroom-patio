'use client';

import { AnimatedSection } from '@/components/primitives/AnimatedSection';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const TESTIMONIALS = [
  {
    name: 'Sarah K.',
    text: 'Best BBQ in Kampala hands down! The atmosphere on Friday nights is unmatched. Klassroom is my go-to spot.',
    rating: 5,
    platform: 'Google Reviews',
  },
  {
    name: 'Michael O.',
    text: 'Love the concept! Dropped my car for a wash while enjoying drinks with friends. Genius idea and great service.',
    rating: 5,
    platform: 'Google Reviews',
  },
  {
    name: 'Grace N.',
    text: 'Thursdays Ladies Night is incredible. Great music, amazing cocktails, and the staff treats you like family.',
    rating: 5,
    platform: 'Google Reviews',
  },
  {
    name: 'David M.',
    text: 'Open 24hrs on weekends — this place saves the late-night crew! The mixed grill platter is a must-try.',
    rating: 4,
    platform: 'Google Reviews',
  },
];

export function TestimonialsSection() {
  return (
    <AnimatedSection
      id="testimonials"
      className="relative py-24 sm:py-32 overflow-hidden"
    >
      <div className="section-divider max-w-5xl mx-auto mb-24" />

      {/* Background ambience */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/[0.02] to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold/10 border border-gold/20 text-gold text-sm font-medium mb-6">
            <Star className="w-3.5 h-3.5 fill-gold" />
            What People Say
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl mb-6 leading-tight">
            Don&apos;t Take Our Word{' '}
            <span className="text-gradient-gold">For It</span>
          </h2>
          <div className="flex items-center justify-center gap-2 text-muted-foreground">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 text-gold fill-gold" />
              ))}
            </div>
            <span className="text-sm">
              <strong className="text-foreground">4.3</strong> from 453 reviews
            </span>
          </div>
        </div>

        {/* Testimonials */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TESTIMONIALS.map((testimonial) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative rounded-2xl border border-border/50 bg-surface/30 backdrop-blur-sm p-6 hover:border-primary/30 transition-colors duration-300"
            >
              <Quote className="w-8 h-8 text-primary/20 mb-4" />
              <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                &ldquo;{testimonial.text}&rdquo;
              </p>
              <div className="flex items-center justify-between">
                <p className="font-heading font-semibold text-foreground text-sm">
                  {testimonial.name}
                </p>
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${
                        i < testimonial.rating
                          ? 'text-gold fill-gold'
                          : 'text-muted-foreground/20'
                      }`}
                    />
                  ))}
                </div>
              </div>
              <p className="text-muted-foreground/60 text-xs mt-2">
                {testimonial.platform}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
