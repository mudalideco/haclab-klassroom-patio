'use client';

import { AnimatedSection } from '@/components/primitives/AnimatedSection';
import { motion } from 'framer-motion';
import { Gift, Percent, CalendarDays, Star } from 'lucide-react';

const PROMOS = [
  {
    icon: Percent,
    title: 'Happy Hour',
    desc: '20% off selected drinks',
    when: 'Mon - Thu, 5PM - 7PM',
    highlight: 'Mon-Thu',
    color: 'from-primary/20 to-primary/5',
    border: 'border-primary/20',
  },
  {
    icon: Star,
    title: 'Ladies Night',
    desc: 'Free welcome drink + specials',
    when: 'Every Thursday, 7PM - Midnight',
    highlight: 'Thursdays',
    color: 'from-secondary/20 to-secondary/5',
    border: 'border-secondary/20',
  },
  {
    icon: Gift,
    title: 'Birthday Bash',
    desc: 'Free bottle + dessert on your birthday',
    when: 'All week (with valid ID)',
    highlight: 'Your Birthday',
    color: 'from-gold/20 to-gold/5',
    border: 'border-gold/20',
  },
  {
    icon: CalendarDays,
    title: 'Group Booking Deal',
    desc: '15% off for groups of 8+',
    when: 'Advance booking required',
    highlight: 'Groups',
    color: 'from-accent/20 to-accent/5',
    border: 'border-accent/20',
  },
];

export function PromotionsSection() {
  return (
    <AnimatedSection className="relative py-24 sm:py-32">
      <div className="section-divider max-w-5xl mx-auto mb-24" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold/10 border border-gold/20 text-gold text-sm font-medium mb-6">
            <Gift className="w-3.5 h-3.5" />
            Deals &amp; Promotions
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl mb-6 leading-tight">
            More Fun,{' '}
            <span className="text-gradient-gold">Less Spend</span>
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg">
            Because good vibes shouldn&apos;t break the bank.
          </p>
        </div>

        {/* Promo Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROMOS.map((promo) => (
            <motion.div
              key={promo.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="group relative rounded-2xl border border-border/50 bg-surface/20 p-6 text-center hover:border-gold/20 transition-all duration-300"
            >
              {/* Glow hover effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-gold/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div className="relative">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-gold/20 to-gold/5 border border-gold/20 flex items-center justify-center mx-auto mb-5 group-hover:animate-float">
                  <promo.icon className="w-6 h-6 text-gold" />
                </div>
                <h3 className="font-heading font-bold text-lg text-foreground mb-2">
                  {promo.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-3">
                  {promo.desc}
                </p>
                <span className="inline-block px-3 py-1 rounded-full bg-gold/10 border border-gold/20 text-gold text-xs font-medium">
                  {promo.when}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
