import React from 'react';
import Reveal from '../common/Reveal';
import { SITE_CONFIG } from '../../data/siteConfig';

export default function WhyChooseUs() {
  return (
    <section className="bg-white py-16 sm:py-24 border-b border-surface-muted">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-royal">
              Why Choose Us
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              Built Around Trust, Clarity, and Access.
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 border-t border-surface-muted pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {SITE_CONFIG.whyChooseUs.map((item, idx) => (
            <Reveal key={item.index} delay={idx * 0.06}>
              <div className="space-y-3">
                <span className="inline-block font-display text-sm font-extrabold text-royal">
                  {item.index}
                </span>
                <h3 className="font-display text-xl font-bold text-navy">{item.title}</h3>
                <p className="text-sm leading-relaxed text-ink-secondary">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
