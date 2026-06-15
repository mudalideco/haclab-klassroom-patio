'use client';

import { AnimatedSection } from '@/components/primitives/AnimatedSection';
import { motion } from 'framer-motion';
import {
  Music,
  Sparkles,
  Wine,
  Salad,
  Smile,
  Gift,
} from 'lucide-react';

const FEATURES = [
  {
    icon: Music,
    title: 'Live DJ Sets',
    desc: 'Top local DJs spinning the best Afrobeat, reggae, and house every weekend.',
  },
  {
    icon: Sparkles,
    title: 'Themed Nights',
    desc: 'From retro nights to costume parties — every week brings something new.',
  },
  {
    icon: Wine,
    title: 'Premium Drinks',
    desc: 'Signature cocktails, imported wines, craft beers, and local favorites.',
  },
  {
    icon: Salad,
    title: 'Fresh Food Daily',
    desc: 'Kitchen uses locally sourced ingredients. Fresh, never frozen.',
  },
  {
    icon: Smile,
    title: 'VIP Experience',
    desc: 'Exclusive bottle service, private booths, and priority table booking.',
  },
  {
    icon: Gift,
    title: 'Loyalty Perks',
    desc: 'Regular customers enjoy birthday specials, discounts, and early-event access.',
  },
];

export function FeaturesSection() {
  return (
    <AnimatedSection className="relative py-24 sm:py-32">
      <div className="section-divider max-w-5xl mx-auto mb-24" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl mb-6 leading-tight">
            What Makes Us{' '}
            <span className="text-gradient-purple-pink">Different</span>
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg">
            It&apos;s the little things that turn a night out into a core
            memory.
          </p>
        </div>

        {/* Feature Cards */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {FEATURES.map((feature, idx) => (
            <motion.div
              key={feature.title}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { delay: idx * 0.08 },
                },
              }}
              className="group flex gap-4 p-5 rounded-2xl border border-border/30 bg-surface/20 hover:bg-surface/40 hover:border-primary/20 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 border border-primary/10 flex items-center justify-center shrink-0 group-hover:animate-glow-pulse">
                <feature.icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-foreground mb-1.5">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </AnimatedSection>
  );
}
