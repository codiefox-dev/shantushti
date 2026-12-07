import React, { useState } from 'react';
import { Glasses, Stethoscope, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const MODES = {
  optical: {
    eyebrow: 'Lunar Shades Contribution',
    title: 'Curated Eyewear & Community Reach',
    summary:
      'Lunar Shades brings modern spectacles, sunglasses, contact lenses, and optical lenses—while driving awareness campaigns and screening camps that guide individuals to clinical care.',
    points: [
      'Spectacles, sunglasses, contact lenses & optical lenses',
      'Optical stock supply & fitting support',
      'Community awareness & screening camp outreach',
      'Direct referral of clinical cases to Shantushti Eye Centre',
    ],
    ctaLabel: 'Explore Optical Store',
    ctaTo: '/optical-store',
  },
  unified: {
    eyebrow: 'Two Specialities. One Vision.',
    title: 'Connected From First Screening to Clear Vision',
    summary:
      'Rather than treating optical retail and clinical ophthalmology as separate errands, Lunar Shades and Shantushti Eye Centre operate as a seamless patient-first continuum.',
    points: [
      'Community discovery & preliminary eye screening',
      'Medical evaluation & diagnosis by Dr. Abhishek Dagar',
      'Evidence-based treatment, surgery if needed & follow-up',
      'Precision eyewear dispensed against verified clinical prescriptions',
    ],
    ctaLabel: 'Book Integrated Visit',
    ctaTo: '/contact#appointment',
  },
  clinical: {
    eyebrow: 'Shantushti Eye Centre Contribution',
    title: 'Clinical Precision Under Dr. Abhishek Dagar',
    summary:
      'Shantushti Eye Centre provides the medical infrastructure, diagnostic evaluations, medical management, surgical care where required, and ongoing patient follow-up.',
    points: [
      'Clinic setup, diagnostic tools & medical infrastructure',
      'Comprehensive eye check-ups & expert consultations',
      'Medical treatment & surgery where clinically indicated',
      'Dedicated post-treatment monitoring & follow-up care',
    ],
    ctaLabel: 'Explore Eye Care Services',
    ctaTo: '/eye-care',
  },
};

export default function InteractiveConvergence() {
  const [active, setActive] = useState('unified');
  const current = MODES[active];

  return (
    <div className="rounded-editorial border border-sky-border bg-white p-6 sm:p-8 shadow-card">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between border-b border-surface-muted pb-6">
        <div>
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-royal">
            Interactive Partnership Lens
          </span>
          <h3 className="mt-1 font-display text-2xl font-bold text-navy">
            Two Specialities. One Vision.
          </h3>
        </div>

        <div
          role="tablist"
          aria-label="Explore partnership perspectives"
          className="inline-flex flex-wrap rounded-full bg-surface-grey p-1 border border-surface-muted"
        >
          <button
            type="button"
            role="tab"
            aria-selected={active === 'optical'}
            onClick={() => setActive('optical')}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all ${
              active === 'optical'
                ? 'bg-navy text-white shadow-subtle'
                : 'text-ink-secondary hover:text-navy'
            }`}
          >
            <Glasses className="h-4 w-4" aria-hidden="true" />
            Lunar Shades
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={active === 'unified'}
            onClick={() => setActive('unified')}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all ${
              active === 'unified'
                ? 'bg-royal text-white shadow-subtle'
                : 'text-ink-secondary hover:text-navy'
            }`}
          >
            Unified Care
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={active === 'clinical'}
            onClick={() => setActive('clinical')}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all ${
              active === 'clinical'
                ? 'bg-navy text-white shadow-subtle'
                : 'text-ink-secondary hover:text-navy'
            }`}
          >
            <Stethoscope className="h-4 w-4" aria-hidden="true" />
            Shantushti Eye Centre
          </button>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-royal">
            {current.eyebrow}
          </p>
          <h4 className="font-display text-xl sm:text-2xl font-bold text-navy">
            {current.title}
          </h4>
          <p className="text-sm sm:text-base leading-relaxed text-ink-secondary">
            {current.summary}
          </p>
          <Link
            to={current.ctaTo}
            className="inline-flex items-center gap-2 pt-1 text-sm font-semibold text-royal hover:text-navy transition-colors"
          >
            {current.ctaLabel}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="lg:col-span-6">
          <div className="rounded-2xl bg-sky-tint/70 border border-sky-border p-5 sm:p-6">
            {/* Visual Convergence Indicator */}
            <div className="mb-5 flex items-center justify-between gap-3">
              <div
                className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold transition-all ${
                  active === 'optical' || active === 'unified'
                    ? 'bg-navy text-white'
                    : 'bg-white text-ink-muted border border-surface-muted'
                }`}
              >
                <span>Lunar Shades</span>
              </div>
              <div className="flex-1 flex items-center">
                <div
                  className={`h-0.5 flex-1 transition-colors ${
                    active === 'optical' || active === 'unified' ? 'bg-royal' : 'bg-surface-muted'
                  }`}
                />
                <span className="mx-2 flex h-7 w-7 items-center justify-center rounded-full bg-amber-accent text-xs font-bold text-navy">
                  ×
                </span>
                <div
                  className={`h-0.5 flex-1 transition-colors ${
                    active === 'clinical' || active === 'unified' ? 'bg-royal' : 'bg-surface-muted'
                  }`}
                />
              </div>
              <div
                className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold transition-all ${
                  active === 'clinical' || active === 'unified'
                    ? 'bg-navy text-white'
                    : 'bg-white text-ink-muted border border-surface-muted'
                }`}
              >
                <span>Shantushti</span>
              </div>
            </div>

            <ul className="space-y-2.5">
              {current.points.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm text-ink leading-snug bg-white/80 rounded-xl px-3.5 py-2.5 border border-white"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-royal" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
