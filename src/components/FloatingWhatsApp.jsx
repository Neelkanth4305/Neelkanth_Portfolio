import { MessageCircle } from 'lucide-react';
import { portfolioConfig } from '../data/config';

export default function FloatingWhatsApp() {
  const { whatsappNumber, whatsappPrefill } = portfolioConfig.personal;
  const href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappPrefill)}`;

  return (
    <div className="fixed bottom-6 right-6 z-40 flex items-center gap-3">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor
        data-cursor-label="WhatsApp"
        aria-label="Chat on WhatsApp Business"
        className="group relative flex items-center gap-2.5 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 px-4 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(16,185,129,0.45)] transition-transform duration-300 hover:scale-105 focus-visible:outline-none"
      >
        {/* Pulse ring */}
        <span
          className="pointer-events-none absolute inset-0 animate-ping rounded-full bg-emerald-400/40"
          style={{ animationDuration: '2.6s' }}
          aria-hidden="true"
        />
        <MessageCircle className="relative h-5 w-5" aria-hidden="true" />
        <span className="relative hidden sm:inline">WhatsApp</span>
      </a>
    </div>
  );
}
