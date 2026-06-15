'use client';

import { AnimatedSection } from '@/components/primitives/AnimatedSection';
import { motion } from 'framer-motion';
import { Quote, Sparkles } from 'lucide-react';

const FEATURES = [
  {
    number: '4.3',
    label: 'Google Rating',
    suffix: '★',
    sub: '453 reviews',
  },
  {
    number: '24/7',
    label: 'Weekend Service',
    suffix: '',
    sub: 'Non-stop vibes',
  },
  {
    number: '5+',
    label: 'Services',
    suffix: '',
    sub: 'Bar to Car Wash',
  },
];

export function AboutSection() {
  return (
    <AnimatedSection id="about" className="relative py-24 sm:py-32">
      {/* Section divider */}
      <div className="section-divider max-w-5xl mx-auto mb-24" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left - Image collage */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden glow-purple">
              <img
                src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1600&auto=format&fit=crop"
                alt="The Klassroom Patio & Lounge interior"
                className="w-full h-[400px] sm:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
            </div>
            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="absolute -bottom-4 -right-4 bg-gradient-to-br from-primary to-secondary rounded-2xl p-5 shadow-xl"
            >
              <Sparkles className="w-6 h-6 text-white mb-1" />
              <p className="text-white font-heading font-bold text-lg">Est.</p>
              <p className="text-white/80 text-xs">2019</p>
            </motion.div>
          </div>

          {/* Right - Content */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
              <Quote className="w-3.5 h-3.5" />
              Our Story
            </div>

            <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl mb-6 leading-tight">
              Where{' '}
              <span className="text-gradient-purple-pink">Every Night</span> Is a
              Celebration
            </h2>

            <p className="text-muted-foreground text-base sm:text-lg leading-relaxed mb-6">
              The Klassroom Patio &amp; Lounge isn&apos;t just another nightspot
              in Kyanja. It&apos;s a revolution against ordinary — where the
              rules of a traditional classroom are flipped and rewritten for
              adults who know how to live.
            </p>

            <p className="text-muted-foreground/80 text-sm sm:text-base leading-relaxed mb-8">
              From sizzling BBQ that keeps patrons coming back, to hand-crafted
              cocktails that spark conversations, to a car wash that lets you
              leave sparkling — we&apos;ve created Kampala&apos;s most versatile
              entertainment destination. Open 24 hours on weekends, we don&apos;t
              close until you&apos;ve had your fill.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 sm:gap-8">
              {FEATURES.map((stat) => (
                <div key={stat.label}>
                  <div className="font-heading font-bold text-2xl sm:text-3xl text-gradient-purple-pink">
                    {stat.number}
                    <span className="text-gold">{stat.suffix}</span>
                  </div>
                  <p className="text-muted-foreground text-xs sm:text-sm font-medium mt-1">
                    {stat.label}
                  </p>
                  <p className="text-muted-foreground/60 text-xs mt-0.5">
                    {stat.sub}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
