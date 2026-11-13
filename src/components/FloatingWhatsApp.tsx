import React from 'react';
import { WhatsAppLogo } from './SocialIcons';
import { useKallpa } from '../context/KallpaContext';

export const FloatingWhatsApp: React.FC = () => {
  const { lang, buildWhatsAppUrl } = useKallpa();

  const msg =
    lang === 'es'
      ? 'Hola Concierge Kallpa, deseo consultar disponibilidad y cotización privada para una estadía en las Biósferas de Machu Picchu.'
      : 'Hello Kallpa Concierge, I would like to inquire about availability and private rates for a stay in the Machu Picchu Biospheres.';

  const url = buildWhatsAppUrl(msg);

  return (
    <aside aria-label={lang === 'es' ? 'Atención por WhatsApp' : 'WhatsApp Concierge'} className="fixed bottom-6 right-6 z-40">
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={lang === 'es' ? 'Contactar a Concierge por WhatsApp' : 'Contact Concierge on WhatsApp'}
        className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300"
      >
        <WhatsAppLogo variant="white" className="w-7 h-7 text-white" />
        
        {/* Subtle tooltip on hover */}
        <span className="pointer-events-none absolute right-16 top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-lg bg-[#0B1118]/95 border border-white/10 text-white text-[11px] font-mono tracking-wide whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow-xl">
          {lang === 'es' ? 'Concierge WhatsApp 24/7' : '24/7 WhatsApp Concierge'}
        </span>
      </a>
    </aside>
  );
};
