import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BankBadge } from './OfficialBankBadges';
import { useKallpa } from '../context/KallpaContext';

export const BankOffersBanner: React.FC = () => {
  const { lang } = useKallpa();

  return (
    <section className="py-12 sm:py-16 bg-[#FAF9F7] border-b border-slate-200/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="bg-[#0A1D37] text-white rounded-3xl p-8 sm:p-12 shadow-xl relative overflow-hidden">
          {/* Subtle gold and navy background radial glows */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#C88A36]/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded bg-[#D91E5B] text-white text-[10px] font-extrabold uppercase tracking-wide">
                  BENEFICIO BANCARIO EXCLUSIVO
                </span>
                <span className="text-xs font-bold text-[#F6D37A]">
                  TCEA 0.00% · CERO COMISIONES
                </span>
              </div>

              <h3 className="font-editorial text-2xl sm:text-4xl font-bold leading-tight">
                {lang === 'es'
                  ? 'Paga tu estadía hasta en 12 cuotas fijas sin intereses'
                  : 'Pay your stay in up to 12 interest-free installments'}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
                {lang === 'es'
                  ? 'Válido para todas las reservas en Biósferas de Cristal, Buyout Imperial, paquetes con vuelo en helicóptero y consumos gastronómicos en restaurante ALTURA 3800 con tarjetas de crédito de los principales bancos del Perú.'
                  : 'Valid on all glass biosphere stays, imperial buyout packages, helicopter charters, and ALTURA 3800 dining using Peruvian credit cards.'}
              </p>

              {/* Bank Badges Row with Real Logos */}
              <div className="flex items-center gap-2.5 flex-wrap pt-2">
                <BankBadge bank="bcp" className="scale-110" />
                <BankBadge bank="interbank" className="scale-110" />
                <BankBadge bank="bbva" className="scale-110" />
                <BankBadge bank="scotiabank" className="scale-110" />
                <BankBadge bank="diners" className="scale-110" />
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3">
              <Link
                to="/cuotas"
                className="w-full py-3.5 px-6 rounded-xl bg-[#C88A36] hover:bg-[#AE7225] text-white font-extrabold text-xs uppercase tracking-wider transition-colors shadow-md flex items-center justify-center gap-2 text-center"
              >
                <span>Simular Cuotas 0%</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <span className="text-[10px] text-center text-slate-400 font-medium">
                Aprobado por SBS · Acumula Puntos y Millas Benefit
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
