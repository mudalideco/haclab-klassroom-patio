'use client';

import { AnimatedSection } from '@/components/primitives/AnimatedSection';
import { Car, Droplets, Shield, Clock, Sparkles, CheckCircle } from 'lucide-react';

const FEATURES = [
  {
    icon: Droplets,
    title: 'Exterior Wash & Wax',
    desc: 'Professional-grade wash with protective wax finish',
  },
  {
    icon: Shield,
    title: 'Interior Detailing',
    desc: 'Deep clean, vacuum, and dashboard treatment',
  },
  {
    icon: Sparkles,
    title: 'Premium Shine Package',
    desc: 'Complete makeover — inside and out',
  },
  {
    icon: Clock,
    title: 'Express Service',
    desc: 'Done while you dine — usually under 45 minutes',
  },
];

export function CarWashSection() {
  return (
    <AnimatedSection id="car-wash" className="relative py-24 sm:py-32">
      <div className="section-divider max-w-5xl mx-auto mb-24" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Content */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium mb-6">
              <Car className="w-3.5 h-3.5" />
              Car Wash Service
            </div>

            <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl mb-6 leading-tight">
              Dine, Drink, And{' '}
              <span className="text-gradient-cyan-purple">Drive Clean</span>
            </h2>

            <p className="text-muted-foreground text-base sm:text-lg leading-relaxed mb-8">
              Why wait around at a car wash when you could be enjoying
              Kampala&apos;s finest BBQ and cocktails? Drop your car with our
              professional team and let us handle the rest while you unwind.
            </p>

            <div className="space-y-4 mb-8">
              {FEATURES.map((feature) => (
                <div
                  key={feature.title}
                  className="flex items-start gap-3 p-4 rounded-xl bg-accent/5 border border-accent/10"
                >
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                    <feature.icon className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="font-heading font-semibold text-foreground text-sm">
                      {feature.title}
                    </p>
                    <p className="text-muted-foreground text-xs mt-0.5">
                      {feature.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-2 text-accent text-sm">
              <CheckCircle className="w-4 h-4" />
              <span>Available daily — no appointment needed</span>
            </div>
          </div>

          {/* Right - Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden glow-pink">
              <img
                src="https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?q=80&w=800&auto=format&fit=crop"
                alt="Car wash service"
                className="w-full h-[400px] sm:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6">
                <p className="text-white text-2xl font-heading font-bold">
                  Eat. Drink. Shine.
                </p>
                <p className="text-white/70 text-sm mt-1">
                  Your ride gets pampered while you party
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
