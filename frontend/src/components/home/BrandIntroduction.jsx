import React, { useState } from 'react';
import { Check, Eye, Glasses, ArrowRight, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import Reveal from '../common/Reveal';
import InteractiveConvergence from '../common/InteractiveConvergence';
import { SITE_CONFIG } from '../../data/siteConfig';

export default function BrandIntroduction() {
  const { lunarShades, shantushti } = SITE_CONFIG.brands;
  const [showInteractive, setShowInteractive] = useState(false);

  return (
    <section className="bg-[#F4F7FB] py-14 sm:py-20 border-b border-surface-muted">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <Reveal>
          <div className="max-w-3xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-royal">
              Two Specialities. One Vision.
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              Trusted Eye Care, Complete Solutions.
            </h2>
            <p className="mt-3.5 text-sm leading-relaxed text-ink-secondary sm:text-base">
              Lunar Shades brings premium optical products and community outreach; Shantushti Eye
              Centre brings professional medical care led by{' '}
              <span className="font-semibold text-navy">{shantushti.doctorName}</span>. Together,
              they close the loop between seeing an optician and seeing a doctor — so your eyes are
              looked after end to end.
            </p>
          </div>
        </Reveal>

        {/* Two Brand Cards Joined by Central Circular "×" Connector */}
        <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-[1fr_auto_1fr] lg:items-stretch">
          {/* Left Card: Lunar Shades (Deep Navy) */}
          <Reveal delay={0.05} className="h-full">
            <article className="flex h-full flex-col justify-between rounded-2xl bg-navy p-7 sm:p-8 text-white shadow-editorial">
              <div>
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-amber-accent">
                    <Glasses className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-extrabold tracking-wide text-white uppercase">
                      {lunarShades.name}
                    </h3>
                    <p className="text-xs font-medium text-amber-accent">{lunarShades.subtitle}</p>
                  </div>
                </div>

                <ul className="mt-6 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
                  {lunarShades.services.map((service) => (
                    <li key={service} className="flex items-center gap-2 text-sm text-white/90">
                      <Check
                        className="h-3.5 w-3.5 shrink-0 text-amber-accent"
                        aria-hidden="true"
                      />
                      <span>{service}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 pt-5 border-t border-white/15 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs leading-relaxed text-sky-tint/75 max-w-sm">
                  The optical counter — where most journeys begin, whether upgrading frames or
                  seeking preliminary vision guidance.
                </p>
                <Link
                  to="/optical-store"
                  className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-amber-accent hover:text-white transition-colors"
                >
                  Optical Store
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          </Reveal>

          {/* Center Vertical Divider + Yellow "×" Badge */}
          <div className="hidden lg:flex flex-col items-center justify-center px-1" aria-hidden="true">
            <div className="w-px flex-1 bg-sky-border" />
            <div className="my-3 flex h-9 w-9 items-center justify-center rounded-full bg-amber-accent text-sm font-extrabold text-navy shadow-card">
              ×
            </div>
            <div className="w-px flex-1 bg-sky-border" />
          </div>

          {/* Right Card: Shantushti Eye Centre (Crisp White) */}
          <Reveal delay={0.1} className="h-full">
            <article className="flex h-full flex-col justify-between rounded-2xl border border-surface-muted bg-white p-7 sm:p-8 shadow-card">
              <div>
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-tint text-royal">
                    <Eye className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-extrabold tracking-wide text-navy uppercase">
                      {shantushti.name}
                    </h3>
                    <p className="text-xs font-medium text-royal">
                      {shantushti.subtitle} — {shantushti.doctorName}
                    </p>
                  </div>
                </div>

                <ul className="mt-6 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
                  {shantushti.services.map((service) => (
                    <li key={service} className="flex items-center gap-2 text-sm text-ink">
                      <Check className="h-3.5 w-3.5 shrink-0 text-royal" aria-hidden="true" />
                      <span>{service}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 pt-5 border-t border-surface-muted flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs leading-relaxed text-ink-secondary max-w-sm">
                  The medical side of the partnership — examination, diagnosis, treatment and
                  follow-up, all under one roof.
                </p>
                <Link
                  to="/eye-care"
                  className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-royal hover:text-navy transition-colors"
                >
                  Eye Care
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          </Reveal>
        </div>

        {/* Optional Interactive Partnership Lens Toggle */}
        <div className="pt-2">
          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => setShowInteractive((prev) => !prev)}
              aria-expanded={showInteractive}
              className="inline-flex items-center gap-2 rounded-full border border-sky-border bg-white px-5 py-2 text-xs font-semibold text-navy shadow-subtle transition hover:bg-sky-tint"
            >
              <span>{showInteractive ? 'Hide Interactive Partnership View' : 'Explore How Both Sides Converge'}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 text-royal transition-transform ${
                  showInteractive ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
          </div>
          {showInteractive && (
            <div className="mt-6">
              <InteractiveConvergence />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
