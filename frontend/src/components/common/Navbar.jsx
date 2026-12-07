import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X, Calendar, Phone } from 'lucide-react';
import { PartnershipBrandLockup } from './BrandLogos';
import { SITE_CONFIG } from '../../data/siteConfig';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-surface-muted shadow-subtle'
          : 'bg-white border-b border-surface-muted/80'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:gap-8 lg:px-8">
        <div className="flex shrink-0 items-center justify-start">
          <Link
            to="/"
            aria-label="Lunar Shades and Shantushti Eye Centre Home"
            className="shrink-0 rounded-lg py-0.5 focus-visible:outline-royal"
          >
            <PartnershipBrandLockup compact={false} inline />
          </Link>
        </div>

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center justify-center gap-5 xl:gap-7"
        >
          {SITE_CONFIG.navigation.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative whitespace-nowrap py-2 text-[13px] font-medium transition-colors duration-150 ${
                  isActive ? 'text-navy font-semibold' : 'text-ink-secondary hover:text-navy'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{
                        type: 'spring',
                        stiffness: 420,
                        damping: 34,
                        duration: prefersReducedMotion ? 0 : undefined,
                      }}
                      className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-royal"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex shrink-0 items-center justify-end gap-4">
          <a
            href="tel:+919355541103"
            className="hidden xl:inline-flex whitespace-nowrap items-center gap-1.5 text-xs font-medium text-ink-secondary hover:text-navy transition-colors"
          >
            <Phone className="h-3.5 w-3.5 text-royal" aria-hidden="true" />
            <span>+91 93555 41103</span>
          </a>
          <Link
            to="/contact#appointment"
            className="inline-flex whitespace-nowrap items-center gap-2 rounded-lg bg-royal px-4 py-2 text-xs font-semibold text-white shadow-subtle transition-all duration-150 hover:bg-navy"
          >
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            Book Appointment
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex items-center justify-center rounded-lg border border-surface-muted p-2 text-navy hover:bg-surface-grey lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence initial={false}>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-surface-muted bg-white lg:hidden"
          >
            <div className="mx-auto max-w-md px-4 pb-6 pt-4">
              <nav
                aria-label="Mobile Navigation"
                className="flex flex-col items-center gap-1.5 text-center"
              >
                {SITE_CONFIG.navigation.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `w-full rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                        isActive
                          ? 'bg-sky-tint text-navy font-semibold'
                          : 'text-ink-secondary hover:bg-surface-grey hover:text-navy'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>
              <div className="mt-4 pt-4 border-t border-surface-muted space-y-3">
                <a
                  href="tel:+919355541103"
                  className="flex w-full items-center justify-center gap-2 text-xs font-medium text-ink-secondary"
                >
                  <Phone className="h-3.5 w-3.5 text-royal" aria-hidden="true" />
                  +91 93555 41103
                </a>
                <Link
                  to="/contact#appointment"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-royal px-5 py-3 text-sm font-semibold text-white hover:bg-navy"
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  Book Appointment
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
