import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Calendar, Eye, Glasses } from 'lucide-react';

export default function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-white">
      <div className="mx-auto max-w-7xl px-4 pt-10 pb-16 sm:px-6 sm:pt-14 sm:pb-24 lg:px-8 lg:pt-16 lg:pb-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Editorial Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-surface-muted bg-surface-grey/70 px-3.5 py-1.5 text-xs font-medium text-ink-secondary">
              <Glasses className="h-3.5 w-3.5 text-navy" aria-hidden="true" />
              <span className="text-ink-muted">×</span>
              <Eye className="h-3.5 w-3.5 text-royal" aria-hidden="true" />
              <span className="font-semibold text-navy">
                Lunar Shades × Shantushti Eye Centre
              </span>
            </div>

            <div className="space-y-4">
              <h1 className="font-display text-4xl font-extrabold tracking-tight text-navy sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
                Your Complete{' '}
                <span className="relative inline-block">
                  Eye Care Partner.
                  <svg
                    viewBox="0 0 320 18"
                    fill="none"
                    aria-hidden="true"
                    className="absolute -bottom-2 left-0 w-full h-3.5 text-amber-accent"
                  >
                    <path
                      d="M3 12 C95 3 220 3 317 11"
                      stroke="currentColor"
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-ink-secondary sm:text-[17px]">
                From advanced eye care to thoughtfully selected eyewear, Lunar Shades and
                Shantushti Eye Centre bring everything together to help you see better and live
                brighter.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link
                to="/contact#appointment"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-royal px-6 py-3 text-sm font-semibold text-white shadow-card transition-all duration-150 hover:bg-navy hover:-translate-y-0.5"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                Book an Appointment
              </Link>
              <Link
                to="/optical-store"
                className="inline-flex items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold text-navy transition-colors hover:bg-surface-grey"
              >
                <Glasses className="h-4 w-4 text-royal" aria-hidden="true" />
                Explore Eyewear
              </Link>
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-ink-muted">
              <span>Quality Eyewear</span>
              <span aria-hidden="true" className="text-surface-muted">|</span>
              <span>Expert Eye Care</span>
              <span aria-hidden="true" className="text-surface-muted">|</span>
              <span>Community Outreach</span>
            </div>
          </motion.div>

          {/* Right Arch-Framed Editorial Composition */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative mx-auto max-w-md lg:max-w-lg lg:ml-auto pb-8 sm:pb-10">
              {/* Arch Lifestyle Visual */}
              <div className="ml-auto w-[84%] overflow-hidden rounded-t-full rounded-b-3xl border border-surface-muted bg-surface-grey shadow-editorial">
                <img
                  src="/images/hero-eyewear.svg"
                  alt="Precision optical eyewear showcase by Lunar Shades"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>

              {/* Floating Top-Right Brand Pill */}
              <div className="hidden sm:inline-flex items-center gap-2 absolute top-6 -right-3 rounded-xl bg-white border border-surface-muted px-3.5 py-2 shadow-card">
                <Glasses className="h-3.5 w-3.5 text-navy" aria-hidden="true" />
                <span className="font-display text-xs font-bold text-navy">Lunar Shades</span>
              </div>

              {/* Overlapping Bottom-Left Clinical Consultation Card */}
              <div className="mt-4 sm:mt-0 sm:absolute sm:bottom-2 sm:left-0 sm:w-[54%] overflow-hidden rounded-2xl border-4 border-white bg-white shadow-editorial">
                <img
                  src="/images/hero-consultation.svg"
                  alt="Ophthalmic diagnostic consultation suite at Shantushti Eye Centre"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>

              {/* Bottom-Right Dark Navy Brand Pill */}
              <div className="hidden sm:inline-flex items-center gap-2 absolute bottom-10 right-2 rounded-full bg-navy px-4 py-2 text-white shadow-editorial">
                <Eye className="h-3.5 w-3.5 text-amber-accent" aria-hidden="true" />
                <span className="font-display text-xs font-semibold">Shantushti Eye Centre</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Subtle Diagonal Transition Edge matching reference */}
      <div
        aria-hidden="true"
        className="h-6 sm:h-10 w-full bg-[#F4F7FB]"
        style={{ clipPath: 'polygon(0 100%, 100% 0, 100% 100%)' }}
      />
    </section>
  );
}
