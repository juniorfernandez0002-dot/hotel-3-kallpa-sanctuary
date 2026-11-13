import React, { useState } from 'react';
import { ShieldCheck, Calculator, ArrowRight } from 'lucide-react';
import { useKallpa } from '../context/KallpaContext';
import { BankBadge, BankId } from '../components/OfficialBankBadges';

export const CuotasPage: React.FC = () => {
  const { lang, setBookingOpen, buildWhatsAppUrl } = useKallpa();

  const [amountPen, setAmountPen] = useState<number>(24500);
  const [installments, setInstallments] = useState<3 | 6 | 12>(12);
  const [selectedBank, setSelectedBank] = useState<BankId>('bcp');

  const monthlyQuota = Math.round(amountPen / installments);

  const bankDetails: Record<BankId, { name: string; benefit: string; cardTypes: string }> = {
    bcp: {
      name: 'Banco de Crédito del Perú (BCP)',
      benefit: 'Acumula Puntos BCP x2 en reservas de biósferas y traslados heli',
      cardTypes: 'Tarjetas de Crédito Visa y Mastercard BCP (Clásica, Oro, Platinum, Signature, Infinite)',
    },
    interbank: {
      name: 'Interbank',
      benefit: 'Acumula Millas Benefit x2 canjeables por experiencias gastronómicas',
      cardTypes: 'Tarjetas de Crédito Visa y American Express Interbank',
    },
    bbva: {
      name: 'BBVA Perú',
      benefit: 'Puntos BBVA dobles + botella de vino de altura en villa de cortesía',
      cardTypes: 'Tarjetas de Crédito Visa y Mastercard BBVA',
    },
    diners: {
      name: 'Diners Club Perú',
      benefit: 'Club Miles preferente + late check-out garantizado hasta las 16:00',
      cardTypes: 'Diners Club International, Miles, Miles Special Edition y Carte Blanche',
    },
    scotiabank: {
      name: 'Scotiabank Perú',
      benefit: 'Scotia Puntos x2 + 10% de descuento en tratamientos Sami Spa',
      cardTypes: 'Tarjetas de Crédito Visa y Mastercard Scotiabank',
    },
  };

  const handleWhatsAppBooking = () => {
    const bName = bankDetails[selectedBank].name;
    const msg =
      lang === 'es'
        ? `Hola Concierge Kallpa, deseo simular y aplicar la opción de ${installments} cuotas sin intereses con tarjeta ${bName} por un monto estimado de S/ ${amountPen.toLocaleString('es-PE')} (S/ ${monthlyQuota.toLocaleString('es-PE')}/mes).`
        : `Hello Kallpa Concierge, I would like to simulate ${installments} interest-free splits with ${bName} for S/ ${amountPen.toLocaleString('es-PE')} (S/ ${monthlyQuota.toLocaleString('es-PE')}/mo).`;
    window.open(buildWhatsAppUrl(msg), '_blank');
  };

  return (
    <div className="pt-28 pb-24 bg-andean-pattern text-[#141923] min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        {/* Header Hero Card */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-10 space-y-4">
          <span className="eyebrow-kallpa text-[#C88A36] block">
            ALIANZAS FINANCIERAS EXCLUSIVAS EN PERÚ · SBS
          </span>
          <h1 className="font-editorial text-3xl sm:text-5xl font-bold text-[#0A1D37] leading-tight">
            {lang === 'es' ? '12 Cuotas Sin Intereses' : '12 Interest-Free Installments'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal max-w-3xl">
            {lang === 'es'
              ? 'Disfrute de la experiencia de ultralujo en Machu Picchu con la máxima comodidad financiera. Divida su estadía, vuelos en helicóptero y gastronomía en hasta 12 cuotas fijas con 0% de interés utilizando sus tarjetas peruanas.'
              : 'Experience ultra-luxury in Machu Picchu with maximum financial ease. Split your biosphere stay, helicopter transfers, and culinary journeys into up to 12 fixed payments with 0% interest on Peruvian cards.'}
          </p>

          {/* Bank Badges Showcase */}
          <div className="pt-4 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-5 gap-3">
            {(['bcp', 'interbank', 'bbva', 'diners', 'scotiabank'] as BankId[]).map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => setSelectedBank(b)}
                className={`p-3 rounded-2xl border transition-all text-center flex flex-col items-center justify-center gap-1.5 cursor-pointer ${
                  selectedBank === b
                    ? 'bg-amber-50 border-[#C88A36] shadow-sm ring-1 ring-[#C88A36]'
                    : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                }`}
              >
                <BankBadge bank={b} className="scale-105" />
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#0A1D37]">
                  12 Cuotas 0%
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Simulator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Simulator Controls */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#C88A36] flex items-center gap-2">
                <Calculator className="w-4 h-4" />
                {lang === 'es' ? 'Simulador de Cuotas Oficial' : 'Official Installment Calculator'}
              </span>
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                TEA 0.00% · TCEA 0.00%
              </span>
            </div>

            {/* Slider Amount */}
            <div className="space-y-3">
              <div className="flex items-baseline justify-between">
                <label className="text-xs font-bold text-slate-600 uppercase">
                  {lang === 'es' ? 'Monto Total de Estadía:' : 'Total Stay Amount:'}
                </label>
                <span className="font-editorial text-2xl sm:text-3xl font-extrabold text-[#0A1D37]">
                  S/ {amountPen.toLocaleString('es-PE')} PEN
                </span>
              </div>
              <input
                type="range"
                min={5000}
                max={60000}
                step={500}
                value={amountPen}
                onChange={(e) => setAmountPen(Number(e.target.value))}
                className="w-full accent-[#C88A36] bg-slate-200 h-2 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[11px] font-semibold text-slate-400">
                <span>S/ 5,000</span>
                <span>S/ 30,000</span>
                <span>S/ 60,000 PEN (Ultra Lujo)</span>
              </div>
            </div>

            {/* Installments selection */}
            <div className="space-y-3 pt-2">
              <label className="text-xs font-bold text-slate-600 uppercase block">
                {lang === 'es' ? 'Número de Cuotas Sin Intereses:' : 'Number of Splits:'}
              </label>
              <div className="grid grid-cols-3 gap-3">
                {([3, 6, 12] as const).map((cuota) => (
                  <button
                    key={cuota}
                    type="button"
                    onClick={() => setInstallments(cuota)}
                    className={`py-3 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                      installments === cuota
                        ? 'bg-[#0A1D37] text-white border-[#0A1D37] shadow-sm'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {cuota} {lang === 'es' ? 'Cuotas' : 'Splits'} (0%)
                  </button>
                ))}
              </div>
            </div>

            {/* Selected Bank Benefit Note */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <span className="text-[10px] font-bold uppercase text-[#C88A36] block">
                {lang === 'es' ? 'Beneficio Exclusivo del Banco Seleccionado:' : 'Selected Bank Benefit:'}
              </span>
              <p className="text-xs text-[#0A1D37] font-semibold">
                {bankDetails[selectedBank].benefit}
              </p>
              <p className="text-[10px] text-slate-500">
                Aplica para: {bankDetails[selectedBank].cardTypes}
              </p>
            </div>
          </div>

          {/* Results Summary Box */}
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-3xl bg-[#0A1D37] text-white flex flex-col justify-between space-y-6 shadow-xl">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#F6D37A]">
                  Resultado de Simulación
                </span>
                <ShieldCheck className="w-4 h-4 text-[#F6D37A]" />
              </div>

              <div>
                <span className="text-xs text-slate-300 block">
                  {lang === 'es' ? `Su cuota mensual fija (${installments} meses):` : `Your fixed monthly split:`}
                </span>
                <span className="num-tabular font-editorial text-4xl sm:text-5xl font-black text-white block mt-1">
                  S/ {monthlyQuota.toLocaleString('es-PE')}
                </span>
                <span className="text-xs text-[#F6D37A] font-bold block mt-1">
                  Intereses totales cobrados: S/ 0.00 PEN (TCEA 0%)
                </span>
              </div>

              <div className="space-y-2 pt-4 border-t border-white/10 text-xs text-slate-300">
                <div className="flex justify-between">
                  <span>Monto Total:</span>
                  <span className="text-white font-bold">S/ {amountPen.toLocaleString('es-PE')}</span>
                </div>
                <div className="flex justify-between">
                  <span>Plazo:</span>
                  <span className="text-white font-bold">{installments} meses</span>
                </div>
                <div className="flex justify-between">
                  <span>Banco Emisor:</span>
                  <span className="text-[#F6D37A] font-bold">{bankDetails[selectedBank].name}</span>
                </div>
                <div className="flex justify-between">
                  <span>TCEA:</span>
                  <span className="text-emerald-400 font-extrabold">0.00%</span>
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-4">
              <button
                type="button"
                onClick={handleWhatsAppBooking}
                className="w-full py-3.5 px-6 rounded-xl bg-[#C88A36] hover:bg-[#AE7225] text-white text-xs font-extrabold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <span>{lang === 'es' ? 'Solicitar con Concierge WhatsApp' : 'Request via WhatsApp'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setBookingOpen(true)}
                className="w-full py-3 px-6 rounded-xl border border-white/20 hover:border-white/40 text-xs font-bold uppercase tracking-wider text-white transition-colors cursor-pointer text-center"
              >
                {lang === 'es' ? 'Ir al Motor de Reservas' : 'Go to Booking Engine'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
