'use client';

import { AnimatedSection } from '@/components/primitives/AnimatedSection';
import { motion } from 'framer-motion';
import {
  GlassWater,
  UtensilsCrossed,
  Music,
  Car,
  PartyPopper,
  Beer,
} from 'lucide-react';

const SERVICES = [
  {
    icon: GlassWater,
    title: 'Premium Bar',
    description:
      'Expertly crafted cocktails, ice-cold beers, premium spirits, and an extensive wine selection.',
    color: 'from-primary/20 to-primary/5',
    border: 'border-primary/20',
    iconColor: 'text-primary',
  },
  {
    icon: UtensilsCrossed,
    title: 'Restaurant & BBQ',
    description:
      'Award-winning BBQ, grilled to perfection. Full restaurant menu with local and international dishes.',
    color: 'from-gold/20 to-gold/5',
    border: 'border-gold/20',
    iconColor: 'text-gold',
  },
  {
    icon: Music,
    title: 'Lounge',
    description:
      'Chill vibes by day, electric atmosphere by night. DJ sets, live music, and themed nights.',
    color: 'from-secondary/20 to-secondary/5',
    border: 'border-secondary/20',
    iconColor: 'text-secondary',
  },
  {
    icon: PartyPopper,
    title: 'Events & Parties',
    description:
      'Birthday bashes, corporate events, private parties. Full event planning and catering available.',
    color: 'from-accent/20 to-accent/5',
    border: 'border-accent/20',
    iconColor: 'text-accent',
  },
  {
    icon: Car,
    title: 'Car Wash',
    description:
      'Professional car wash service. Dine and drink while your ride gets the royal treatment.',
    color: 'from-primary/20 to-primary/5',
    border: 'border-primary/20',
    iconColor: 'text-primary',
  },
  {
    icon: Beer,
    title: 'Weekend Parties',
    description:
      '24-hour weekend access. High-energy parties, drink specials, and the best crowd in Kyanja.',
    color: 'from-secondary/20 to-secondary/5',
    border: 'border-secondary/20',
    iconColor: 'text-secondary',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

export function ServicesSection() {
  return (
    <AnimatedSection id="services" className="relative py-24 sm:py-32">
      <div className="section-divider max-w-5xl mx-auto mb-24" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
            What We Offer
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl mb-6 leading-tight">
            Everything You Need{' '}
            <span className="text-gradient-purple-pink">Under One Roof</span>
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg">
            From bar to BBQ, lounge to car wash — we&apos;ve reimagined what a
            night out in Kampala can be.
          </p>
        </div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {SERVICES.map((service) => (
            <motion.div
              key={service.title}
              variants={cardVariants}
              className={`group relative rounded-2xl border ${service.border} ${service.color} backdrop-blur-sm p-6 sm:p-8 hover:scale-[1.02] transition-all duration-300`}
            >
              <div
                className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} border ${service.border} flex items-center justify-center mb-5`}
              >
                <service.icon className={`w-7 h-7 ${service.iconColor}`} />
              </div>
              <h3 className="font-heading font-bold text-xl text-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {service.description}
              </p>
              {/* Hover glow */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-transparent via-primary/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </AnimatedSection>
  );
}
