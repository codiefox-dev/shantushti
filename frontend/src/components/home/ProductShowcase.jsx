import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import Reveal from '../common/Reveal';
import { SITE_CONFIG, buildWhatsAppUrl } from '../../data/siteConfig';

const CATEGORIES = ['All', 'Eyeglasses', 'Sunglasses', 'Contact Lenses', 'Optical Lenses'];

export default function ProductShowcase() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProducts = SITE_CONFIG.sampleProducts.filter((product) =>
    selectedCategory === 'All' ? product.featured : product.category === selectedCategory
  );

  return (
    <section className="bg-white py-16 sm:py-24 border-b border-surface-muted">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-royal">
                Lunar Shades Optical Preview
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
                Featured Eyewear &amp; Optical Solutions.
              </h2>
              <p className="mt-3 text-sm sm:text-base text-ink-secondary">
                Representative sample collection showing Lunar Shades frame categories. Final
                availability, lens fittings, and pricing are confirmed upon enquiry.
              </p>
            </div>

            <Link
              to="/optical-store"
              className="inline-flex items-center gap-2 self-start rounded-full border border-navy/20 px-5 py-2.5 text-sm font-semibold text-navy transition hover:bg-surface-grey"
            >
              View Full Collection
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter featured eyewear by category"
          className="flex flex-wrap gap-2"
        >
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category}
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all ${
                selectedCategory === category
                  ? 'bg-navy text-white shadow-subtle'
                  : 'bg-surface-grey text-ink-secondary hover:bg-sky-tint hover:text-navy'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Luxury Minimal Product Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.slice(0, 6).map((product, idx) => (
            <Reveal key={product.slug} delay={idx * 0.04}>
              <article className="group flex h-full flex-col justify-between rounded-editorial border border-surface-muted bg-white overflow-hidden transition-all duration-200 hover:border-sky-border hover:shadow-card">
                <div>
                  <div className="relative aspect-[4/3] overflow-hidden bg-surface-grey">
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <span className="absolute top-4 left-4 rounded-full bg-white/95 border border-surface-muted px-3 py-1 text-[11px] font-semibold text-navy">
                      {product.collectionTag}
                    </span>
                  </div>

                  <div className="p-6">
                    <p className="text-xs font-semibold uppercase tracking-wider text-royal">
                      {product.category}
                    </p>
                    <h3 className="mt-1.5 font-display text-lg font-bold text-navy">
                      {product.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      {product.shortDescription}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-surface-muted px-6 py-4 bg-surface-grey/40">
                  <Link
                    to={`/optical-store?category=${encodeURIComponent(product.category)}&item=${encodeURIComponent(product.slug)}`}
                    className="text-xs font-semibold text-navy hover:text-royal transition-colors"
                  >
                    View Details
                  </Link>
                  <a
                    href={buildWhatsAppUrl(
                      `Hello Lunar Shades, I would like to enquire about ${product.name} (${product.category}).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-royal px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-royal-hover transition-colors"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    Enquire on WhatsApp
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
