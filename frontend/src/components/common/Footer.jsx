import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react';
import { PartnershipBrandLockup } from './BrandLogos';
import { SITE_CONFIG, buildWhatsAppUrl } from '../../data/siteConfig';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy text-white border-t border-navy-soft">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <PartnershipBrandLockup variant="light" compact={false} />
            <p className="max-w-sm text-sm leading-relaxed text-sky-tint/80">
              One destination for professional eye care and quality eyewear. Uniting{' '}
              <span className="text-white font-medium">Shantushti Eye Centre</span> (Dr. Abhishek
              Dagar) and <span className="text-white font-medium">Lunar Shades</span>.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={buildWhatsAppUrl(
                  'Hello, I would like to connect with Lunar Shades × Shantushti Eye Centre.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-royal px-4 py-2 text-xs font-semibold text-white transition hover:bg-royal-hover"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-amber-accent">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-sky-tint/80">
              {SITE_CONFIG.navigation.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/contact#appointment" className="hover:text-white transition-colors">
                  Book Appointment
                </Link>
              </li>
            </ul>
          </div>

          {/* Eye Care & Optical Categories */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-amber-accent">
              Care &amp; Eyewear
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-4 text-sm text-sky-tint/80">
              <ul className="space-y-2">
                <li>
                  <Link to="/eye-care#examinations" className="hover:text-white transition-colors">
                    Eye Check-ups &amp; Diagnosis
                  </Link>
                </li>
                <li>
                  <Link to="/eye-care#consultation" className="hover:text-white transition-colors">
                    Dr. Abhishek Dagar Consultation
                  </Link>
                </li>
                <li>
                  <Link to="/eye-care#treatment" className="hover:text-white transition-colors">
                    Medical Treatment &amp; Surgery
                  </Link>
                </li>
                <li>
                  <Link to="/eye-camps" className="hover:text-white transition-colors">
                    Eye Camps &amp; Mobile Clinic
                  </Link>
                </li>
              </ul>
              <div className="pt-2 border-t border-white/10 flex flex-wrap gap-x-4 gap-y-1.5 text-xs">
                <Link to="/optical-store?category=Eyeglasses" className="hover:text-white">
                  Eyeglasses
                </Link>
                <Link to="/optical-store?category=Sunglasses" className="hover:text-white">
                  Sunglasses
                </Link>
                <Link to="/optical-store?category=Contact%20Lenses" className="hover:text-white">
                  Contact Lenses
                </Link>
                <Link to="/optical-store?category=Optical%20Lenses" className="hover:text-white">
                  Optical Lenses
                </Link>
              </div>
            </div>
          </div>

          {/* Clinic Contact Details */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-amber-accent">
              Clinic Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-sky-tint/85">
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 mt-0.5 shrink-0 text-amber-accent" aria-hidden="true" />
                <div className="space-y-1">
                  {SITE_CONFIG.contact.phones.map((phone) => (
                    <div key={phone.href}>
                      <a href={phone.href} className="hover:text-white transition-colors font-medium">
                        {phone.display}
                      </a>
                      <span className="block text-xs text-sky-tint/65">{phone.label}</span>
                    </div>
                  ))}
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-sky-tint/70" aria-hidden="true" />
                <span className="text-xs leading-relaxed text-sky-tint/75">
                  {SITE_CONFIG.contact.addressPlaceholder}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 mt-0.5 shrink-0 text-sky-tint/70" aria-hidden="true" />
                <span className="text-xs text-sky-tint/75">
                  {SITE_CONFIG.contact.emailPlaceholder}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="h-4 w-4 mt-0.5 shrink-0 text-sky-tint/70" aria-hidden="true" />
                <span className="text-xs text-sky-tint/75">
                  {SITE_CONFIG.contact.hoursPlaceholder}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/15 pt-8 text-xs text-sky-tint/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} Lunar Shades × Shantushti Eye Centre. All rights reserved. Tagline: See Better.
            Live Brighter.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            {SITE_CONFIG.contact.socialLinks.map((social) => (
              <span key={social.label} className="text-sky-tint/60" title="Social handle placeholder">
                {social.label} (Placeholder)
              </span>
            ))}
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
