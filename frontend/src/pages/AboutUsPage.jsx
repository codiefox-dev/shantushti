import React from 'react';
import { CheckCircle2, Compass, Layers, Target } from 'lucide-react';
import SEO from '../components/common/SEO';
import Reveal from '../components/common/Reveal';
import InteractiveConvergence from '../components/common/InteractiveConvergence';
import AppointmentSection from '../components/home/AppointmentSection';
import { SITE_CONFIG } from '../data/siteConfig';

const FUTURE_OBJECTIVES = [
  {
    title: 'Expand Optical Retail Chain',
    description:
      'Establish and expand a trusted optical retail presence operating alongside Shantushti Eye Centre.',
  },
  {
    title: 'Open Outlets Across Key Locations',
    description:
      'Bring integrated optical care and medical referral access to additional communities and neighbourhoods.',
  },
  {
    title: 'Wider Community Outreach',
    description:
      'Scale eye-care camps, local partnerships with schools and workplaces, and the upcoming Mobile Eye Clinic.',
  },
  {
    title: 'Introduce Advanced Eye-Care Services',
    description:
      'Continue elevating diagnostic and optical capabilities with modern clinical and eyewear technology.',
  },
];

export default function AboutUsPage() {
  const { lunarShades, shantushti } = SITE_CONFIG.brands;

  return (
    <>
      <SEO
        title="About Us"
        description="Learn how Lunar Shades and Shantushti Eye Centre collaborate to deliver integrated eye care, quality optical solutions, and wider community vision outreach."
      />

      {/* Editorial Hero */}
      <section className="bg-surface-grey border-b border-surface-muted py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl space-y-5 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-royal">
              Our Partnership Story
            </p>
            <h1 className="font-display text-4xl font-extrabold tracking-tight text-navy sm:text-5xl">
              Two Specialities. One Shared Commitment to Better Vision.
            </h1>
            <p className="text-base leading-relaxed text-ink-secondary sm:text-lg">
              Lunar Shades and Shantushti Eye Centre joined forces around a simple observation:
              patients deserve a seamless journey between medical eye care and quality eyewear—and
              communities benefit when both work together.
            </p>
          </div>
        </div>
      </section>

      {/* Why the Collaboration Exists & Storefront */}
      <section className="bg-white py-16 sm:py-20 border-b border-surface-muted">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-royal">
              <Layers className="h-4 w-4" aria-hidden="true" />
              Why This Collaboration Exists
            </div>
            <h2 className="font-display text-3xl font-extrabold text-navy">
              Bridging Optical Access &amp; Medical Trust.
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-ink-secondary">
              In traditional eye care, optical stores and eye clinics operate separately—leaving
              customers unsure where to seek screening, medical evaluation, or accurate lens
              dispensing. By integrating Lunar Shades with Shantushti Eye Centre, every touchpoint
              leads to trusted care.
            </p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 pt-2">
              <div className="rounded-2xl border border-surface-muted bg-surface-grey/60 p-5">
                <h3 className="font-display text-base font-bold text-navy">Lunar Shades</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                  Contributes eyewear inventory (spectacles, sunglasses, contact lenses, optical
                  lenses), brand promotion, community camps, and patient referrals.
                </p>
              </div>
              <div className="rounded-2xl border border-sky-border bg-sky-tint/50 p-5">
                <h3 className="font-display text-base font-bold text-navy">
                  Shantushti Eye Centre
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                  Contributes clinic infrastructure, consultations with Dr. Abhishek Dagar,
                  diagnosis, medical treatment, surgery if required, and follow-up care.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="overflow-hidden rounded-editorial border border-surface-muted bg-white shadow-editorial">
              <img
                src="/images/clinic-storefront.svg"
                alt="Integrated Shantushti Eye Centre and Lunar Shades storefront"
                loading="lazy"
                className="w-full h-auto object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Interactive Convergence */}
      <section className="bg-surface-grey py-16 sm:py-20 border-b border-surface-muted">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <InteractiveConvergence />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-editorial border border-surface-muted bg-white p-7">
              <h3 className="font-display text-xl font-bold text-navy">
                What {lunarShades.name} Contributes
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-ink-secondary">
                {lunarShades.services.map((s) => (
                  <li key={s} className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-royal shrink-0" aria-hidden="true" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-editorial border border-surface-muted bg-white p-7">
              <h3 className="font-display text-xl font-bold text-navy">
                What {shantushti.name} Handles
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-ink-secondary">
                {shantushti.services.map((s) => (
                  <li key={s} className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-royal shrink-0" aria-hidden="true" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Shared Mission & Future Objectives */}
      <section className="bg-white py-16 sm:py-24 border-b border-surface-muted">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <Reveal>
            <div className="max-w-3xl space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-royal">
                <Target className="h-4 w-4" aria-hidden="true" />
                Shared Mission &amp; Future Objectives
              </div>
              <h2 className="font-display text-3xl font-extrabold text-navy sm:text-4xl">
                Growing Together for a Healthier Community.
              </h2>
              <p className="text-base text-ink-secondary leading-relaxed">
                Our long-term objective is to build a trusted eye-care ecosystem and optical chain
                under Shantushti Eye Centre that combines quality eyewear with dependable medical
                excellence.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FUTURE_OBJECTIVES.map((obj, idx) => (
              <Reveal key={obj.title} delay={idx * 0.05}>
                <div className="h-full rounded-editorial border border-surface-muted bg-surface-grey/50 p-6">
                  <Compass className="h-6 w-6 text-royal" aria-hidden="true" />
                  <h3 className="mt-4 font-display text-lg font-bold text-navy">{obj.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {obj.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <AppointmentSection />
    </>
  );
}
