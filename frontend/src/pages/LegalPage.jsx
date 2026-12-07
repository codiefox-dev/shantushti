import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/common/SEO';

export default function LegalPage({ type = 'privacy' }) {
  const isPrivacy = type === 'privacy';
  const title = isPrivacy ? 'Privacy Policy' : 'Terms & Conditions';

  return (
    <>
      <SEO title={title} description={`${title} for Lunar Shades × Shantushti Eye Centre.`} />
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-6">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-royal">
            Lunar Shades × Shantushti Eye Centre
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-navy">{title}</h1>

          {isPrivacy ? (
            <div className="space-y-4 text-sm sm:text-base leading-relaxed text-ink-secondary">
              <p>
                Lunar Shades and Shantushti Eye Centre respect your privacy. Information submitted
                through our appointment request, general contact, or community eye-camp enquiry
                forms (such as your name, phone number, preferred appointment date, and optional
                notes) is used solely to coordinate eye-care consultations, optical product
                enquiries, and outreach camp planning.
              </p>
              <p>
                We do not sell or rent visitor contact details to third parties. Clinical records
                and prescriptions are handled directly by Shantushti Eye Centre in accordance with
                standard patient confidentiality practices.
              </p>
              <p className="text-xs text-ink-muted">
                Note: Final clinic legal entity, grievance contact email, and registered address
                should be inserted prior to production launch.
              </p>
            </div>
          ) : (
            <div className="space-y-4 text-sm sm:text-base leading-relaxed text-ink-secondary">
              <p>
                This website provides informational details regarding the collaboration between
                Lunar Shades (optical solutions and community outreach) and Shantushti Eye Centre
                (clinical eye care led by Dr. Abhishek Dagar).
              </p>
              <p>
                Online appointment requests are subject to confirmation by our clinic coordinators.
                Optical items shown in the sample preview represent product categories and do not
                constitute a binding online sale or clinical prescription.
              </p>
              <p>
                Content on this website is intended for general information and scheduling and does
                not replace an in-person clinical eye examination.
              </p>
            </div>
          )}

          <div className="pt-6 border-t border-surface-muted">
            <Link to="/contact" className="text-sm font-semibold text-royal hover:text-navy">
              ← Return to Contact &amp; Appointments
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
