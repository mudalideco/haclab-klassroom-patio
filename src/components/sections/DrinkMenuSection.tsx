'use client';

import { AnimatedSection } from '@/components/primitives/AnimatedSection';
import { motion } from 'framer-motion';
import { Wine, Beer, GlassWater, Martini } from 'lucide-react';

const DRINKS = [
  {
    category: 'Signature Cocktails',
    icon: Martini,
    items: [
      { name: 'Klassroom Special', desc: 'Our signature blend — fruity, bold, unforgettable', price: 'UGX 35,000' },
      { name: 'Mojito Classic', desc: 'Fresh mint, lime, rum & soda', price: 'UGX 28,000' },
      { name: 'Passion Fruit Daiquiri', desc: 'Tropical twist on a timeless favorite', price: 'UGX 30,000' },
      { name: 'Whiskey Sour', desc: 'Bourbon, lemon, simple syrup, egg white', price: 'UGX 35,000' },
    ],
    color: 'from-secondary/20 to-secondary/5',
    border: 'border-secondary/20',
  },
  {
    category: 'Beers & Ciders',
    icon: Beer,
    items: [
      { name: 'Club / Nile Special', desc: 'Uganda&apos;s favorite lagers — ice cold', price: 'UGX 8,000' },
      { name: 'Tusker / White Cap', desc: 'Kenyan classics, always chilled', price: 'UGX 10,000' },
      { name: 'Imported Beers', desc: 'Heineken, Guinness, Corona & more', price: 'UGX 15,000' },
      { name: 'Ciders (Savanna / Hunters)', desc: 'Crisp, refreshing, fruit-flavored', price: 'UGX 12,000' },
    ],
    color: 'from-gold/20 to-gold/5',
    border: 'border-gold/20',
  },
  {
    category: 'Spirits & Shots',
    icon: GlassWater,
    items: [
      { name: 'Whiskey (Jameson / Johnnie)', desc: 'Smooth Irish & Scotch whiskey', price: 'UGX 20,000' },
      { name: 'Vodka (Smirnoff / Ciroc)', desc: 'Premium vodka — neat or mixed', price: 'UGX 18,000' },
      { name: 'Gin (Gordon / Bombay)', desc: 'Classic & premium gin options', price: 'UGX 15,000' },
      { name: 'Shooter Selection', desc: 'Jägermeister, Tequila, Sambuca', price: 'UGX 12,000' },
    ],
    color: 'from-primary/20 to-primary/5',
    border: 'border-primary/20',
  },
  {
    category: 'Wines & Champagne',
    icon: Wine,
    items: [
      { name: 'Red Wine (Glass)', desc: 'Cabernet Sauvignon, Merlot selection', price: 'UGX 25,000' },
      { name: 'White Wine (Glass)', desc: 'Sauvignon Blanc, Chardonnay', price: 'UGX 25,000' },
      { name: 'Prosecco / Sparkling', desc: 'Bubbly for celebrations', price: 'UGX 35,000' },
      { name: 'Champagne Bottle', desc: 'Moët, Veuve — for the VIP treatment', price: 'UGX 250,000' },
    ],
    color: 'from-accent/20 to-accent/5',
    border: 'border-accent/20',
  },
];

export function DrinkMenuSection() {
  return (
    <AnimatedSection className="relative py-24 sm:py-32">
      <div className="section-divider max-w-5xl mx-auto mb-24" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-sm font-medium mb-6">
            <Martini className="w-3.5 h-3.5" />
            Drinks Menu
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl mb-6 leading-tight">
            Raise Your Glass To{' '}
            <span className="text-gradient-purple-pink">Good Times</span>
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg">
            From hand-crafted cocktails to ice-cold beers — we pour with pride.
          </p>
        </div>

        {/* Drink Categories */}
        <div className="grid sm:grid-cols-2 gap-6 lg:gap-8">
          {DRINKS.map((category) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className={`rounded-2xl border ${category.border} ${category.color} p-6`}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${category.color} border ${category.border} flex items-center justify-center`}>
                  <category.icon className="w-5 h-5 text-foreground" />
                </div>
                <h3 className="font-heading font-bold text-lg text-foreground">
                  {category.category}
                </h3>
              </div>

              <div className="space-y-4">
                {category.items.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center justify-between pb-3 border-b border-border/20 last:border-0 last:pb-0"
                  >
                    <div className="flex-1 mr-4">
                      <p className="font-heading font-semibold text-foreground text-sm">
                        {item.name}
                      </p>
                      <p className="text-muted-foreground text-xs mt-0.5">
                        {item.desc}
                      </p>
                    </div>
                    <span className="text-foreground font-heading font-bold text-sm whitespace-nowrap">
                      {item.price}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-muted-foreground text-sm mt-8">
          Happy Hour: Mon-Thu 5PM-7PM &middot; Selected drinks at 20% off
        </p>
      </div>
    </AnimatedSection>
  );
}
