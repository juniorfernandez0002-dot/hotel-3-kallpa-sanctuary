import React, { useState, useId } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Users, Tag, ArrowRight, Plane, Sparkles } from 'lucide-react';
import { useKallpa } from '../context/KallpaContext';
import { KALLPA_VILLAS } from '../data/kallpaData';
import { BankBadge } from './OfficialBankBadges';

export const BookingDrawer: React.FC = () => {
  const checkInId = useId();
  const checkOutId = useId();
  const guestsId = useId();
  const villaId = useId();

  const {
    lang,
    currency,
    formatPrice,
    exchangeRate,
    bookingOpen,
    setBookingOpen,
    targetVillaId,
    setTargetVillaId,
    appliedPromoCode,
    setAppliedPromoCode,
    buildWhatsAppUrl,
  } = useKallpa();

  const [checkIn, setCheckIn] = useState('2026-11-20');
  const [checkOut, setCheckOut] = useState('2026-11-24');
  const [guests, setGuests] = useState(2);
  const [includeHelicopter, setIncludeHelicopter] = useState(true);
  const [includeAlturaTasting, setIncludeAlturaTasting] = useState(true);

  if (!bookingOpen) return null;

  const currentVilla = KALLPA_VILLAS.find((v) => v.id === targetVillaId) || KALLPA_VILLAS[0];

  // Calculate nights
  const d1 = new Date(checkIn);
  const d2 = new Date(checkOut);
  const diffTime = Math.max(1, (d2.getTime() - d1.getTime()) / (1000 * 60 * 60 * 24));
  const nights = isNaN(diffTime) ? 3 : Math.max(1, Math.round(diffTime));

  const baseNightUsd = currentVilla.nightlyRateUsd;
  const staySubtotalUsd = baseNightUsd * nights;
  const heliAddonUsd = includeHelicopter ? 1200 : 0;
  const tastingAddonUsd = includeAlturaTasting ? 220 * guests : 0;

  const grossUsd = staySubtotalUsd + heliAddonUsd + tastingAddonUsd;

  // 15% promo code
  const discountRate = appliedPromoCode.trim().toUpperCase() === 'KALLPA15' ? 0.15 : 0;
  const discountUsd = Math.round(grossUsd * discountRate);
  const netTotalUsd = grossUsd - discountUsd;

  const netTotalPen = Math.round(netTotalUsd * exchangeRate);
  const quotaPen = Math.round(netTotalPen / 12);
  const quotaUsd = Math.round(netTotalUsd / 12);

  const handleConfirmWhatsApp = () => {
    const villaTitle = lang === 'es' ? currentVilla.name.es : currentVilla.name.en;
    const msg =
      lang === 'es'
        ? `Hola Central Kallpa Sanctuary, deseo reservar:\n- Villa: ${villaTitle}\n- Fechas: ${checkIn} al ${checkOut} (${nights} noches)\n- Huéspedes: ${guests}\n- Vuelo en helicóptero: ${includeHelicopter ? 'SÍ' : 'NO'}\n- Menú degustación ALTURA: ${includeAlturaTasting ? 'SÍ' : 'NO'}\n- Cupón Club: ${appliedPromoCode} (15% DTO)\n- Total: ${formatPrice(netTotalUsd)} (ó 12 cuotas sin intereses de S/ ${quotaPen}/mes).\nPor favor confirmen disponibilidad.`
        : `Hello Kallpa Sanctuary Desk, I would like to book:\n- Villa: ${villaTitle}\n- Dates: ${checkIn} to ${checkOut} (${nights} nights)\n- Guests: ${guests}\n- Helicopter: ${includeHelicopter ? 'YES' : 'NO'}\n- ALTURA Tasting: ${includeAlturaTasting ? 'YES' : 'NO'}\n- Total: ${formatPrice(netTotalUsd)} (or 12 splits of $${quotaUsd}/mo).\nPlease confirm availability.`;

    window.open(buildWhatsAppUrl(msg), '_blank');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex justify-end">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setBookingOpen(false)}
          className="fixed inset-0 bg-black/60 backdrop-blur-xs"
        />

        {/* Drawer Window: White Clean Hotel 1 Surface */}
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 28, stiffness: 240 }}
          className="relative w-full max-w-lg bg-white border-l border-slate-200 h-full overflow-y-auto text-[#141923] z-10 flex flex-col justify-between shadow-2xl"
        >
          {/* Header */}
          <div className="p-6 border-b border-slate-200 bg-[#FAF9F7] shrink-0 flex items-center justify-between">
            <div>
              <span className="eyebrow-kallpa text-[#C88A36] block">
                {lang === 'es' ? 'RESERVAS DIRECTAS · CASA MATRIZ' : 'DIRECT BOOKING ENGINE'}
              </span>
              <h3 className="font-editorial text-2xl font-bold text-[#0A1D37] mt-0.5">
                {lang === 'es' ? 'Configurar Estadía en Biósfera' : 'Configure Your Biosphere Stay'}
              </h3>
            </div>

            <button
              type="button"
              onClick={() => setBookingOpen(false)}
              className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-[#0A1D37] transition-all cursor-pointer"
              aria-label="Cerrar reservas"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Form Content */}
          <div className="p-6 space-y-6 flex-1 text-xs">
            {/* Villa Selector */}
            <div className="space-y-1.5">
              <label htmlFor={villaId} className="font-bold uppercase tracking-wider text-[#0A1D37] block">
                {lang === 'es' ? 'Seleccionar Biósfera o Villa' : 'Select Biosphere or Villa'}
              </label>
              <select
                id={villaId}
                value={targetVillaId}
                onChange={(e) => setTargetVillaId(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-3 text-sm font-semibold text-[#0A1D37] focus:outline-none focus:border-[#0A1D37] cursor-pointer"
              >
                {KALLPA_VILLAS.map((v) => (
                  <option key={v.id} value={v.id}>
                    {lang === 'es' ? v.name.es : v.name.en} — {formatPrice(v.nightlyRateUsd)} / noche
                  </option>
                ))}
              </select>
            </div>

            {/* Dates: Check-in & Check-out */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label htmlFor={checkInId} className="font-bold uppercase tracking-wider text-slate-500 block text-[10px]">
                  {lang === 'es' ? 'Llegada' : 'Check-in'}
                </label>
                <div className="relative">
                  <input
                    id={checkInId}
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 text-xs font-bold text-[#0A1D37] focus:outline-none focus:border-[#0A1D37] [&::-webkit-calendar-picker-indicator]:hidden"
                  />
                  <Calendar className="w-4 h-4 text-[#C88A36] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor={checkOutId} className="font-bold uppercase tracking-wider text-slate-500 block text-[10px]">
                  {lang === 'es' ? 'Salida' : 'Check-out'}
                </label>
                <div className="relative">
                  <input
                    id={checkOutId}
                    type="date"
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 text-xs font-bold text-[#0A1D37] focus:outline-none focus:border-[#0A1D37] [&::-webkit-calendar-picker-indicator]:hidden"
                  />
                  <Calendar className="w-4 h-4 text-[#C88A36] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Guests Selector */}
            <div className="space-y-1.5">
              <label htmlFor={guestsId} className="font-bold uppercase tracking-wider text-slate-500 block text-[10px]">
                {lang === 'es' ? 'Número de Huéspedes' : 'Guests Count'}
              </label>
              <div className="relative">
                <select
                  id={guestsId}
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs font-bold text-[#0A1D37] focus:outline-none focus:border-[#0A1D37] cursor-pointer"
                >
                  <option value={1}>1 Huésped</option>
                  <option value={2}>2 Huéspedes (Pareja)</option>
                  <option value={3}>3 Huéspedes</option>
                  <option value={4}>4 Huéspedes (Suite Familiar)</option>
                  <option value={8}>8 Huéspedes (Buyout Completo)</option>
                </select>
                <Users className="w-4 h-4 text-[#C88A36] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Add-ons */}
            <div className="space-y-2 pt-2 border-t border-slate-200">
              <span className="eyebrow-kallpa text-[#C88A36] block">
                {lang === 'es' ? 'SERVICIOS EXCLUSIVOS ADICIONALES' : 'BESPOKE ADD-ONS'}
              </span>

              {/* Helicopter */}
              <label className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200 hover:border-[#0A1D37] cursor-pointer transition-colors">
                <div className="flex items-center gap-2.5">
                  <Plane className="w-4 h-4 text-[#0A1D37]" />
                  <div>
                    <span className="font-bold text-xs text-[#0A1D37] block">
                      Vuelo Privado en Helicóptero (Cusco ⇄ Kallpa)
                    </span>
                    <span className="text-[10px] text-slate-500">18 min de vuelo escénico sobre glaciares</span>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={includeHelicopter}
                  onChange={(e) => setIncludeHelicopter(e.target.checked)}
                  className="w-4 h-4 accent-[#0A1D37] cursor-pointer"
                />
              </label>

              {/* ALTURA Tasting */}
              <label className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200 hover:border-[#0A1D37] cursor-pointer transition-colors">
                <div className="flex items-center gap-2.5">
                  <Sparkles className="w-4 h-4 text-[#C88A36]" />
                  <div>
                    <span className="font-bold text-xs text-[#0A1D37] block">
                      Cena Degustación ALTURA 3800 (9 Tiempos)
                    </span>
                    <span className="text-[10px] text-slate-500">Maridaje de vinos de altura incluido</span>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={includeAlturaTasting}
                  onChange={(e) => setIncludeAlturaTasting(e.target.checked)}
                  className="w-4 h-4 accent-[#0A1D37] cursor-pointer"
                />
              </label>
            </div>

            {/* Promo code */}
            <div className="space-y-1.5 pt-2 border-t border-slate-200">
              <label className="font-bold uppercase tracking-wider text-slate-500 block text-[10px]">
                {lang === 'es' ? 'Cupón Club Kallpa (-15% DTO)' : 'Promo Code'}
              </label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <input
                    type="text"
                    value={appliedPromoCode}
                    onChange={(e) => setAppliedPromoCode(e.target.value)}
                    placeholder="KALLPA15"
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2 text-xs font-mono font-bold text-[#D91E5B] tracking-wider uppercase focus:outline-none focus:border-[#0A1D37]"
                  />
                  <Tag className="w-3.5 h-3.5 text-[#C88A36] absolute right-3 top-1/2 -translate-y-1/2" />
                </div>
                <span className="px-3.5 py-2 rounded-xl bg-[#D91E5B]/10 text-[#D91E5B] font-bold text-xs flex items-center">
                  -15% DTO
                </span>
              </div>
            </div>

            {/* Breakdown Card */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="flex justify-between text-slate-600 font-medium">
                <span>{nights} noches × {formatPrice(baseNightUsd)}</span>
                <span className="num-tabular font-bold text-[#0A1D37]">{formatPrice(staySubtotalUsd)}</span>
              </div>
              {includeHelicopter && (
                <div className="flex justify-between text-slate-600 font-medium">
                  <span>Helicóptero privado Cusco</span>
                  <span className="num-tabular font-bold text-[#0A1D37]">{formatPrice(heliAddonUsd)}</span>
                </div>
              )}
              {includeAlturaTasting && (
                <div className="flex justify-between text-slate-600 font-medium">
                  <span>Cena ALTURA 3800 ({guests} pers)</span>
                  <span className="num-tabular font-bold text-[#0A1D37]">{formatPrice(tastingAddonUsd)}</span>
                </div>
              )}
              {discountRate > 0 && (
                <div className="flex justify-between text-[#D91E5B] font-bold pt-1 border-t border-slate-200">
                  <span>Descuento Club Kallpa (15%)</span>
                  <span>-{formatPrice(discountUsd)}</span>
                </div>
              )}

              <div className="pt-2 border-t border-slate-300 flex items-baseline justify-between">
                <div>
                  <span className="text-sm font-bold text-[#0A1D37] block">
                    Total Estadía
                  </span>
                  <span className="text-[11px] font-bold text-[#C88A36]">
                    {currency === 'PEN'
                      ? `ó 12 cuotas fijas de S/ ${quotaPen.toLocaleString('es-PE')}/mes sin intereses`
                      : `or 12 interest-free splits of $${quotaUsd}/mo`}
                  </span>
                </div>
                <span className="num-tabular font-editorial text-2xl font-bold text-[#0A1D37]">
                  {formatPrice(netTotalUsd)}
                </span>
              </div>
            </div>

            {/* Bank Cards Badges */}
            <div className="flex items-center justify-between gap-1.5 pt-1">
              <span className="text-[10px] font-bold text-slate-500 uppercase">12 cuotas 0%:</span>
              <div className="flex items-center gap-1.5">
                <BankBadge bank="bcp" />
                <BankBadge bank="interbank" />
                <BankBadge bank="bbva" />
                <BankBadge bank="diners" />
                <BankBadge bank="scotiabank" />
              </div>
            </div>
          </div>

          {/* Action Footer */}
          <div className="p-6 border-t border-slate-200 bg-[#FAF9F7] shrink-0 space-y-2.5">
            <button
              type="button"
              onClick={handleConfirmWhatsApp}
              className="w-full py-3.5 px-6 rounded-xl bg-[#0A1D37] hover:bg-[#C88A36] text-white font-extrabold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md"
            >
              <span>Confirmar Reserva por WhatsApp</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <p className="text-[10px] text-center text-slate-500 font-medium">
              Asistencia personalizada por Mayordomo Quechua 24/7 · Cancelación flexible 14 días
            </p>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
