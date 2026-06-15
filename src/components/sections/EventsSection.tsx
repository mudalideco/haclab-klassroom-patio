'use client';

import { AnimatedSection } from '@/components/primitives/AnimatedSection';
import { motion } from 'framer-motion';
import { Calendar, Clock, Music, Sparkles, Users } from 'lucide-react';

const EVENTS = [
  {
    title: 'Weekend Blowout',
    day: 'Every Fri & Sat',
    time: '6 PM - Late (24hrs)',
    desc: 'High-energy parties with top DJs, drink specials, and electric atmosphere.',
    icon: Music,
    color: 'from-secondary/20 to-secondary/5',
    border: 'border-secondary/20',
  },
  {
    title: 'Ladies Night',
    day: 'Every Thursday',
    time: '7 PM - Midnight',
    desc: 'Special cocktail deals, free entry for ladies, and complimentary welcome drinks.',
    icon: Sparkles,
    color: 'from-primary/20 to-primary/5',
    border: 'border-primary/20',
  },
  {
    title: 'BBQ Sundays',
    day: 'Every Sunday',
    time: '12 PM - 10 PM',
    desc: 'Family-friendly BBQ feast. Live sports screening and chilled afternoon vibes.',
    icon: Users,
    color: 'from-gold/20 to-gold/5',
    border: 'border-gold/20',
  },
  {
    title: 'Private Events',
    day: 'By Booking',
    time: 'Flexible Hours',
    desc: 'Birthday parties, corporate events, anniversaries. We handle everything.',
    icon: Calendar,
    color: 'from-accent/20 to-accent/5',
    border: 'border-accent/20',
  },
];

export function EventsSection() {
  return (
    <AnimatedSection id="events" className="relative py-24 sm:py-32">
      <div className="section-divider max-w-5xl mx-auto mb-24" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-sm font-medium mb-6">
            <Calendar className="w-3.5 h-3.5" />
            Events &amp; Parties
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl mb-6 leading-tight">
            The Party Never Stops{' '}
            <span className="text-gradient-purple-pink">At Klassroom</span>
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg">
            From themed nights to private celebrations — there&apos;s always
            something happening.
          </p>
        </div>

        {/* Events Grid */}
        <div className="grid sm:grid-cols-2 gap-6">
          {EVENTS.map((event) => (
            <motion.div
              key={event.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className={`group relative rounded-2xl border ${event.border} ${event.color} p-6 sm:p-8 hover:scale-[1.02] transition-all duration-300`}
            >
              <div className="flex items-start justify-between mb-5">
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${event.color} border ${event.border} flex items-center justify-center`}
                >
                  <event.icon className="w-6 h-6 text-foreground" />
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted-foreground font-medium">
                    {event.day}
                  </p>
                  <p className="text-xs text-muted-foreground/70 mt-0.5 flex items-center gap-1 justify-end">
                    <Clock className="w-3 h-3" />
                    {event.time}
                  </p>
                </div>
              </div>
              <h3 className="font-heading font-bold text-xl text-foreground mb-3">
                {event.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {event.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-muted-foreground mb-4">
            Want to host your own event at Klassroom?
          </p>
          <a
            href="tel:+256774125133"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-primary to-secondary text-white font-semibold hover:opacity-90 transition-all duration-300"
          >
            <Calendar className="w-5 h-5" />
            Book Your Event
          </a>
        </motion.div>
      </div>
    </AnimatedSection>
  );
}
