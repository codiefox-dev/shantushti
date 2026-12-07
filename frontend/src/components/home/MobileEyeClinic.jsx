import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Clock } from 'lucide-react';
import Reveal from '../common/Reveal';

export default function MobileEyeClinic() {
  return (
    <section className="bg-sky-tint/55 py-16 sm:py-24 border-b border-sky-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Large Van Visual */}
          <Reveal className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-editorial border border-sky-border bg-white shadow-editorial">
              <img
                src="/images/mobile-eye-clinic.svg"
                alt="Lunar Shades and Shantushti Eye Centre Mobile Eye Clinic concept van"
                loading="lazy"
                className="w-full h-auto object-cover"
              />
            </div>
          </Reveal>

          {/* Supporting Narrative & Camp Enquiry CTA */}
          <Reveal delay={0.1} className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-amber-accent px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-navy">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              Coming Soon
            </div>

            <h2 className="font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              Quality Eye Care, Closer to You.
            </h2>

            <p className="text-base leading-relaxed text-ink-secondary">
              The upcoming Mobile Eye Clinic is an outreach initiative by Lunar Shades and
              Shantushti Eye Centre designed to bring preliminary eye-care awareness and vision
              screening directly to neighbourhoods, schools, and workplaces.
            </p>

            <div className="rounded-2xl border border-sky-border bg-white p-5 space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-wider text-royal">
                Planned Capabilities
              </p>
              <ul className="space-y-2 text-sm text-ink">
                <li className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-royal" />
                  Preliminary community vision screening &amp; awareness
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-royal" />
                  Eyewear guidance &amp; optical support
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-royal" />
                  Direct referral to Shantushti Eye Centre for medical care
                </li>
              </ul>
              <p className="pt-1 text-xs text-ink-muted">
                Note: The mobile clinic unit is currently in preparation and not yet operational.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                to="/eye-camps#camp-enquiry"
                className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-royal"
              >
                <Building2 className="h-4 w-4" aria-hidden="true" />
                Enquire for Your Organisation
              </Link>
              <Link
                to="/eye-camps"
                className="inline-flex items-center gap-1.5 px-3 py-3 text-sm font-semibold text-royal hover:text-navy"
              >
                About Eye Camps
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
