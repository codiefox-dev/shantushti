import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { PartnershipBrandLockup } from './BrandLogos';

export default function PageLoader() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.sessionStorage.getItem('ls_sec_intro_seen');
  });

  useEffect(() => {
    if (!visible) return undefined;
    const duration = prefersReducedMotion ? 150 : 650;
    const timer = window.setTimeout(() => {
      setVisible(false);
      window.sessionStorage.setItem('ls_sec_intro_seen', '1');
    }, duration);
    return () => window.clearTimeout(timer);
  }, [visible, prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: prefersReducedMotion ? 0.1 : 0.35, ease: 'easeOut' } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white border-b border-sky-border"
          aria-hidden="true"
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="flex flex-col items-center gap-4"
          >
            <PartnershipBrandLockup compact={false} />
            <div className="h-0.5 w-28 overflow-hidden rounded-full bg-sky-tint">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: prefersReducedMotion ? 0.1 : 0.55, ease: 'easeInOut' }}
                className="h-full w-full bg-royal"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
