import React, { useState, useEffect } from 'react';
import { Clock, ArrowRight, ShieldCheck, Sparkles, Plane } from 'lucide-react';
import { useKallpa } from '../context/KallpaContext';
import { BankBadgesRow } from './OfficialBankBadges';

export const FlashCampaignBanner: React.FC = () => {
  const { lang, setBookingOpen, currency } = useKallpa();

  const [timeLeft, setTimeLeft] = useState({
    days: 3,
    hours: 14,
    minutes: 28,
    seconds: 45,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        if (prev.days > 0) return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-12 px-4 sm:px-8 max-w-7xl mx-auto">
      <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-[#C5A880]/30 bg-gradient-to-br from-[#0B141E] via-[#080D14] to-[#04070A] glow-gold">
        {/* Ambient atmospheric glows */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#C5A880]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#F59E0B]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* LEFT: CAMPAIGN TITLE & LIVE COUNTDOWN */}
          <div className="lg:col-span-5 space-y-5">
            <div className="space-y-2">
              <span className="text-[10px] font-mono uppercase tracking-[0.28em] text-[#C5A880] font-bold block flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#C5A880]" />
                {lang === 'es' ? 'OFERTA FLASH DE TEMPORADA · CUPOS LIMITADOS' : 'SEASONAL FLASH OFFER · LIMITED ALLOTMENT'}
              </span>
              <h3 className="font-cinzel text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.05]">
                SOLSTICIO <br />
                <span className="text-[#F59E0B] font-light italic font-editorial text-4xl sm:text-5xl">
                  {lang === 'es' ? 'Imperial & Helicóptero' : 'Imperial & Private Heli'}
                </span>
              </h3>
              <p className="text-xs sm:text-sm text-white/75 font-light leading-relaxed pt-1">
                {lang === 'es'
                  ? 'Ahorro directo de hasta S/ 6,750 ($1,800 USD) al reservar estadías en Biósferas de Cristal con vuelo en helicóptero desde Cusco y 12 cuotas sin intereses.'
                  : 'Direct savings of up to $1,800 USD on private glass biosphere stays with included roundtrip helicopter flights from Cusco.'}
              </p>
            </div>

            {/* LIVE COUNTDOWN DOCK */}
            <div className="pt-2 border-t border-white/10">
              <div className="flex items-center gap-2 mb-2 text-[10px] uppercase font-mono tracking-widest text-[#C5A880]">
                <Clock className="w-3.5 h-3.5 text-[#F59E0B]" />
                <span>{lang === 'es' ? 'La tarifa flash finaliza en:' : 'Flash allocation expires in:'}</span>
              </div>
              <div className="grid grid-cols-4 gap-2 text-center max-w-sm">
                <div className="bg-[#06090E]/80 border border-white/10 rounded-xl py-2 px-2">
                  <span className="font-mono text-xl sm:text-2xl font-bold text-white block">
                    {String(timeLeft.days).padStart(2, '0')}
                  </span>
                  <span className="text-[8px] uppercase tracking-wider text-white/50 font-mono">
                    {lang === 'es' ? 'Días' : 'Days'}
                  </span>
                </div>
                <div className="bg-[#06090E]/80 border border-white/10 rounded-xl py-2 px-2">
                  <span className="font-mono text-xl sm:text-2xl font-bold text-white block">
                    {String(timeLeft.hours).padStart(2, '0')}
                  </span>
                  <span className="text-[8px] uppercase tracking-wider text-white/50 font-mono">
                    {lang === 'es' ? 'Horas' : 'Hours'}
                  </span>
                </div>
                <div className="bg-[#06090E]/80 border border-white/10 rounded-xl py-2 px-2">
                  <span className="font-mono text-xl sm:text-2xl font-bold text-white block">
                    {String(timeLeft.minutes).padStart(2, '0')}
                  </span>
                  <span className="text-[8px] uppercase tracking-wider text-white/50 font-mono">
                    {lang === 'es' ? 'Min' : 'Mins'}
                  </span>
                </div>
                <div className="bg-[#06090E]/80 border border-white/10 rounded-xl py-2 px-2">
                  <span className="font-mono text-xl sm:text-2xl font-bold text-[#C5A880] block">
                    {String(timeLeft.seconds).padStart(2, '0')}
                  </span>
                  <span className="text-[8px] uppercase tracking-wider text-white/50 font-mono">
                    {lang === 'es' ? 'Seg' : 'Secs'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* MIDDLE: 3 VALUE PILLARS & INCLUSIONS */}
          <div className="lg:col-span-4 space-y-4 py-4 lg:py-0 lg:px-6 lg:border-x border-white/10">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-xl bg-[#C5A880]/10 text-[#C5A880] shrink-0 mt-0.5">
                <Plane className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white">
                  {lang === 'es' ? 'Vuelo en Helicóptero Incluido' : 'Private Heli-Transfer Included'}
                </h4>
                <p className="text-xs text-white/60 font-light mt-0.5">
                  {lang === 'es'
                    ? 'Aterrizaje directo en el helipuerto privado de Kallpa sobrevolando los nevados.'
                    : 'Scenic direct landing at Kallpa private mountain helipad over glaciers.'}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2 rounded-xl bg-[#F59E0B]/10 text-[#F59E0B] shrink-0 mt-0.5">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white">
                  {lang === 'es' ? 'Piscina Volcánica 38°C en Villa' : 'Private 38°C Volcanic Plunge'}
                </h4>
                <p className="text-xs text-white/60 font-light mt-0.5">
                  {lang === 'es'
                    ? 'Agua termal mineromedicinal ilimitada con vistas infinitas al cañón.'
                    : 'Unlimited therapeutic thermal waters overlooking the sacred river gorge.'}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2 rounded-xl bg-white/10 text-white shrink-0 mt-0.5">
                <ShieldCheck className="w-4 h-4 text-[#C5A880]" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white">
                  {lang === 'es' ? '12 Cuotas Sin Intereses' : '12 Zero-Interest Installments'}
                </h4>
                <p className="text-xs text-white/60 font-light mt-0.5">
                  {lang === 'es'
                    ? 'Abonos mensuales fijos con tarjetas BCP, Interbank, BBVA y Diners Club.'
                    : 'Fixed monthly payments with premier Peruvian credit cards.'}
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT: PRICING CALLOUT & CTA */}
          <div className="lg:col-span-3 bg-[#06090E]/90 border border-white/15 rounded-2xl p-6 flex flex-col justify-between space-y-6 text-center">
            <div className="space-y-1.5">
              <span className="text-[10px] font-mono text-[#F59E0B] uppercase font-bold tracking-widest block">
                {lang === 'es' ? 'Paquete 4 Días / 3 Noches' : '4 Days / 3 Nights Retreat'}
              </span>
              <span className="text-xs text-white/40 line-through block font-mono">
                {currency === 'PEN' ? 'S/ 22,312' : '$5,950 USD'}
              </span>
              <div className="text-3xl sm:text-4xl font-mono font-bold text-white">
                {currency === 'PEN' ? 'S/ 15,562' : '$4,150 USD'}
              </div>
              <span className="text-[11px] text-[#C5A880] font-mono block font-bold">
                {currency === 'PEN' ? 'Ahorras S/ 6,750 PEN' : 'Save $1,800 USD'}
              </span>
              <span className="text-[10px] text-white/50 font-mono block">
                {currency === 'PEN' ? 'o 12 cuotas fijas de S/ 1,296 sin intereses' : 'or 12 monthly installments of $345'}
              </span>
            </div>

            <div className="space-y-3">
              <button
                type="button"
                onClick={() => setBookingOpen(true)}
                className="w-full py-3 px-5 rounded-xl bg-gradient-to-r from-[#C5A880] to-[#059669] hover:from-[#34D399] hover:to-[#C5A880] text-[#06090E] text-xs font-bold uppercase tracking-wider transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer transform hover:scale-[1.02]"
              >
                <span>{lang === 'es' ? 'Asegurar Esta Tarifa' : 'Claim Solstice Package'}</span>
                <ArrowRight className="w-4 h-4 text-[#06090E]" />
              </button>

              <BankBadgesRow banks={['bcp', 'interbank', 'bbva', 'diners']} className="justify-center" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
