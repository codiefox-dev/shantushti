import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Megaphone, ScanEye, ArrowRightLeft, Stethoscope, Glasses } from 'lucide-react';
import Reveal from '../common/Reveal';
import { SITE_CONFIG } from '../../data/siteConfig';

const STEP_ICONS = [Megaphone, ScanEye, ArrowRightLeft, Stethoscope, Glasses];

export default function PatientJourney() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const steps = SITE_CONFIG.patientJourney;

  return (
    <section className="bg-navy py-16 sm:py-24 text-white overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-amber-accent">
                How The Partnership Works
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                The Complete Patient Journey.
              </h2>
              <p className="mt-3 text-sm sm:text-base text-sky-tint/80 leading-relaxed">
                From initial awareness and community screening to medical diagnosis and precision
                eyewear, every step is connected.
              </p>
            </div>
            <p className="text-xs text-sky-tint/70">
              Select a stage below to inspect the referral pathway.
            </p>
          </div>
        </Reveal>

        {/* Desktop Horizontal Connected Timeline */}
        <div className="mt-14 hidden lg:block">
          <div className="relative">
            {/* Connecting Line */}
            <div className="absolute top-8 left-10 right-10 h-0.5 bg-white/15" aria-hidden="true" />
            <motion.div
              className="absolute top-8 left-10 h-0.5 bg-amber-accent"
              initial={false}
              animate={{
                width: `${(activeIndex / (steps.length - 1)) * 88}%`,
              }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.35, ease: 'easeOut' }}
              aria-hidden="true"
            />

            <div className="relative grid grid-cols-5 gap-5">
              {steps.map((item, idx) => {
                const Icon = STEP_ICONS[idx];
                const isActive = idx === activeIndex;
                const isPassed = idx <= activeIndex;

                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    onMouseEnter={() => setActiveIndex(idx)}
                    className="group text-left focus-visible:outline-amber-accent rounded-2xl"
                  >
                    <div
                      className={`relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl border transition-all duration-200 ${
                        isActive
                          ? 'bg-amber-accent text-navy border-amber-accent shadow-editorial scale-105'
                          : isPassed
                          ? 'bg-royal text-white border-royal'
                          : 'bg-navy-soft text-sky-tint border-white/20 group-hover:border-white/50'
                      }`}
                    >
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>

                    <div
                      className={`mt-6 rounded-2xl border p-5 transition-all duration-200 ${
                        isActive
                          ? 'bg-white text-ink border-white shadow-editorial'
                          : 'bg-white/[0.04] text-white border-white/10 hover:bg-white/[0.08]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={`font-display text-xs font-bold tracking-wider ${
                            isActive ? 'text-royal' : 'text-amber-accent'
                          }`}
                        >
                          STEP {item.step}
                        </span>
                        <span
                          className={`text-[11px] font-medium ${
                            isActive ? 'text-ink-muted' : 'text-sky-tint/65'
                          }`}
                        >
                          {item.owner}
                        </span>
                      </div>
                      <h3
                        className={`mt-2 font-display text-lg font-bold ${
                          isActive ? 'text-navy' : 'text-white'
                        }`}
                      >
                        {item.title}
                      </h3>
                      <p
                        className={`mt-2 text-xs leading-relaxed ${
                          isActive ? 'text-ink-secondary' : 'text-sky-tint/75'
                        }`}
                      >
                        {item.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mobile & Tablet Vertical Timeline */}
        <div className="mt-10 space-y-5 lg:hidden">
          {steps.map((item, idx) => {
            const Icon = STEP_ICONS[idx];
            return (
              <Reveal key={item.step} delay={idx * 0.05}>
                <div className="relative flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-royal text-white border border-white/20">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    {idx < steps.length - 1 && (
                      <div className="mt-2 h-full w-px bg-white/20" aria-hidden="true" />
                    )}
                  </div>
                  <div className="flex-1 rounded-2xl border border-white/15 bg-white/[0.05] p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-display text-xs font-bold text-amber-accent">
                        STEP {item.step} · {item.title}
                      </span>
                      <span className="text-[11px] text-sky-tint/70">{item.owner}</span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-sky-tint/85">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
