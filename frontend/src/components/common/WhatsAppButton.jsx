import React from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../../data/siteConfig';

export default function WhatsAppButton() {
  const url = buildWhatsAppUrl(
    'Hello Lunar Shades × Shantushti Eye Centre, I would like to enquire about an eye check-up or eyewear.'
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Enquire on WhatsApp"
      className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2.5 rounded-full bg-navy px-4 py-3 text-sm font-semibold text-white shadow-editorial border border-white/15 transition-all duration-200 hover:bg-royal hover:-translate-y-0.5 focus-visible:outline-royal"
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#25D366] text-white">
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
      </span>
      <span className="hidden sm:inline">WhatsApp Enquiry</span>
    </a>
  );
}
