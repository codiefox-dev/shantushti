import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Reveal from '../common/Reveal';
import { SITE_CONFIG } from '../../data/siteConfig';

const getCategoryTag = (item) => {
  if (item.badge) return item.badge.toUpperCase();
  if (item.id.includes('camp')) return 'OUTREACH';
  if (item.partner.toLowerCase().includes('lunar')) return 'OPTICAL';
  return 'EYE CARE';
};

export default function ServicesSection() {
  const services = SITE_CONFIG.servicesList;
  const topPair = services.slice(0, 2);
  const middleTriplet = services.slice(2, 5);
  const bottomTriplet = services.slice(5, 8);

  return (
    <section id="services" className="bg-white py-16 sm:py-24 border-b border-surface-muted">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-royal">
                What We Do
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
                Our Services
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-ink-secondary">
                From a routine check-up to a complete pair of glasses — and everything medical in
                between.
              </p>
            </div>
            <Link
              to="/eye-care"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-royal hover:text-navy transition-colors"
            >
              Learn more about our eye care
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        {/* Row 1: Two Featured Clinical Services */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {topPair.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.05}>
              <article className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-surface-muted bg-white transition-all duration-200 hover:border-sky-border hover:shadow-card">
                <div>
                  <div className="relative aspect-[16/9] overflow-hidden bg-surface-grey">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute top-4 left-4 rounded-md bg-white/95 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-royal shadow-subtle">
                      {getCategoryTag(item)}
                    </span>
                  </div>
                  <div className="p-6 sm:p-7">
                    <h3 className="font-display text-xl font-bold text-navy">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      {item.description}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6 sm:px-7">
                  <Link
                    to={item.to}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-royal hover:text-navy transition-colors"
                  >
                    Learn More
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Row 2: Three Mixed Medical & Optical Services */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {middleTriplet.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.05}>
              <article className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-surface-muted bg-white transition-all duration-200 hover:border-sky-border hover:shadow-card">
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-surface-grey">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <span className="absolute top-3.5 left-3.5 rounded-md bg-white/95 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-navy shadow-subtle">
                      {getCategoryTag(item)}
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-lg font-bold text-navy">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      {item.description}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6">
                  <Link
                    to={item.to}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-royal hover:text-navy transition-colors"
                  >
                    Learn More
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Row 3: Contact Lenses + Outreach & Mobile Clinic */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {bottomTriplet.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.05}>
              <article className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-surface-muted bg-surface-grey/40 transition-all duration-200 hover:border-sky-border hover:bg-white hover:shadow-card">
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-surface-grey">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <span
                      className={`absolute top-3.5 left-3.5 rounded-md px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider shadow-subtle ${
                        item.badge
                          ? 'bg-amber-accent text-navy'
                          : 'bg-white/95 text-royal'
                      }`}
                    >
                      {getCategoryTag(item)}
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-lg font-bold text-navy">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      {item.description}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6">
                  <Link
                    to={item.to}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-royal hover:text-navy transition-colors"
                  >
                    Learn More
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
