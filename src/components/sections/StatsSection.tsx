'use client';

import { useRef, useEffect, useState } from 'react';
import { AnimatedSection } from '@/components/primitives/AnimatedSection';
import { motion } from 'framer-motion';
import {
  Star,
  Clock,
  Users,
  Car,
  Beer,
  Flame,
} from 'lucide-react';

const STATS = [
  { icon: Star, value: 453, suffix: '+', label: 'Google Reviews', prefix: '' },
  { icon: Clock, value: 24, suffix: '/7', label: 'Weekend Service', prefix: '' },
  { icon: Users, value: 5, suffix: 'K+', label: 'Happy Customers', prefix: '' },
  { icon: Flame, value: 3, suffix: '+', label: 'Years of Excellence', prefix: '' },
  { icon: Beer, value: 50, suffix: '+', label: 'Drink Varieties', prefix: '' },
  { icon: Car, value: 100, suffix: '+', label: 'Cars Washed Weekly', prefix: '' },
];

function AnimatedCounter({
  value,
  suffix = '',
  prefix = '',
}: {
  value: number;
  suffix?: string;
  prefix?: string;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const counted = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !counted.current) {
          counted.current = true;
          const duration = 2000;
          const steps = 30;
          const increment = value / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= value) {
              setCount(value);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return (
    <span ref={ref}>
      {prefix}
      {count}
      {suffix}
    </span>
  );
}

export function StatsSection() {
  return (
    <AnimatedSection className="relative py-16 sm:py-20">
      <div className="section-divider max-w-5xl mx-auto mb-16" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-3 lg:grid-cols-6 gap-6 sm:gap-8"
        >
          {STATS.map((stat) => (
            <motion.div
              key={stat.label}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
              className="text-center"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 border border-primary/10 flex items-center justify-center mx-auto mb-3">
                <stat.icon className="w-5 h-5 text-primary" />
              </div>
              <p className="font-heading font-bold text-2xl sm:text-3xl text-gradient-purple-pink">
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  prefix={stat.prefix}
                />
              </p>
              <p className="text-muted-foreground text-xs sm:text-sm mt-1">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </AnimatedSection>
  );
}
