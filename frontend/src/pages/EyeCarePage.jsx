import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  ChevronDown,
  Eye,
  HeartPulse,
  ShieldCheck,
  Stethoscope,
  UserCheck,
} from 'lucide-react';
import SEO from '../components/common/SEO';
import Reveal from '../components/common/Reveal';
import AppointmentSection from '../components/home/AppointmentSection';
import { ShantushtiLogo } from '../components/common/BrandLogos';
import { SITE_CONFIG } from '../data/siteConfig';

const CLINICAL_PILLARS = [
  {
    id: 'examinations',
    icon: Eye,
    title: 'Eye Examinations',
    subtitle: 'Baseline Assessment & Vision Testing',
    description:
      'Structured visual acuity testing, refraction checks, and clinical ocular screening designed to identify refractive errors and underlying eye health needs early.',
  },
  {
    id: 'consultation',
    icon: Stethoscope,
    title: 'Expert Consultation',
    subtitle: 'Direct Evaluation with Dr. Abhishek Dagar',
    description:
      'Individualised clinical consultations addressing vision changes, eye discomfort, and referrals arising from community screening camps.',
  },
  {
    id: 'treatment',
    icon: HeartPulse,
    title: 'Medical Eye Care & Treatment',
    subtitle: 'Targeted Diagnosis & Ongoing Management',
    description:
      'Medical treatment plans tailored to each patient’s clinical findings, accompanied by structured follow-up visits to monitor recovery.',
  },
  {
    id: 'surgery',
    icon: ShieldCheck,
    title: 'Surgery (Where Required) & Follow-Up',
    subtitle: 'Clinical Continuity from Evaluation to Recovery',
    description:
      'When surgical intervention is clinically indicated, Shantushti Eye Centre coordinates surgical planning, procedure care, and post-operative follow-up.',
  },
];

export default function EyeCarePage() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <>
      <SEO
        title="Eye Care — Shantushti Eye Centre"
        description="Professional eye examinations, medical consultations with Dr. Abhishek Dagar, medical treatment, surgery where required, and follow-up care at Shantushti Eye Centre."
      />

      {/* Editorial Header */}
      <section className="bg-surface-grey border-b border-surface-muted py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-sky-tint border border-sky-border px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-royal">
                Clinical Ophthalmology Partner
              </div>
              <h1 className="font-display text-4xl font-extrabold tracking-tight text-navy sm:text-5xl">
                Shantushti Eye Centre
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
                Providing clinic infrastructure, comprehensive eye examinations, medical diagnosis,
                surgical care where required, and continuous patient follow-up—integrated seamlessly
                with Lunar Shades optical services.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/contact#appointment"
                  className="inline-flex items-center gap-2 rounded-full bg-royal px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-royal-hover"
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  Book an Eye Check-up
                </Link>
                <Link
                  to="/optical-store"
                  className="inline-flex items-center rounded-full border border-navy/20 bg-white px-6 py-3.5 text-sm font-semibold text-navy hover:bg-surface-grey"
                >
                  Explore Eyewear Partner
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-editorial border border-sky-border bg-white shadow-editorial">
                <img
                  src="/images/hero-consultation.svg"
                  alt="Shantushti Eye Centre clinical diagnostic room"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Doctor Profile — Verified Information Only */}
      <section className="bg-white py-16 sm:py-20 border-b border-surface-muted">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="rounded-editorial border border-sky-border bg-sky-tint/45 p-8 sm:p-10 lg:p-12">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-4 flex flex-col items-start gap-4 border-b lg:border-b-0 lg:border-r border-sky-border pb-6 lg:pb-0 lg:pr-8">
                  <ShantushtiLogo />
                  <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-navy border border-sky-border">
                    <UserCheck className="h-3.5 w-3.5 text-royal" aria-hidden="true" />
                    Lead Eye Care Specialist
                  </div>
                </div>

                <div className="lg:col-span-8 space-y-4">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-royal">
                    Medical Leadership
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy">
                    Dr. Abhishek Dagar
                  </h2>
                  <p className="text-sm sm:text-base leading-relaxed text-ink-secondary">
                    Dr. Abhishek Dagar leads clinical care at Shantushti Eye Centre, overseeing eye
                    examinations, patient consultations, clinical diagnosis, medical treatment,
                    surgery where required, and follow-up care. Patients screened at Lunar Shades
                    community eye camps who need medical attention are referred directly for
                    consultation with Dr. Abhishek Dagar.
                  </p>
                  <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-ink-muted">
                    <span>
                      Direct Consultation Phone:{' '}
                      <a
                        href="tel:+919717293827"
                        className="font-semibold text-navy hover:text-royal"
                      >
                        +91 97172 93827
                      </a>
                    </span>
                    <span className="text-ink-muted/60">·</span>
                    <span>Qualifications &amp; registration details can be added when supplied.</span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Clinical Services */}
      <section className="bg-white py-16 sm:py-24 border-b border-surface-muted">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-royal">
                Clinical Scope
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-navy sm:text-4xl">
                From Routine Screening to Surgical Follow-Up.
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {CLINICAL_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.id} delay={idx * 0.05}>
                  <article
                    id={pillar.id}
                    className="h-full rounded-editorial border border-surface-muted bg-surface-grey/45 p-7 sm:p-8 scroll-mt-24"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-royal">
                      {pillar.subtitle}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-bold text-navy">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                      {pillar.description}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-surface-grey py-16 sm:py-20 border-b border-surface-muted">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center mb-10">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-royal">
                Common Questions
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-navy">
                Frequently Asked Questions
              </h2>
            </div>
          </Reveal>

          <div className="space-y-3">
            {SITE_CONFIG.eyeCareFaqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-surface-muted bg-white overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="font-display text-base font-bold text-navy">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-royal transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm leading-relaxed text-ink-secondary border-t border-surface-muted/70 pt-4">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <AppointmentSection />
    </>
  );
}
