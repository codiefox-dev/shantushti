import React, { useState } from 'react';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  HeartHandshake,
  ScanEye,
  Users,
} from 'lucide-react';
import SEO from '../components/common/SEO';
import Reveal from '../components/common/Reveal';
import { api } from '../utils/api';

const INITIAL_CAMP_FORM = {
  organisationName: '',
  contactPerson: '',
  phone: '',
  email: '',
  organisationType: 'Corporate / Workplace',
  preferredMonth: '',
  estimatedParticipants: '',
  location: '',
  notes: '',
};

export default function EyeCampsPage() {
  const [form, setForm] = useState(INITIAL_CAMP_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setStatusMessage(null);

    if (form.organisationName.trim().length < 2 || form.contactPerson.trim().length < 2) {
      setErrorMessage('Please enter both your organisation name and contact person.');
      return;
    }
    if (form.phone.replace(/\D/g, '').length < 10) {
      setErrorMessage('Please enter a valid 10-digit phone number.');
      return;
    }
    if (form.location.trim().length < 2) {
      setErrorMessage('Please enter the proposed camp city or locality.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await api.submitCampEnquiry(form);
      setStatusMessage(
        response.message || 'Thank you! Your community eye-camp enquiry has been recorded.'
      );
      setForm(INITIAL_CAMP_FORM);
    } catch (err) {
      setErrorMessage(err.message || 'Unable to submit enquiry right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SEO
        title="Eye Camps & Community Outreach"
        description="Community vision screening camps, eye-health awareness programmes, direct clinical referrals to Shantushti Eye Centre, and upcoming Mobile Eye Clinic initiatives."
      />

      {/* Hero */}
      <section className="bg-surface-grey border-b border-surface-muted py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-sky-tint border border-sky-border px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-royal">
                Community Health &amp; Outreach
              </span>
              <h1 className="font-display text-4xl font-extrabold tracking-tight text-navy sm:text-5xl">
                Eye Camps &amp; Vision Screening Outreach.
              </h1>
              <p className="text-base leading-relaxed text-ink-secondary sm:text-lg">
                Lunar Shades and Shantushti Eye Centre partner with schools, workplaces, residential
                societies, and community groups to make preliminary vision screening and eye-health
                awareness accessible to more people.
              </p>
              <a
                href="#camp-enquiry"
                className="inline-flex items-center gap-2 rounded-full bg-royal px-7 py-3.5 text-sm font-semibold text-white hover:bg-royal-hover transition"
              >
                Host an Eye Camp
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-editorial border border-surface-muted bg-white shadow-editorial">
                <img
                  src="/images/service-eye-camp.svg"
                  alt="Community eye screening camp canopy and vision testing chart"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Outreach Pillars */}
      <section className="bg-white py-16 sm:py-20 border-b border-surface-muted">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <Reveal>
              <article className="h-full rounded-editorial border border-surface-muted bg-surface-grey/50 p-7">
                <ScanEye className="h-7 w-7 text-royal" aria-hidden="true" />
                <h2 className="mt-4 font-display text-xl font-bold text-navy">
                  Community Eye Screening
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  Structured vision checks that help detect refractive errors and early signs of eye
                  conditions in local communities.
                </p>
              </article>
            </Reveal>

            <Reveal delay={0.05}>
              <article className="h-full rounded-editorial border border-surface-muted bg-surface-grey/50 p-7">
                <Users className="h-7 w-7 text-royal" aria-hidden="true" />
                <h2 className="mt-4 font-display text-xl font-bold text-navy">
                  Awareness Programmes
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  Educational sessions and practical vision-care guidance for students, employees,
                  and senior citizens led by the Lunar Shades outreach team.
                </p>
              </article>
            </Reveal>

            <Reveal delay={0.1}>
              <article className="h-full rounded-editorial border border-surface-muted bg-surface-grey/50 p-7">
                <HeartHandshake className="h-7 w-7 text-royal" aria-hidden="true" />
                <h2 className="mt-4 font-display text-xl font-bold text-navy">
                  Direct Medical Referral
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  Any participant requiring comprehensive diagnosis, treatment, or surgery is
                  referred directly to Dr. Abhishek Dagar at Shantushti Eye Centre.
                </p>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mobile Eye Clinic (Coming Soon) */}
      <section id="mobile-clinic" className="bg-sky-tint/55 py-16 sm:py-20 border-b border-sky-border scroll-mt-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-editorial border border-sky-border bg-white shadow-editorial">
              <img
                src="/images/mobile-eye-clinic.svg"
                alt="Mobile Eye Clinic vehicle concept"
                loading="lazy"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-6 space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full bg-amber-accent px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-navy">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              Coming Soon
            </span>
            <h2 className="font-display text-3xl font-extrabold text-navy">
              Mobile Eye Clinic Initiative
            </h2>
            <p className="text-base leading-relaxed text-ink-secondary">
              Our dedicated Mobile Eye Clinic vehicle is currently in preparation to expand
              doorstep vision screening and optical awareness across wider neighbourhoods. Once
              operational, it will bridge communities with both Lunar Shades optical services and
              Shantushti Eye Centre medical care.
            </p>
            <p className="text-xs text-ink-muted">
              Status: Planned / Coming Soon — currently accepting early organisation enquiries for
              camp scheduling.
            </p>
          </div>
        </div>
      </section>

      {/* Organisation Enquiry Form */}
      <section id="camp-enquiry" className="bg-white py-16 sm:py-24 scroll-mt-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-royal">
              <Building2 className="h-4 w-4" aria-hidden="true" />
              Partner With Us
            </div>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-navy">
              Organisation Eye-Camp Enquiry
            </h2>
            <p className="mt-3 text-sm sm:text-base text-ink-secondary">
              Interested in organising a vision screening camp for your school, office, or
              community group? Share your details below.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-editorial border border-surface-muted bg-surface-grey/45 p-6 sm:p-10 space-y-5"
          >
            {statusMessage && (
              <div
                role="status"
                className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
              >
                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 mt-0.5" />
                <span>{statusMessage}</span>
              </div>
            )}

            {errorMessage && (
              <div
                role="alert"
                className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
              >
                {errorMessage}
              </div>
            )}

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="organisationName" className="block text-xs font-semibold text-navy mb-1.5">
                  Organisation Name *
                </label>
                <input
                  id="organisationName"
                  name="organisationName"
                  type="text"
                  required
                  value={form.organisationName}
                  onChange={handleChange}
                  placeholder="School, company, or society name"
                  className="w-full rounded-xl border border-surface-muted bg-white px-4 py-3 text-sm text-ink focus:border-royal focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="contactPerson" className="block text-xs font-semibold text-navy mb-1.5">
                  Contact Person *
                </label>
                <input
                  id="contactPerson"
                  name="contactPerson"
                  type="text"
                  required
                  value={form.contactPerson}
                  onChange={handleChange}
                  placeholder="Full name"
                  className="w-full rounded-xl border border-surface-muted bg-white px-4 py-3 text-sm text-ink focus:border-royal focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="camp-phone" className="block text-xs font-semibold text-navy mb-1.5">
                  Phone Number *
                </label>
                <input
                  id="camp-phone"
                  name="phone"
                  type="tel"
                  required
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+91 XXXXX XXXXX"
                  className="w-full rounded-xl border border-surface-muted bg-white px-4 py-3 text-sm text-ink focus:border-royal focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="camp-email" className="block text-xs font-semibold text-navy mb-1.5">
                  Email (Optional)
                </label>
                <input
                  id="camp-email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="name@organisation.org"
                  className="w-full rounded-xl border border-surface-muted bg-white px-4 py-3 text-sm text-ink focus:border-royal focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="organisationType" className="block text-xs font-semibold text-navy mb-1.5">
                  Organisation Type
                </label>
                <select
                  id="organisationType"
                  name="organisationType"
                  value={form.organisationType}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-surface-muted bg-white px-4 py-3 text-sm text-ink focus:border-royal focus:outline-none"
                >
                  <option value="Corporate / Workplace">Corporate / Workplace</option>
                  <option value="School / College">School / College</option>
                  <option value="Residential Society">Residential Society</option>
                  <option value="NGO / Community Group">NGO / Community Group</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="location" className="block text-xs font-semibold text-navy mb-1.5">
                  Location / City *
                </label>
                <input
                  id="location"
                  name="location"
                  type="text"
                  required
                  value={form.location}
                  onChange={handleChange}
                  placeholder="Area and city"
                  className="w-full rounded-xl border border-surface-muted bg-white px-4 py-3 text-sm text-ink focus:border-royal focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="preferredMonth" className="block text-xs font-semibold text-navy mb-1.5">
                  Preferred Timeframe
                </label>
                <input
                  id="preferredMonth"
                  name="preferredMonth"
                  type="text"
                  value={form.preferredMonth}
                  onChange={handleChange}
                  placeholder="e.g. Next month / Quarter"
                  className="w-full rounded-xl border border-surface-muted bg-white px-4 py-3 text-sm text-ink focus:border-royal focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="estimatedParticipants" className="block text-xs font-semibold text-navy mb-1.5">
                  Estimated Participants
                </label>
                <input
                  id="estimatedParticipants"
                  name="estimatedParticipants"
                  type="text"
                  value={form.estimatedParticipants}
                  onChange={handleChange}
                  placeholder="e.g. 50 - 150"
                  className="w-full rounded-xl border border-surface-muted bg-white px-4 py-3 text-sm text-ink focus:border-royal focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="camp-notes" className="block text-xs font-semibold text-navy mb-1.5">
                Additional Notes (Optional)
              </label>
              <textarea
                id="camp-notes"
                name="notes"
                rows={4}
                value={form.notes}
                onChange={handleChange}
                placeholder="Share venue details or specific screening goals..."
                className="w-full rounded-xl border border-surface-muted bg-white px-4 py-3 text-sm text-ink focus:border-royal focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-full bg-royal px-8 py-4 text-sm font-semibold text-white transition hover:bg-royal-hover disabled:opacity-60"
            >
              {submitting ? 'Submitting Enquiry...' : 'Submit Camp Enquiry'}
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
