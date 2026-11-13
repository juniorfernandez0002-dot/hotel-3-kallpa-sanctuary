import React, { useState, useEffect } from 'react';
import { Clock, ArrowRight, Check } from 'lucide-react';
import { useKallpa } from '../context/KallpaContext';
import { KALLPA_PACKAGES } from '../data/kallpaData';
import { BankBadge } from '../components/OfficialBankBadges';

export const OfertasPage: React.FC = () => {
  const { lang, formatPrice, exchangeRate, setBookingOpen, buildWhatsAppUrl } = useKallpa();

  // Solstice countdown
  const [timeLeft, setTimeLeft] = useState({ days: 18, hours: 14, minutes: 22, seconds: 40 });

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

  const handleWhatsAppBooking = (packageTitle: string, priceText: string) => {
    const msg =
      lang === 'es'
        ? `Hola Central Kallpa Sanctuary, deseo reservar el paquete de autor "${packageTitle}" (${priceText}) con beneficio de 12 cuotas sin intereses.`
        : `Hello Kallpa Sanctuary Desk, I would like to book the bespoke package "${packageTitle}" (${priceText}) with 12 interest-free installments.`;
    window.open(buildWhatsAppUrl(msg), '_blank');
  };

  return (
    <div className="pt-28 pb-24 bg-[#FAF9F7] text-[#141923] min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        {/* Header & Solstice Countdown */}
        <div className="bg-[#0A1D37] text-white rounded-3xl p-8 sm:p-12 shadow-xl relative overflow-hidden">
          <div className="relative z-10 max-w-3xl space-y-4">
            <span className="px-3 py-1 rounded bg-[#D91E5B] text-white text-[10px] font-extrabold uppercase tracking-wide inline-block">
              CAMPAÑA DE SOLSTICIO 2026
            </span>
            <h1 className="font-editorial text-3xl sm:text-5xl font-bold leading-tight">
              Paquetes de Autor con Traslado en Helicóptero
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
              Experiencias de inmersión total que integran biósfera de cristal privada, piscinas termales a 38°C, vuelos directos en helicóptero sobre los nevados del Valle Sagrado y alta cocina de ecosistemas.
            </p>

            {/* Countdown Dock */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <span className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#F6D37A]" />
                Cierre de cupos solsticio:
              </span>
              <div className="flex items-center gap-2 font-mono text-xs text-white">
                <span className="px-3 py-1.5 rounded-lg bg-white/10 border border-white/20">
                  <strong className="text-base text-[#F6D37A]">{timeLeft.days}</strong> d
                </span>
                <span className="px-3 py-1.5 rounded-lg bg-white/10 border border-white/20">
                  <strong className="text-base text-[#F6D37A]">{timeLeft.hours}</strong> h
                </span>
                <span className="px-3 py-1.5 rounded-lg bg-white/10 border border-white/20">
                  <strong className="text-base text-[#F6D37A]">{timeLeft.minutes}</strong> m
                </span>
                <span className="px-3 py-1.5 rounded-lg bg-white/10 border border-white/20">
                  <strong className="text-base text-[#F6D37A]">{timeLeft.seconds}</strong> s
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Packages Showcase in Hotel 1 White Cards */}
        <div className="space-y-8">
          {KALLPA_PACKAGES.map((pkg) => {
            const isPresidential = pkg.id === 'presidential-sanctuary-buyout';
            const pricePen = Math.round(pkg.promoPriceUsd * exchangeRate);
            const regularPen = Math.round(pkg.regularPriceUsd * exchangeRate);
            const savingsPen = regularPen - pricePen;
            const quotaPen = Math.round(pricePen / 12);

            return (
              <div
                key={pkg.id}
                className={`bg-white rounded-3xl border border-slate-200 shadow-md hover:shadow-xl overflow-hidden transition-all duration-300 ${
                  isPresidential ? 'ring-2 ring-[#C88A36]' : ''
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  {/* Image Column */}
                  <div className="lg:col-span-5 relative aspect-16/10 lg:aspect-auto min-h-[300px] bg-slate-100">
                    <img
                      src={pkg.image}
                      alt={lang === 'es' ? pkg.name.es : pkg.name.en}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="text-[10px] font-bold text-white bg-[#0A1D37] px-3 py-1 rounded-full uppercase shadow">
                        {lang === 'es' ? pkg.duration.es : pkg.duration.en}
                      </span>
                    </div>

                    {isPresidential && (
                      <div className="absolute bottom-4 left-4 right-4">
                        <span className="text-[11px] font-bold text-white bg-[#C88A36] px-3 py-1.5 rounded-xl block text-center uppercase tracking-wider shadow">
                          Experiencia Imperial · Hasta 8 Huéspedes
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Information Column */}
                  <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between space-y-6">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between flex-wrap gap-2">
                        <span className="eyebrow-kallpa text-[#C88A36]">
                          PAQUETE TODO INCLUIDO
                        </span>
                        <span className="text-xs font-bold text-[#D91E5B] bg-[#D91E5B]/10 px-2.5 py-0.5 rounded-full">
                          Ahorro S/ {savingsPen.toLocaleString('es-PE')}
                        </span>
                      </div>

                      <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#0A1D37]">
                        {lang === 'es' ? pkg.name.es : pkg.name.en}
                      </h2>
                      <p className="text-xs text-[#C88A36] font-bold uppercase tracking-wider">
                        {lang === 'es' ? pkg.tagline.es : pkg.tagline.en}
                      </p>
                    </div>

                    {/* Inclusions */}
                    <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                        Inclusiones del Paquete:
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                        {(lang === 'es' ? pkg.inclusions.es : pkg.inclusions.en).map((inc, i) => (
                          <div key={i} className="flex items-start gap-2">
                            <Check className="w-3.5 h-3.5 text-[#0A1D37] mt-0.5 shrink-0" />
                            <span className="leading-tight">{inc}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Pricing & Actions */}
                    <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6">
                      <div>
                        <div className="flex items-baseline gap-2">
                          <span className="num-tabular text-sm line-through text-[#D91E5B] font-bold">
                            {formatPrice(pkg.regularPriceUsd)}
                          </span>
                          <span className="num-tabular font-editorial text-3xl font-extrabold text-[#0A1D37]">
                            {formatPrice(pkg.promoPriceUsd)}
                          </span>
                        </div>
                        <span className="text-xs font-bold text-[#C88A36] block mt-1">
                          ó 12 cuotas fijas de S/ {quotaPen.toLocaleString('es-PE')}/mes sin intereses
                        </span>
                        <div className="flex items-center gap-1.5 mt-2">
                          <BankBadge bank="bcp" />
                          <BankBadge bank="interbank" />
                          <BankBadge bank="bbva" />
                          <BankBadge bank="scotiabank" />
                          <BankBadge bank="diners" />
                        </div>
                      </div>

                      <div className="flex items-center gap-3 w-full sm:w-auto">
                        <button
                          type="button"
                          onClick={() => handleWhatsAppBooking(pkg.name.es, formatPrice(pkg.promoPriceUsd))}
                          className="flex-1 sm:flex-none px-4 py-3 rounded-xl border border-slate-300 hover:border-[#0A1D37] text-xs font-bold uppercase tracking-wider text-[#0A1D37] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          WhatsApp
                        </button>

                        <button
                          type="button"
                          onClick={() => setBookingOpen(true)}
                          className="flex-1 sm:flex-none px-6 py-3 rounded-xl bg-[#0A1D37] hover:bg-[#C88A36] text-white text-xs font-extrabold uppercase tracking-wider transition-colors cursor-pointer shadow-md flex items-center justify-center gap-1.5 whitespace-nowrap"
                        >
                          <span>Reservar</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
