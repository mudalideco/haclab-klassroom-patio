'use client';

import { Globe, Camera } from 'lucide-react';

const FOOTER_LINKS = [
  {
    title: 'Quick Links',
    links: [
      { label: 'Home', href: '#home' },
      { label: 'About', href: '#about' },
      { label: 'Services', href: '#services' },
      { label: 'BBQ Menu', href: '#bbq' },
      { label: 'Events', href: '#events' },
      { label: 'Gallery', href: '#gallery' },
      { label: 'Contact', href: '#contact' },
    ],
  },
  {
    title: 'Services',
    links: [
      { label: 'Bar & Lounge', href: '#services' },
      { label: 'Restaurant & BBQ', href: '#bbq' },
      { label: 'Event Hosting', href: '#events' },
      { label: 'Car Wash', href: '#car-wash' },
      { label: 'Private Parties', href: '#events' },
    ],
  },
  {
    title: 'Contact',
    links: [
      { label: '+256 774 125 133', href: 'tel:+256774125133' },
      { label: 'Kyanja, Kampala', href: 'https://maps.google.com/?q=Kyanja+Kampala+Uganda' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative border-t border-border/30 bg-background">
      {/* Decorative gradient line */}
      <div className="h-px bg-gradient-to-r from-transparent via-primary via-secondary to-transparent opacity-30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <a href="#home" className="inline-flex items-center gap-2 mb-5">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center font-heading font-bold text-white">
                K
              </div>
              <div>
                <span className="font-heading font-bold text-lg text-foreground">
                  Klassroom
                </span>
                <span className="block text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  Patio &amp; Lounge
                </span>
              </div>
            </a>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6 max-w-xs">
              Where the Don&apos;ts of ordinary classroom are Do&apos;s. Bar,
              lounge, restaurant &amp; car wash in Kyanja, Kampala.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://www.facebook.com/104215937899938"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary/20 transition-colors"
                aria-label="Facebook"
              >
                <Globe className="w-4 h-4 text-muted-foreground hover:text-primary transition-colors" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-secondary/20 transition-colors"
                aria-label="Instagram"
              >
                <Camera className="w-4 h-4 text-muted-foreground hover:text-secondary transition-colors" />
              </a>
            </div>
          </div>

          {/* Link Columns */}
          {FOOTER_LINKS.map((col) => (
            <div key={col.title}>
              <p className="font-heading font-semibold text-foreground text-sm mb-4">
                {col.title}
              </p>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-muted-foreground text-sm hover:text-primary transition-colors"
                      target={
                        link.href.startsWith('http') ? '_blank' : undefined
                      }
                      rel={
                        link.href.startsWith('http')
                          ? 'noopener noreferrer'
                          : undefined
                      }
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border/30 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground/60 text-xs text-center sm:text-left">
            &copy; {new Date().getFullYear()} The Klassroom Patio &amp; Lounge.
            All rights reserved.
          </p>
          <p className="text-muted-foreground/60 text-xs text-center">
            Powered by{' '}
            <a
              href="https://haclab.net"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-primary hover:underline"
            >
              Haclab Co Ltd
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
