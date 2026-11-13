import React from 'react';
import { ArrowRight, Check, Phone } from 'lucide-react';
import { useKallpa } from '../context/KallpaContext';
import { BankBadge } from './OfficialBankBadges';

export const ImperialBuyoutSection: React.FC = () => {
  const { lang, currency, exchangeRate, setBookingOpen, setTargetVillaId, buildWhatsAppUrl } = useKallpa();

  const handleBook = (id: string) => {
    setTargetVillaId(id);
    setBookingOpen(true);
  };

  const handleWhatsApp = (title: string, price: string) => {
    const msg =
      lang === 'es'
        ? `Hola Central Kallpa Sanctuary, deseo consultar disponibilidad para la experiencia "${title}" (${price}) con 12 cuotas sin intereses.`
        : `Hello Kallpa Sanctuary Desk, I would like to check availability for "${title}" (${price}) with 12 interest-free installments.`;
    window.open(buildWhatsAppUrl(msg), '_blank');
  };

  const buyoutPriceUsd = 14000;
  const buyoutRegularUsd = 18100;
  const buyoutPen = Math.round(buyoutPriceUsd * exchangeRate);
  const buyoutRegularPen = Math.round(buyoutRegularUsd * exchangeRate);
  const buyoutSavingsPen = buyoutRegularPen - buyoutPen;
  const buyoutQuotaPen = Math.round(buyoutPen / 12);

  const solsticePriceUsd = 6530;
  const solsticePen = Math.round(solsticePriceUsd * exchangeRate);
  const solsticeQuotaPen = Math.round(solsticePen / 12);

  const hiramPriceUsd = 5040;
  const hiramPen = Math.round(hiramPriceUsd * exchangeRate);
  const hiramQuotaPen = Math.round(hiramPen / 12);

  return (
    <section className="py-16 sm:py-24 bg-[#F2EFE9] border-b border-slate-200/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-slate-300">
          <div className="space-y-2">
            <span className="eyebrow-kallpa text-[#C88A36] block">
              {lang === 'es' ? 'ALTA EXCLUSIVIDAD · ESTADÍAS DE AUTOR' : 'ULTRA LUXURY JOURNEYS'}
            </span>
            <h2 className="font-editorial text-3xl sm:text-5xl font-bold text-[#0A1D37] leading-tight">
              {lang === 'es' ? (
                <>
                  Buyout Imperial Privado & <br />
                  <span className="text-[#C88A36]">Estadías de S/ 50,000+ PEN</span>
                </>
              ) : (
                <>
                  Private Sanctuary Buyout & <br />
                  <span className="text-[#C88A36]">Signature Journeys from $14,000 USD</span>
                </>
              )}
            </h2>
          </div>
          <p className="max-w-md text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
            {lang === 'es'
              ? 'Para quienes demandan exclusividad sin límites en Machu Picchu. Santuario a puerta cerrada, vuelos en helicóptero bimotor, chef privado 24/7 y acceso arqueológico al alba.'
              : 'Complete sanctuary seclusion in Machu Picchu. Twin-engine private helicopter charters, 24/7 dedicated private chef, and sunrise archaeologist access.'}
          </p>
        </div>

        {/* 1. MONUMENTAL HERO BUYOUT CARD: S/ 52,500 PEN */}
        <div className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Photography Column */}
          <div className="lg:col-span-7 relative min-h-[380px] lg:min-h-[520px] bg-slate-100 overflow-hidden">
            <img
              src="/images/hotel/suite-master-king.jpg"
              alt="Presidential Buyout Kallpa"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#06231B]/80 via-transparent to-transparent" />

            {/* Top-Right Slanted Collection Ribbon */}
            <div className="absolute top-4 right-0 ribbon-corner bg-[#0A1D37] text-white pl-6 pr-4 py-2 shadow-lg text-right">
              <span className="text-[10px] font-bold block opacity-90 uppercase">EXPERIENCIA CUMBRE</span>
              <span className="text-sm font-extrabold block">BUYOUT PRIVADO</span>
            </div>

            <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
              <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#F6D37A]">
                MACHU PICCHU · VALLE SAGRADO · 2,600 M.S.N.M.
              </span>
              <p className="font-editorial text-2xl sm:text-3xl font-bold">
                El Santuario Entero a Puerta Cerrada
              </p>
            </div>
          </div>

          {/* Details & Inclusions Column */}
          <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-[#D91E5B] text-white text-[10px] font-extrabold uppercase tracking-wide">
                  5 Días / 4 Noches · 8 Huéspedes
                </span>
                <span className="text-xs font-bold text-[#C88A36]">
                  Ahorro S/ {buyoutSavingsPen.toLocaleString('es-PE')}
                </span>
              </div>

              <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[#0A1D37] leading-tight">
                Buyout Imperial de Biósferas de Cristal
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                La experiencia residencial más exclusiva de los Andes. Incluye la privatización total de 3 biósferas con piscinas termales a 38°C, 2 vuelos en helicóptero bimotor ida y vuelta Cusco — Kallpa, chef y sommelier privados 24/7, y acceso a Machu Picchu al amanecer.
              </p>

              {/* 5 Inclusions */}
              <ul className="space-y-2 pt-2 text-xs text-slate-700">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#0A1D37] shrink-0 mt-0.5" />
                  <span>3 Biósferas de cristal completas (hasta 8 personas) con piscinas a 38°C</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#0A1D37] shrink-0 mt-0.5" />
                  <span>2 Vuelos privados en helicóptero bimotor ida y vuelta Cusco ⇄ Helipuerto</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#0A1D37] shrink-0 mt-0.5" />
                  <span>Chef ejecutivo y sommelier dedicados 24/7 (todos los menús y cavas incluidas)</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#0A1D37] shrink-0 mt-0.5" />
                  <span>Expedición arqueológica privada al amanecer previo a la apertura general</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#0A1D37] shrink-0 mt-0.5" />
                  <span>Helipuerto nocturno, telescopio Celestron 4K y mayordomos quechuas</span>
                </li>
              </ul>
            </div>

            {/* Price & Action Architecture */}
            <div className="pt-4 border-t border-slate-200 space-y-4">
              <div>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                  Tarifa Paquete Buyout Completo
                </span>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="num-tabular text-sm line-through text-[#D91E5B] font-bold">
                    {currency === 'PEN' ? `S/ ${buyoutRegularPen.toLocaleString('es-PE')}` : `$${buyoutRegularUsd}`}
                  </span>
                  <span className="num-tabular text-3xl sm:text-4xl font-extrabold text-[#0A1D37]">
                    {currency === 'PEN' ? `S/ ${buyoutPen.toLocaleString('es-PE')} PEN` : `$${buyoutPriceUsd.toLocaleString('en-US')} USD`}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 mt-1">
                  <span className="text-xs font-bold text-[#C88A36]">
                    {currency === 'PEN' ? `ó 12 cuotas fijas de S/ ${buyoutQuotaPen.toLocaleString('es-PE')}/mes sin intereses` : `12 interest-free splits`}
                  </span>
                  <div className="flex items-center gap-1">
                    <BankBadge bank="bcp" />
                    <BankBadge bank="interbank" />
                    <BankBadge bank="bbva" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() =>
                    handleWhatsApp(
                      'Buyout Imperial de Biósferas de Cristal',
                      currency === 'PEN' ? `S/ ${buyoutPen.toLocaleString('es-PE')} PEN` : `$${buyoutPriceUsd} USD`
                    )
                  }
                  className="py-3 px-4 rounded-xl border border-slate-300 hover:border-[#0A1D37] text-xs font-bold uppercase tracking-wider text-[#0A1D37] transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleBook('biosphere-glass-pavilion')}
                  className="py-3 px-4 rounded-xl bg-[#0A1D37] hover:bg-[#C88A36] text-white text-xs font-extrabold uppercase tracking-wider transition-colors shadow-md cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <span>Reservar</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 2. TWO COMPANION BESPOKE PACKAGES */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Journey 1: Heli-Expedition Solstice */}
          <div className="bg-white rounded-2xl shadow-md hover:shadow-xl border border-slate-200 overflow-hidden flex flex-col justify-between transition-all duration-300">
            <div className="relative h-48 sm:h-52 bg-slate-100 overflow-hidden">
              <img
                src="/images/hotel/hero-sanctuary-pool.jpg"
                alt="Heli-Expedition Solstice"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 right-0 ribbon-corner bg-[#D95326] text-white pl-5 pr-3 py-1 shadow-md text-right">
                <span className="text-[10px] font-bold block uppercase">4D / 3N</span>
                <span className="text-xs font-extrabold block">HELI SOLSTICIO</span>
              </div>
              <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-[#D91E5B] text-white text-[10px] font-extrabold uppercase">
                Ahorro S/ 6,750
              </span>
            </div>

            <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
              <div className="space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#C88A36] block">
                  Vuelo Panorámico & Termas
                </span>
                <h4 className="font-editorial text-xl font-bold text-[#0A1D37]">
                  Travesía Heli-Andina & Retiro de Cristal
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Vuelo en helicóptero bimotor directo desde Cusco. 3 Noches en Pabellón Biósfera de Cristal con piscina termal a 38°C, menú maridado en ALTURA 3800 y ritual de sonido a 432Hz.
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold text-slate-500 uppercase block">Tarifa Paquete</span>
                  <span className="num-tabular text-2xl font-extrabold text-[#0A1D37]">
                    {currency === 'PEN' ? `S/ ${solsticePen.toLocaleString('es-PE')} PEN` : `$${solsticePriceUsd} USD`}
                  </span>
                  <span className="text-[10px] font-bold text-[#C88A36] block">
                    {currency === 'PEN' ? `12 cuotas de S/ ${solsticeQuotaPen.toLocaleString('es-PE')}/m` : `12 splits 0%`}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => handleBook('biosphere-glass-pavilion')}
                  className="py-2.5 px-4 rounded-lg bg-[#0A1D37] hover:bg-[#C88A36] text-white text-xs font-extrabold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Reservar
                </button>
              </div>
            </div>
          </div>

          {/* Journey 2: Belmond Hiram Bingham */}
          <div className="bg-white rounded-2xl shadow-md hover:shadow-xl border border-slate-200 overflow-hidden flex flex-col justify-between transition-all duration-300">
            <div className="relative h-48 sm:h-52 bg-slate-100 overflow-hidden">
              <img
                src="/images/hotel/villa-courtyard-terrace.jpg"
                alt="Belmond Hiram Bingham"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 right-0 ribbon-corner bg-[#0E7478] text-white pl-5 pr-3 py-1 shadow-md text-right">
                <span className="text-[10px] font-bold block uppercase">3D / 2N</span>
                <span className="text-xs font-extrabold block">HIRAM BINGHAM</span>
              </div>
              <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-[#D91E5B] text-white text-[10px] font-extrabold uppercase">
                Ahorro S/ 4,900
              </span>
            </div>

            <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
              <div className="space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#C88A36] block">
                  Tren de Época & Cava
                </span>
                <h4 className="font-editorial text-xl font-bold text-[#0A1D37]">
                  Gran Travesía Belmond & Cava de Altura
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Billetes Pullman de ida y vuelta en tren Belmond Hiram Bingham. 2 Noches en Residencia Ribereña con funicular de cristal y cata guiada en cava de roca volcánica.
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold text-slate-500 uppercase block">Tarifa Paquete</span>
                  <span className="num-tabular text-2xl font-extrabold text-[#0A1D37]">
                    {currency === 'PEN' ? `S/ ${hiramPen.toLocaleString('es-PE')} PEN` : `$${hiramPriceUsd} USD`}
                  </span>
                  <span className="text-[10px] font-bold text-[#C88A36] block">
                    {currency === 'PEN' ? `12 cuotas de S/ ${hiramQuotaPen.toLocaleString('es-PE')}/m` : `12 splits 0%`}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => handleBook('riverside-cliff-residence')}
                  className="py-2.5 px-4 rounded-lg bg-[#0A1D37] hover:bg-[#C88A36] text-white text-xs font-extrabold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Reservar
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
