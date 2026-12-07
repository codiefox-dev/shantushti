import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, PhoneCall } from 'lucide-react';
import Reveal from '../common/Reveal';

export default function AppointmentSection() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-editorial bg-navy px-6 py-12 text-center sm:px-12 sm:py-16 lg:px-20 shadow-editorial">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-amber-accent">
              Schedule Your Visit
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Your Vision Deserves Attention.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-sky-tint/85 sm:text-lg">
              Take the first step towards better eye health.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <Link
                to="/contact#appointment"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-royal px-8 py-4 text-sm font-semibold text-white transition hover:bg-royal-hover"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                Book an Appointment
              </Link>
              <Link
                to="/contact"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-8 py-4 text-sm font-semibold text-white transition hover:bg-white/15"
              >
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
                Contact Us
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
