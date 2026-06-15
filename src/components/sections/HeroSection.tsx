'use client';

import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, MapPin, Star, Phone } from 'lucide-react';
import gsap from 'gsap';
import { MagneticButton } from '@/components/primitives/MagneticButton';

const IMAGES = [
  'https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=1600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1600&auto=format&fit=crop',
];

export function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-bg',
        { scale: 1.1, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 1.8,
          ease: 'power4.out',
        }
      );
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 hero-bg">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${IMAGES[0]})`,
          }}
        />
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/40 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-transparent to-secondary/20" />
      </div>

      {/* Floating particles background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full"
            style={{
              background:
                i % 3 === 0
                  ? 'var(--color-primary)'
                  : i % 3 === 1
                  ? 'var(--color-secondary)'
                  : 'var(--color-accent)',
              left: `${15 + i * 14}%`,
              top: `${20 + (i % 3) * 25}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: 3 + i * 0.8,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.5,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div ref={textRef} className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-6"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-background/40 backdrop-blur-md border border-border/50 text-xs sm:text-sm text-muted-foreground mb-6">
            <MapPin className="w-3.5 h-3.5 text-primary" />
            Kyanja, Kampala — Open 24hrs on Weekends
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-heading font-bold text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[1.05] mb-6"
        >
          <span className="text-foreground">The </span>
          <span className="text-gradient-purple-pink">Klassroom</span>
          <br />
          <span className="text-foreground">Patio &amp; Lounge</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-lg sm:text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-4 font-heading font-medium"
        >
          &ldquo;Where Don&apos;ts of Ordinary Classroom are Do&apos;s&rdquo;
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="text-sm sm:text-base text-muted-foreground/80 max-w-xl mx-auto mb-10"
        >
          Premium bar, lounge, restaurant &amp; car wash. Award-winning BBQ,
          electrifying weekend parties, and unforgettable nights out.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <MagneticButton>
            <a
              href="tel:+256774125133"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-primary to-secondary text-white font-semibold text-base hover:opacity-90 transition-all duration-300 shadow-lg shadow-primary/25 hover:shadow-primary/40"
            >
              <Phone className="w-5 h-5" />
              Book Your Table
            </a>
          </MagneticButton>
          <a
            href="#services"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-border text-foreground font-semibold text-base hover:bg-muted/50 transition-all duration-300"
          >
            Explore Services
          </a>
        </motion.div>

        {/* Rating Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="mt-12 flex items-center justify-center gap-6 sm:gap-10 text-sm text-muted-foreground"
        >
          <div className="flex items-center gap-2">
            <Star className="w-4 h-4 text-gold fill-gold" />
            <span className="font-semibold text-foreground">4.3</span>
            <span>(453 reviews)</span>
          </div>
          <div className="w-px h-6 bg-border" />
          <div className="flex items-center gap-2">
            <span className="font-semibold text-foreground">24hrs</span>
            <span>Weekends</span>
          </div>
          <div className="w-px h-6 bg-border hidden sm:block" />
          <div className="hidden sm:flex items-center gap-2">
            <span className="font-semibold text-foreground">BBQ</span>
            <span>| Drinks | Vibes</span>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="w-6 h-6 text-muted-foreground" />
        </motion.div>
      </motion.div>
    </section>
  );
}
