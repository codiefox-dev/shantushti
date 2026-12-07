import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, MessageCircle, X, Info, SlidersHorizontal, Calendar } from 'lucide-react';
import SEO from '../components/common/SEO';
import Reveal from '../components/common/Reveal';
import { LunarShadesLogo } from '../components/common/BrandLogos';
import { SITE_CONFIG, buildWhatsAppUrl } from '../data/siteConfig';
import { api } from '../utils/api';

const CATEGORIES = ['All', 'Eyeglasses', 'Sunglasses', 'Contact Lenses', 'Optical Lenses'];

export default function OpticalStorePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';
  const initialSlug = searchParams.get('item') || '';

  const [products, setProducts] = useState(SITE_CONFIG.sampleProducts);
  const [category, setCategory] = useState(
    CATEGORIES.includes(initialCategory) ? initialCategory : 'All'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    api
      .getProducts()
      .then((res) => {
        if (active && Array.isArray(res.products) && res.products.length > 0) {
          setProducts(res.products);
        }
      })
      .catch(() => {
        // Fallback smoothly to sample configuration if backend is offline
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (initialSlug && products.length > 0) {
      const match = products.find((p) => p.slug === initialSlug);
      if (match) setSelectedProduct(match);
    }
  }, [initialSlug, products]);

  const handleCategoryChange = (nextCat) => {
    setCategory(nextCat);
    const nextParams = new URLSearchParams(searchParams);
    if (nextCat === 'All') {
      nextParams.delete('category');
    } else {
      nextParams.set('category', nextCat);
    }
    setSearchParams(nextParams, { replace: true });
  };

  const filtered = useMemo(() => {
    return products.filter((item) => {
      const matchesCategory = category === 'All' || item.category === category;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.shortDescription.toLowerCase().includes(q) ||
        (item.frameStyle || '').toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [products, category, searchQuery]);

  return (
    <>
      <SEO
        title="Optical Store — Lunar Shades"
        description="Explore sample eyewear categories from Lunar Shades: Eyeglasses, Sunglasses, Contact Lenses, and Optical Lenses with direct WhatsApp enquiry."
      />

      {/* Header */}
      <section className="bg-navy text-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-4 max-w-2xl">
              <LunarShadesLogo variant="light" compact />
              <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                Lunar Shades Optical Store
              </h1>
              <p className="text-base leading-relaxed text-sky-tint/85">
                Curated spectacles, sunglasses, contact lenses, and prescription optical lenses—paired
                with clinical eye testing at Shantushti Eye Centre.
              </p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/[0.06] px-5 py-4 max-w-md text-xs text-sky-tint/85 leading-relaxed">
              <div className="flex items-center gap-2 font-semibold text-amber-accent mb-1">
                <Info className="h-4 w-4" aria-hidden="true" />
                Sample Catalogue Preview
              </div>
              Products displayed below are clearly marked sample items representing Lunar Shades
              categories. Live inventory, pricing, and online checkout can be enabled via the
              backend product catalogue.
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="bg-surface-grey border-b border-surface-muted sticky top-[70px] z-20">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Optical categories">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={category === cat}
                onClick={() => handleCategoryChange(cat)}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all ${
                  category === cat
                    ? 'bg-navy text-white shadow-subtle'
                    : 'bg-white text-ink-secondary border border-surface-muted hover:text-navy'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
              aria-hidden="true"
            />
            <label htmlFor="optical-search" className="sr-only">
              Search optical catalogue
            </label>
            <input
              id="optical-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search styles or categories..."
              className="w-full rounded-full border border-surface-muted bg-white py-2.5 pl-10 pr-4 text-sm text-ink placeholder:text-ink-muted focus:border-royal focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* Catalogue Grid */}
      <section className="bg-white py-12 sm:py-16 min-h-[55vh]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex items-center justify-between text-xs text-ink-muted">
            <span className="inline-flex items-center gap-1.5">
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              Showing {filtered.length} {filtered.length === 1 ? 'item' : 'items'}
              {category !== 'All' ? ` in ${category}` : ''}
            </span>
            {loading && <span>Syncing catalogue...</span>}
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-editorial border border-surface-muted bg-surface-grey p-12 text-center">
              <p className="font-display text-lg font-bold text-navy">No matching sample items</p>
              <p className="mt-2 text-sm text-ink-secondary">
                Try clearing your search filter or selecting another optical category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  handleCategoryChange('All');
                }}
                className="mt-5 rounded-full bg-royal px-5 py-2.5 text-xs font-semibold text-white hover:bg-royal-hover"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((product, idx) => (
                <Reveal key={product.slug} delay={idx * 0.03}>
                  <article className="group flex h-full flex-col justify-between rounded-editorial border border-surface-muted bg-white overflow-hidden transition-all hover:border-sky-border hover:shadow-card">
                    <div>
                      <button
                        type="button"
                        onClick={() => setSelectedProduct(product)}
                        className="relative block w-full aspect-[4/3] overflow-hidden bg-surface-grey text-left"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                        />
                        <span className="absolute top-4 left-4 rounded-full bg-white/95 border border-surface-muted px-3 py-1 text-[11px] font-semibold text-navy">
                          {product.collectionTag || 'Sample Collection'}
                        </span>
                      </button>

                      <div className="p-6">
                        <p className="text-xs font-semibold uppercase tracking-wider text-royal">
                          {product.category}
                        </p>
                        <h2 className="mt-1.5 font-display text-lg font-bold text-navy">
                          {product.name}
                        </h2>
                        <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                          {product.shortDescription}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-3 border-t border-surface-muted bg-surface-grey/40 px-6 py-4">
                      <button
                        type="button"
                        onClick={() => setSelectedProduct(product)}
                        className="text-xs font-semibold text-navy hover:text-royal transition-colors"
                      >
                        Product Details
                      </button>
                      <a
                        href={buildWhatsAppUrl(
                          `Hello Lunar Shades, I would like to enquire about ${product.name} (${product.category}).`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-royal px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-royal-hover"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        Enquire on WhatsApp
                      </a>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}

          {/* Eye Check-up Pairing Banner */}
          <div className="mt-14 rounded-editorial border border-sky-border bg-sky-tint/60 p-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-royal">
                Need an Updated Prescription?
              </p>
              <h3 className="mt-1 font-display text-xl font-bold text-navy">
                Pair Your Eyewear With an Eye Check-up at Shantushti Eye Centre
              </h3>
              <p className="mt-1 text-sm text-ink-secondary">
                Consult Dr. Abhishek Dagar first so your lenses match your exact visual needs.
              </p>
            </div>
            <Link
              to="/contact#appointment"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white hover:bg-royal transition-colors"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              Book Eye Check-up
            </Link>
          </div>
        </div>
      </section>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy/60 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-editorial bg-white shadow-editorial"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProduct(null)}
              aria-label="Close product details"
              className="absolute right-4 top-4 z-10 rounded-full bg-white p-2 text-navy border border-surface-muted hover:bg-surface-grey"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="bg-surface-grey flex items-center justify-center p-6">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-full h-auto rounded-xl object-contain"
                />
              </div>

              <div className="p-7 sm:p-8 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <span className="inline-block rounded-full bg-sky-tint px-3 py-1 text-xs font-semibold text-royal">
                    {selectedProduct.category} · {selectedProduct.collectionTag || 'Sample'}
                  </span>
                  <h2 id="product-modal-title" className="font-display text-2xl font-bold text-navy">
                    {selectedProduct.name}
                  </h2>
                  <p className="text-sm leading-relaxed text-ink-secondary">
                    {selectedProduct.description || selectedProduct.shortDescription}
                  </p>
                  {selectedProduct.frameStyle && (
                    <div className="rounded-xl bg-surface-grey p-3.5 text-xs">
                      <span className="font-semibold text-navy block">Style / Format:</span>
                      <span className="text-ink-secondary">{selectedProduct.frameStyle}</span>
                    </div>
                  )}
                  {selectedProduct.fitNote && (
                    <p className="text-xs text-ink-muted">{selectedProduct.fitNote}</p>
                  )}
                </div>

                <div className="space-y-2.5 pt-2 border-t border-surface-muted">
                  <a
                    href={buildWhatsAppUrl(
                      `Hello Lunar Shades, I am interested in ${selectedProduct.name} (${selectedProduct.category}). Please share availability and optical details.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-royal px-6 py-3 text-sm font-semibold text-white hover:bg-royal-hover"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Enquire on WhatsApp
                  </a>
                  <Link
                    to="/contact#appointment"
                    className="flex w-full items-center justify-center gap-2 rounded-full border border-navy/20 px-6 py-2.5 text-xs font-semibold text-navy hover:bg-surface-grey"
                  >
                    Book Prescription Check-up First
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
