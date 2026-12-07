import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  Calendar,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import SEO from '../components/common/SEO';
import { SITE_CONFIG, buildWhatsAppUrl } from '../data/siteConfig';
import { api } from '../utils/api';

const INITIAL_APPT = {
  name: '',
  phone: '',
  preferredDate: '',
  serviceRequired: SITE_CONFIG.appointmentServices[0],
  message: '',
};

const INITIAL_CONTACT = {
  name: '',
  phone: '',
  email: '',
  subject: 'General Enquiry',
  message: '',
};

export default function ContactPage() {
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('appointment');

  const [apptForm, setApptForm] = useState(INITIAL_APPT);
  const [apptLoading, setApptLoading] = useState(false);
  const [apptSuccess, setApptSuccess] = useState('');
  const [apptError, setApptError] = useState('');

  const [contactForm, setContactForm] = useState(INITIAL_CONTACT);
  const [contactLoading, setContactLoading] = useState(false);
  const [contactSuccess, setContactSuccess] = useState('');
  const [contactError, setContactError] = useState('');

  useEffect(() => {
    if (location.hash === '#appointment') {
      setActiveTab('appointment');
      const el = document.getElementById('appointment');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  }, [location.hash]);

  const todayIso = new Date().toISOString().split('T')[0];

  const handleApptSubmit = async (e) => {
    e.preventDefault();
    setApptError('');
    setApptSuccess('');

    if (apptForm.name.trim().length < 2) {
      setApptError('Please enter your full name.');
      return;
    }
    const phoneDigits = apptForm.phone.replace(/\D/g, '');
    if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      setApptError('Please enter a valid 10-to-15 digit phone number.');
      return;
    }
    if (!apptForm.preferredDate) {
      setApptError('Please select a preferred appointment date.');
      return;
    }

    setApptLoading(true);
    try {
      const res = await api.submitAppointment(apptForm);
      setApptSuccess(
        res.message ||
          'Appointment request received. Our clinic coordinator will contact you to confirm.'
      );
      setApptForm(INITIAL_APPT);
    } catch (err) {
      setApptError(err.message || 'Unable to submit appointment request. Please call us directly.');
    } finally {
      setApptLoading(false);
    }
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setContactError('');
    setContactSuccess('');

    if (contactForm.name.trim().length < 2) {
      setContactError('Please enter your name.');
      return;
    }
    const phoneDigits = contactForm.phone.replace(/\D/g, '');
    if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      setContactError('Please enter a valid phone number.');
      return;
    }
    if (contactForm.message.trim().length < 5) {
      setContactError('Please write a short message so we can assist you.');
      return;
    }

    setContactLoading(true);
    try {
      const res = await api.submitContactEnquiry(contactForm);
      setContactSuccess(res.message || 'Thank you! Your message has been sent.');
      setContactForm(INITIAL_CONTACT);
    } catch (err) {
      setContactError(err.message || 'Unable to send message right now.');
    } finally {
      setContactLoading(false);
    }
  };

  const mapQuery = SITE_CONFIG.contact.mapQuery;

  return (
    <>
      <SEO
        title="Contact & Book Appointment"
        description="Book an eye examination or eyewear consultation with Shantushti Eye Centre (Dr. Abhishek Dagar) and Lunar Shades, or reach us on WhatsApp."
      />

      <section className="bg-surface-grey border-b border-surface-muted py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl space-y-4 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-royal">
              Appointments &amp; Enquiries
            </p>
            <h1 className="font-display text-4xl font-extrabold tracking-tight text-navy sm:text-5xl">
              Book Your Visit or Connect With Us.
            </h1>
            <p className="text-base leading-relaxed text-ink-secondary">
              Schedule an eye check-up with Dr. Abhishek Dagar at Shantushti Eye Centre, or enquire
              about optical frames and lenses from Lunar Shades.
            </p>
          </div>
        </div>
      </section>

      <section id="appointment" className="bg-white py-14 sm:py-20 scroll-mt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Forms Column */}
          <div className="lg:col-span-7">
            <div className="rounded-editorial border border-surface-muted bg-white p-6 sm:p-9 shadow-card">
              <div
                role="tablist"
                aria-label="Choose form type"
                className="mb-7 inline-flex rounded-full bg-surface-grey p-1 border border-surface-muted"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'appointment'}
                  onClick={() => setActiveTab('appointment')}
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold transition ${
                    activeTab === 'appointment'
                      ? 'bg-navy text-white shadow-subtle'
                      : 'text-ink-secondary hover:text-navy'
                  }`}
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  Book Appointment
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'contact'}
                  onClick={() => setActiveTab('contact')}
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold transition ${
                    activeTab === 'contact'
                      ? 'bg-navy text-white shadow-subtle'
                      : 'text-ink-secondary hover:text-navy'
                  }`}
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  General Enquiry
                </button>
              </div>

              {activeTab === 'appointment' ? (
                <form onSubmit={handleApptSubmit} className="space-y-5" noValidate>
                  <div>
                    <h2 className="font-display text-2xl font-bold text-navy">
                      Request an Appointment
                    </h2>
                    <p className="mt-1 text-sm text-ink-secondary">
                      Submit your preferred date and service. Our team will confirm your slot by
                      phone.
                    </p>
                  </div>

                  {apptSuccess && (
                    <div
                      role="status"
                      className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
                    >
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 mt-0.5" />
                      <span>{apptSuccess}</span>
                    </div>
                  )}

                  {apptError && (
                    <div
                      role="alert"
                      className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
                    >
                      {apptError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="appt-name" className="block text-xs font-semibold text-navy mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="appt-name"
                        type="text"
                        required
                        value={apptForm.name}
                        onChange={(e) => setApptForm((p) => ({ ...p, name: e.target.value }))}
                        placeholder="Enter patient name"
                        className="w-full rounded-xl border border-surface-muted bg-surface-grey/50 px-4 py-3 text-sm text-ink focus:bg-white focus:border-royal focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="appt-phone" className="block text-xs font-semibold text-navy mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        id="appt-phone"
                        type="tel"
                        required
                        value={apptForm.phone}
                        onChange={(e) => setApptForm((p) => ({ ...p, phone: e.target.value }))}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full rounded-xl border border-surface-muted bg-surface-grey/50 px-4 py-3 text-sm text-ink focus:bg-white focus:border-royal focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="appt-date" className="block text-xs font-semibold text-navy mb-1.5">
                        Preferred Date *
                      </label>
                      <input
                        id="appt-date"
                        type="date"
                        min={todayIso}
                        required
                        value={apptForm.preferredDate}
                        onChange={(e) =>
                          setApptForm((p) => ({ ...p, preferredDate: e.target.value }))
                        }
                        className="w-full rounded-xl border border-surface-muted bg-surface-grey/50 px-4 py-3 text-sm text-ink focus:bg-white focus:border-royal focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="appt-service" className="block text-xs font-semibold text-navy mb-1.5">
                        Service Required *
                      </label>
                      <select
                        id="appt-service"
                        required
                        value={apptForm.serviceRequired}
                        onChange={(e) =>
                          setApptForm((p) => ({ ...p, serviceRequired: e.target.value }))
                        }
                        className="w-full rounded-xl border border-surface-muted bg-surface-grey/50 px-4 py-3 text-sm text-ink focus:bg-white focus:border-royal focus:outline-none"
                      >
                        {SITE_CONFIG.appointmentServices.map((service) => (
                          <option key={service} value={service}>
                            {service}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="appt-message" className="block text-xs font-semibold text-navy mb-1.5">
                      Optional Message
                    </label>
                    <textarea
                      id="appt-message"
                      rows={4}
                      value={apptForm.message}
                      onChange={(e) => setApptForm((p) => ({ ...p, message: e.target.value }))}
                      placeholder="Share preferred time window, symptoms, or eyewear enquiry notes..."
                      className="w-full rounded-xl border border-surface-muted bg-surface-grey/50 px-4 py-3 text-sm text-ink focus:bg-white focus:border-royal focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={apptLoading}
                    className="w-full rounded-full bg-royal px-8 py-4 text-sm font-semibold text-white transition hover:bg-royal-hover disabled:opacity-60"
                  >
                    {apptLoading ? 'Submitting Request...' : 'Confirm Appointment Request'}
                  </button>
                </form>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-5" noValidate>
                  <div>
                    <h2 className="font-display text-2xl font-bold text-navy">
                      Send a General Enquiry
                    </h2>
                    <p className="mt-1 text-sm text-ink-secondary">
                      Questions about eyewear collections, clinical services, or collaboration? Write
                      to us below.
                    </p>
                  </div>

                  {contactSuccess && (
                    <div
                      role="status"
                      className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
                    >
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 mt-0.5" />
                      <span>{contactSuccess}</span>
                    </div>
                  )}

                  {contactError && (
                    <div
                      role="alert"
                      className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
                    >
                      {contactError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-semibold text-navy mb-1.5">
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={contactForm.name}
                        onChange={(e) => setContactForm((p) => ({ ...p, name: e.target.value }))}
                        placeholder="Full name"
                        className="w-full rounded-xl border border-surface-muted bg-surface-grey/50 px-4 py-3 text-sm text-ink focus:bg-white focus:border-royal focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-phone" className="block text-xs font-semibold text-navy mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        value={contactForm.phone}
                        onChange={(e) => setContactForm((p) => ({ ...p, phone: e.target.value }))}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full rounded-xl border border-surface-muted bg-surface-grey/50 px-4 py-3 text-sm text-ink focus:bg-white focus:border-royal focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-semibold text-navy mb-1.5">
                        Email (Optional)
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={contactForm.email}
                        onChange={(e) => setContactForm((p) => ({ ...p, email: e.target.value }))}
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-surface-muted bg-surface-grey/50 px-4 py-3 text-sm text-ink focus:bg-white focus:border-royal focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-subject" className="block text-xs font-semibold text-navy mb-1.5">
                        Subject
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        value={contactForm.subject}
                        onChange={(e) =>
                          setContactForm((p) => ({ ...p, subject: e.target.value }))
                        }
                        className="w-full rounded-xl border border-surface-muted bg-surface-grey/50 px-4 py-3 text-sm text-ink focus:bg-white focus:border-royal focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-semibold text-navy mb-1.5">
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={contactForm.message}
                      onChange={(e) => setContactForm((p) => ({ ...p, message: e.target.value }))}
                      placeholder="How can we help you?"
                      className="w-full rounded-xl border border-surface-muted bg-surface-grey/50 px-4 py-3 text-sm text-ink focus:bg-white focus:border-royal focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={contactLoading}
                    className="w-full rounded-full bg-navy px-8 py-4 text-sm font-semibold text-white transition hover:bg-royal disabled:opacity-60"
                  >
                    {contactLoading ? 'Sending Message...' : 'Send Message'}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Direct Contact Details & Map Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-editorial border border-sky-border bg-sky-tint/50 p-7 space-y-6">
              <h2 className="font-display text-xl font-bold text-navy">Clinic Contact Details</h2>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-royal shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-1.5">
                    {SITE_CONFIG.contact.phones.map((p) => (
                      <div key={p.href}>
                        <a
                          href={p.href}
                          className="font-semibold text-navy hover:text-royal transition-colors"
                        >
                          {p.display}
                        </a>
                        <span className="block text-xs text-ink-secondary">{p.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-royal shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-navy">Clinic Address</p>
                    <p className="text-xs text-ink-secondary mt-0.5">
                      {SITE_CONFIG.contact.addressPlaceholder}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-royal shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-navy">Email</p>
                    <p className="text-xs text-ink-secondary mt-0.5">
                      {SITE_CONFIG.contact.emailPlaceholder}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-royal shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-navy">Visiting Hours</p>
                    <p className="text-xs text-ink-secondary mt-0.5">
                      {SITE_CONFIG.contact.hoursPlaceholder}
                    </p>
                  </div>
                </div>
              </div>

              <a
                href={buildWhatsAppUrl(
                  'Hello Shantushti Eye Centre × Lunar Shades, I would like to book an appointment or ask a question.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-semibold text-white shadow-subtle transition hover:brightness-95"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Message on WhatsApp
              </a>
            </div>

            {/* Google Maps Integration (Awaiting Verified Address Configuration) */}
            <div className="overflow-hidden rounded-editorial border border-surface-muted bg-surface-grey">
              <div className="border-b border-surface-muted bg-white px-5 py-3.5 flex items-center justify-between">
                <span className="font-display text-sm font-bold text-navy">Clinic Location Map</span>
                <span className="text-[11px] font-medium text-ink-muted">Google Maps Ready</span>
              </div>
              {mapQuery ? (
                <iframe
                  title="Shantushti Eye Centre × Lunar Shades Location"
                  src={`https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`}
                  className="h-64 w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div className="flex h-64 flex-col items-center justify-center p-6 text-center space-y-2">
                  <MapPin className="h-8 w-8 text-royal/60" aria-hidden="true" />
                  <p className="font-display text-sm font-bold text-navy">
                    Verified Clinic Address Pending
                  </p>
                  <p className="max-w-xs text-xs leading-relaxed text-ink-secondary">
                    Set <code className="rounded bg-white px-1.5 py-0.5">VITE_CLINIC_MAP_QUERY</code>{' '}
                    in <code className="rounded bg-white px-1.5 py-0.5">frontend/.env</code> with
                    the verified clinic street address or coordinates to activate the interactive
                    Google Map embed.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
