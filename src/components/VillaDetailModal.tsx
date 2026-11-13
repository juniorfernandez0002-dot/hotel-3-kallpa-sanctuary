import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, Droplets, Mountain, Users, Maximize2, ShieldCheck, ArrowRight, Phone } from 'lucide-react';
import { useKallpa } from '../context/KallpaContext';

export const VillaDetailModal: React.FC = () => {
  const {
    lang,
    formatPrice,
    exchangeRate,
    selectedVilla,
    setSelectedVilla,
    setBookingOpen,
    setTargetVillaId,
    buildWhatsAppUrl,
  } = useKallpa();

  const [activeImageIndex, setActiveImageIndex] = useState(0);

  if (!selectedVilla) return null;

  const images = [selectedVilla.heroImage, ...(selectedVilla.gallery || [])];

  const handleBookThis = () => {
    setTargetVillaId(selectedVilla.id);
    setSelectedVilla(null);
    setBookingOpen(true);
  };

  const handleWhatsAppInquiry = () => {
    const villaTitle = lang === 'es' ? selectedVilla.name.es : selectedVilla.name.en;
    const msg =
      lang === 'es'
        ? `Hola Kallpa Sanctuary, deseo información y verificar disponibilidad para la villa "${villaTitle}".`
        : `Hello Kallpa Sanctuary, I'd like to check availability and details for the villa "${villaTitle}".`;
    window.open(buildWhatsAppUrl(msg), '_blank');
  };

  const basePen = Math.round(selectedVilla.nightlyRateUsd * exchangeRate);
  const quotaPen = Math.round(basePen / 12);
  const quotaUsd = Math.round(selectedVilla.nightlyRateUsd / 12);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedVilla(null)}
          className="fixed inset-0 bg-black/60 backdrop-blur-xs"
        />

        {/* Modal Window: Hotel 1 White Architecture */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 14 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-5xl bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden z-10 my-auto text-[#141923] flex flex-col max-h-[92vh]"
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-[#FAF9F7] shrink-0">
            <div className="flex items-center gap-3">
              <span className="px-2.5 py-0.5 rounded-full bg-[#0A1D37] text-white text-[10px] font-mono font-bold uppercase tracking-wider">
                {selectedVilla.elevationMeters} M.S.N.M. · {selectedVilla.areaSqM} m²
              </span>
              <span className="text-xs font-bold text-[#C88A36]">
                {selectedVilla.poolTemperature}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setSelectedVilla(null)}
              className="p-1.5 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-700 transition-colors cursor-pointer"
              aria-label="Cerrar modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Body: Scrollable */}
          <div className="overflow-y-auto p-6 sm:p-8 space-y-8">
            {/* Gallery stage */}
            <div className="space-y-3">
              <div className="relative aspect-16/9 sm:aspect-21/9 rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
                <img
                  src={images[activeImageIndex]}
                  alt={lang === 'es' ? selectedVilla.name.es : selectedVilla.name.en}
                  className="w-full h-full object-cover transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent pointer-events-none" />

                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
                  <div>
                    <h2 className="font-editorial text-2xl sm:text-3xl font-bold">
                      {lang === 'es' ? selectedVilla.name.es : selectedVilla.name.en}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#F6D37A] font-medium mt-0.5">
                      {lang === 'es' ? selectedVilla.tagline.es : selectedVilla.tagline.en}
                    </p>
                  </div>

                  <span className="text-[11px] font-mono text-white bg-black/60 px-3 py-1 rounded-full border border-white/20">
                    {activeImageIndex + 1} / {images.length}
                  </span>
                </div>
              </div>

              {/* Thumbnails */}
              <div className="flex gap-2 overflow-x-auto pb-1">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative w-20 h-14 rounded-lg overflow-hidden border shrink-0 transition-all cursor-pointer ${
                      activeImageIndex === idx
                        ? 'border-[#0A1D37] ring-2 ring-[#0A1D37]/30'
                        : 'border-slate-200 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="Miniatura" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Specs Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                  Superficie Total
                </span>
                <span className="text-sm font-extrabold text-[#0A1D37] mt-1 flex items-center gap-1.5">
                  <Maximize2 className="w-4 h-4 text-[#C88A36]" />
                  {selectedVilla.areaSqM} m²
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                  Elevación Brumas
                </span>
                <span className="text-sm font-extrabold text-[#0A1D37] mt-1 flex items-center gap-1.5">
                  <Mountain className="w-4 h-4 text-[#C88A36]" />
                  {selectedVilla.elevationMeters} m.s.n.m.
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                  Capacidad
                </span>
                <span className="text-sm font-extrabold text-[#0A1D37] mt-1 flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-[#C88A36]" />
                  {selectedVilla.guestsMax} Huéspedes
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                  Agua Termal Privada
                </span>
                <span className="text-sm font-extrabold text-[#C88A36] mt-1 flex items-center gap-1.5">
                  <Droplets className="w-4 h-4 text-[#C88A36]" />
                  {selectedVilla.poolTemperature}
                </span>
              </div>
            </div>

            {/* Narrative Description */}
            <div className="space-y-2">
              <span className="eyebrow-kallpa text-[#C88A36] block">
                ARQUITECTURA BIOCLIMÁTICA & SILENCIO
              </span>
              <p className="text-sm text-slate-700 leading-relaxed font-normal">
                {lang === 'es' ? selectedVilla.description.es : selectedVilla.description.en}
              </p>
              <p className="text-xs text-slate-500 italic border-l-2 border-[#C88A36] pl-3 mt-1">
                {lang === 'es' ? selectedVilla.floorplanNote.es : selectedVilla.floorplanNote.en}
              </p>
            </div>

            {/* Features & Inclusions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                <h5 className="text-xs font-bold uppercase tracking-wider text-[#0A1D37]">
                  Especificaciones & Confort
                </h5>
                <ul className="space-y-2 text-xs text-slate-700">
                  {(lang === 'es' ? selectedVilla.features.es : selectedVilla.features.en).map((f, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C88A36] mt-1.5 shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                <h5 className="text-xs font-bold uppercase tracking-wider text-[#0A1D37] flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#C88A36]" />
                  <span>Beneficios Exclusivos Incluidos</span>
                </h5>
                <ul className="space-y-2 text-xs text-slate-700">
                  {(lang === 'es' ? selectedVilla.inclusions.es : selectedVilla.inclusions.en).map((inc, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#0A1D37] mt-0.5 shrink-0" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Footer Bar: Pricing & CTAs */}
          <div className="p-6 border-t border-slate-200 bg-[#FAF9F7] shrink-0 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                Tarifa Directa Todo Incluido
              </span>
              <div className="flex items-baseline gap-2">
                <span className="num-tabular font-editorial text-3xl font-extrabold text-[#0A1D37]">
                  {formatPrice(selectedVilla.nightlyRateUsd)}
                </span>
                <span className="text-xs text-slate-500 font-medium">/ noche</span>
              </div>
              <span className="text-xs font-bold text-[#C88A36] block mt-0.5">
                {lang === 'es'
                  ? `ó 12 cuotas fijas de S/ ${quotaPen.toLocaleString('es-PE')}/mes sin intereses`
                  : `or 12 interest-free splits of $${quotaUsd}/mo`}
              </span>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button
                type="button"
                onClick={handleWhatsAppInquiry}
                className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl border border-slate-300 hover:border-[#0A1D37] bg-white text-[#0A1D37] text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Phone className="w-3.5 h-3.5 text-[#C88A36]" />
                <span>WhatsApp</span>
              </button>

              <button
                type="button"
                onClick={handleBookThis}
                className="flex-1 sm:flex-none px-6 py-2.5 rounded-xl bg-[#0A1D37] hover:bg-[#C88A36] text-white text-xs font-extrabold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <span>Reservar Esta Villa</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
