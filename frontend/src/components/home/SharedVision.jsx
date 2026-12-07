import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Reveal from '../common/Reveal';

export default function SharedVision() {
  return (
    <section className="bg-surface-grey py-16 sm:py-24 border-b border-surface-muted">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-5 space-y-5">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-royal">
              Our Shared Vision
            </p>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              Better Vision. Better Living.
            </h2>
            <p className="text-base leading-relaxed text-ink-secondary sm:text-lg">
              Our shared vision is to create an accessible and trusted eye-care ecosystem that
              brings quality optical solutions and professional medical care closer to everyone.
            </p>
            <div className="pt-2">
              <Link
                to="/about-us"
                className="inline-flex items-center gap-2 text-sm font-semibold text-royal hover:text-navy transition-colors"
              >
                Read About Our Collaboration
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="overflow-hidden rounded-editorial border border-surface-muted bg-white shadow-editorial">
              <img
                src="/images/clinic-storefront.svg"
                alt="Architectural view of integrated Lunar Shades optical gallery and Shantushti Eye Centre"
                loading="lazy"
                className="w-full h-auto object-cover"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
