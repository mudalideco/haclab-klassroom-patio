'use client';

import { AnimatedSection } from '@/components/primitives/AnimatedSection';
import { motion } from 'framer-motion';
import { Flame, ChefHat, Clock, Award } from 'lucide-react';

const HIGHLIGHTS = [
  {
    icon: Flame,
    title: 'Signature BBQ',
    desc: 'Slow-grilled to perfection with our secret spice blend',
  },
  {
    icon: ChefHat,
    title: 'Chef Specials',
    desc: 'Daily rotating menu with fresh local ingredients',
  },
  {
    icon: Clock,
    title: '24hr Kitchen',
    desc: 'Late-night cravings? We keep the grill hot',
  },
  {
    icon: Award,
    title: 'Guest Favorite',
    desc: 'Our BBQ platter is the most ordered dish',
  },
];

const MENU_ITEMS = [
  { name: 'BBQ Mixed Grill Platter', desc: 'Assorted grilled meats with sides', price: 'UGX 65,000' },
  { name: 'Smoky Beef Ribs', desc: 'Slow-cooked beef ribs in house BBQ sauce', price: 'UGX 45,000' },
  { name: 'Grilled Chicken Peri-Peri', desc: 'Spicy flame-grilled chicken', price: 'UGX 35,000' },
  { name: 'Classic Burger & Fries', desc: 'Beef/chicken with fresh toppings', price: 'UGX 30,000' },
  { name: 'Nyama Choma Special', desc: 'Traditional roasted meat', price: 'UGX 50,000' },
  { name: 'Cocktail Pitcher', desc: 'Share with friends (4 glasses)', price: 'UGX 55,000' },
];

export function BBQMenuSection() {
  return (
    <AnimatedSection id="bbq" className="relative py-24 sm:py-32">
      <div className="section-divider max-w-5xl mx-auto mb-24" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Content */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold/10 border border-gold/20 text-gold text-sm font-medium mb-6">
              <Flame className="w-3.5 h-3.5" />
              BBQ &amp; Menu
            </div>

            <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl mb-6 leading-tight">
              Where Every Bite{' '}
              <span className="text-gradient-gold">Tells a Story</span>
            </h2>

            <p className="text-muted-foreground text-base sm:text-lg leading-relaxed mb-10">
              Our chefs bring the heat with Kampala&apos;s most talked-about BBQ.
              Each dish is crafted with passion, grilled with precision, and
              served with a side of good vibes.
            </p>

            {/* Highlights */}
            <div className="grid sm:grid-cols-2 gap-4 mb-10">
              {HIGHLIGHTS.map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-3 p-4 rounded-xl bg-surface border border-border/50"
                >
                  <div className="w-10 h-10 rounded-lg bg-gold/10 border border-gold/20 flex items-center justify-center shrink-0">
                    <item.icon className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <p className="font-heading font-semibold text-foreground text-sm">
                      {item.title}
                    </p>
                    <p className="text-muted-foreground text-xs mt-0.5">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Menu Preview */}
          <div>
            <div className="relative rounded-2xl overflow-hidden border border-gold/20 bg-surface/50 backdrop-blur-sm">
              {/* Image */}
              <div className="relative h-48 sm:h-56 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=800&auto=format&fit=crop"
                  alt="BBQ platter"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/50 to-transparent" />
                <div className="absolute bottom-4 left-6">
                  <p className="font-heading font-bold text-xl text-foreground">
                    Featured Menu
                  </p>
                </div>
              </div>

              {/* Menu Items */}
              <div className="p-6 space-y-4">
                {MENU_ITEMS.map((item, idx) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.08 }}
                    className="flex items-center justify-between pb-3 border-b border-border/30 last:border-0 last:pb-0"
                  >
                    <div>
                      <p className="font-heading font-semibold text-foreground text-sm">
                        {item.name}
                      </p>
                      <p className="text-muted-foreground text-xs mt-0.5">
                        {item.desc}
                      </p>
                    </div>
                    <span className="text-gold font-heading font-bold text-sm whitespace-nowrap ml-4">
                      {item.price}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            <p className="text-center text-muted-foreground text-sm mt-4">
              Full menu available in-house &middot; Ask about daily specials
            </p>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
