import React, { useState } from 'react';
import { ArrowRight, Eye, Sparkles, ShieldCheck, Flame, Compass } from 'lucide-react';
import { useKallpa } from '../context/KallpaContext';
import { KALLPA_VILLAS, VillaKallpa } from '../data/kallpaData';
import { BankBadge } from '../components/OfficialBankBadges';

export const VillasPage: React.FC = () => {
  const { lang, formatPrice, setSelectedVilla, setBookingOpen, setTargetVillaId } = useKallpa();
  const [activeTab, setActiveTab] = useState<string>('all');

  const filteredVillas = activeTab === 'all'
    ? KALLPA_VILLAS
    : KALLPA_VILLAS.filter((v) => v.category === activeTab);

  const categories = [
    { id: 'all', es: 'Todas las Biósferas (6)', en: 'All Biospheres (6)' },
    { id: 'cloud', es: 'Brumas & Cristal', en: 'Cloud & Glass' },
    { id: 'canopy', es: 'Dosel & Árboles', en: 'Canopy & Trees' },
    { id: 'riverside', es: 'Ribereña & Cañón', en: 'Riverside & Canyon' },
    { id: 'master', es: 'Master Suite Inca', en: 'Master Suite' },
  ];

  const handleOpenDetail = (villa: VillaKallpa) => {
    setSelectedVilla(villa);
  };

  const handleBook = (villaId: string) => {
    setTargetVillaId(villaId);
    setBookingOpen(true);
  };

  const getRibbonStyle = (category: string) => {
    if (category === 'cloud') {
      return { bg: 'bg-[#0A1D37]', label: 'Biósfera Cristal\n2,600 M.S.N.M.' };
    }
    if (category === 'canopy') {
      return { bg: 'bg-[#D95326]', label: 'Dosel & Árboles\n2,480 M.S.N.M.' };
    }
    if (category === 'riverside') {
      return { bg: 'bg-[#0E7478]', label: 'Ribera Funicular\n2,550 M.S.N.M.' };
    }
    return { bg: 'bg-[#C88A36]', label: 'Master Suite\nImperial' };
  };

  return (
    <div className="pt-28 pb-24 bg-andean-pattern text-[#141923] min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        {/* ELEVATED EDITORIAL HEADER CARD */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="eyebrow-kallpa text-[#C88A36] flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-[#C88A36]" />
                <span>COLECCIÓN ARQUITECTÓNICA 2026 · MACHU PICCHU · 2,600 M</span>
              </span>
              <h1 className="font-editorial text-3xl sm:text-5xl font-bold text-[#0A1D37] leading-tight">
                Biósferas de Cristal & Termas Volcánicas
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                {lang === 'es'
                  ? `6 pabellones bioclimáticos suspendidos en el bosque de neblina. Piscinas termales privadas a 38°C, pisos radiantes geotérmicos y mayordomía bilingüe quechua las 24 horas.`
                  : `6 bioclimatic glass pavilions cantilevered over the cloud forest. Private 38°C volcanic plunge pools, geothermal heating, and 24/7 bilingual Quechua butlers.`}
              </p>
            </div>

            {/* Filter Tabs */}
            <div className="inline-flex flex-wrap sm:flex-nowrap gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200 self-start shrink-0">
              {categories.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                    activeTab === tab.id
                      ? 'bg-[#0A1D37] text-white shadow-2xs'
                      : 'text-slate-600 hover:text-[#0A1D37]'
                  }`}
                >
                  {lang === 'es' ? tab.es : tab.en}
                </button>
              ))}
            </div>
          </div>

          {/* Scannable Guarantee Strip */}
          <div className="pt-4 border-t border-slate-100 grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-semibold text-slate-700">
            <div className="flex items-center gap-2">
              <Flame className="w-4 h-4 text-[#D91E5B]" />
              <span>Piscina termal 38°C en cada villa</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#0A1D37]" />
              <span>Hasta 12 cuotas sin intereses</span>
            </div>
            <div className="flex items-center gap-2">
              <Compass className="w-4 h-4 text-[#C88A36]" />
              <span>Helipuerto ICAO SPKP propio</span>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>Desayuno artesanal y cena de autor</span>
            </div>
          </div>
        </div>

        {/* 3-Column Luxury Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVillas.map((villa) => {
            const ribbon = getRibbonStyle(villa.category);
            const rackUsd = Math.round(villa.nightlyRateUsd * 1.35);
            const directUsd = villa.nightlyRateUsd;
            const clubUsd = Math.round(villa.nightlyRateUsd * 0.85);

            return (
              <article
                key={villa.id}
                className="group bg-white rounded-2xl border border-slate-200 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between"
              >
                {/* Photo with Slanted Ribbon & Promo Badge */}
                <div className="relative h-48 sm:h-52 bg-slate-100 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => handleOpenDetail(villa)}
                    className="w-full h-full block cursor-pointer"
                  >
                    <img
                      src={villa.heroImage}
                      alt={lang === 'es' ? villa.name.es : villa.name.en}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </button>

                  {/* Slanted Ribbon Corner Tag */}
                  <div
                    className={`absolute top-3 right-0 ribbon-corner ${ribbon.bg} text-white pl-5 pr-3.5 py-1.5 shadow-md text-right leading-tight`}
                  >
                    <span className="text-[10px] font-medium block opacity-90">
                      {ribbon.label.split('\n')[0]}
                    </span>
                    <span className="text-xs font-extrabold block">
                      {ribbon.label.split('\n')[1]}
                    </span>
                  </div>

                  {/* Bottom-Left Campaign Pill */}
                  <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-[#D91E5B] text-white text-[10px] font-extrabold uppercase tracking-wide shadow">
                    {lang === 'es' ? 'Piscina Termal 38°C' : '38°C Thermal Pool'}
                  </span>
                </div>

                {/* Card Body */}
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <div>
                      <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-[#C88A36]">
                        <span>{villa.areaSqM} m² · Hasta {villa.guestsMax} Huéspedes</span>
                        <span className="num-tabular text-[#0A1D37]">★ 5.0 Forbes</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleOpenDetail(villa)}
                        className="text-left w-full cursor-pointer"
                      >
                        <h3 className="font-editorial text-lg sm:text-xl font-bold text-[#0A1D37] group-hover:text-[#C88A36] uppercase tracking-tight leading-snug mt-0.5 transition-colors">
                          {lang === 'es' ? villa.name.es : villa.name.en}
                        </h3>
                      </button>
                    </div>

                    {/* 4 Scannable Direct Booking Benefits */}
                    <ul className="space-y-1.5 text-xs text-slate-600">
                      <li className="flex items-center gap-2">
                        <img src="/images/brands/benefit-desayuno.png" alt="" className="w-4 h-4 object-contain shrink-0" />
                        <span>{lang === 'es' ? 'Cena ALTURA 3800 y desayuno artesanal' : 'ALTURA 3800 dinner & organic breakfast'}</span>
                      </li>
                      <li className="flex items-center justify-between gap-2 flex-wrap">
                        <div className="flex items-center gap-2">
                          <img src="/images/brands/benefit-cuotas.png" alt="" className="w-4 h-4 object-contain shrink-0" />
                          <span>{lang === 'es' ? 'Hasta 12 cuotas sin intereses' : 'Up to 12 interest-free splits'}</span>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <BankBadge bank="bcp" />
                          <BankBadge bank="interbank" />
                          <BankBadge bank="bbva" />
                        </div>
                      </li>
                      <li className="flex items-center gap-2">
                        <img src="/images/brands/benefit-paga-hotel.png" alt="" className="w-4 h-4 object-contain shrink-0" />
                        <span>{lang === 'es' ? 'Traslado en helicóptero o tren Hiram Bingham' : 'Helicopter or Hiram Bingham included'}</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <img src="/images/brands/benefit-cancelacion.png" alt="" className="w-4 h-4 object-contain shrink-0" />
                        <span>{lang === 'es' ? 'Cancelación flexible garantizada' : 'Flexible cancellation'}</span>
                      </li>
                    </ul>
                  </div>

                  {/* Dual Price Tier Architecture */}
                  <div className="space-y-2.5 pt-2">
                    {/* Box 1: Web Promotional Rate */}
                    <div className="relative rounded-xl border border-slate-200 bg-slate-50/70 p-3 flex items-center justify-between gap-2">
                      <span className="absolute -top-2.5 right-3 px-2 py-0.5 rounded bg-[#D91E5B] text-white text-[10px] font-extrabold num-tabular shadow-2xs">
                        -35%
                      </span>
                      <div className="text-xs font-semibold text-slate-600 leading-tight">
                        {lang === 'es' ? 'Tarifa Temporada Web' : 'Direct Season Rate'}
                      </div>
                      <div className="text-right">
                        <span className="block text-[10px] text-slate-500">
                          {lang === 'es' ? 'Noche desde' : 'Night from'}
                        </span>
                        <div className="flex items-baseline justify-end gap-1.5">
                          <span className="num-tabular text-xs line-through text-[#D91E5B]/80 font-semibold">
                            {formatPrice(rackUsd)}
                          </span>
                          <span className="num-tabular text-lg font-extrabold text-[#141923]">
                            {formatPrice(directUsd)}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Box 2: Gold Club Member Rate */}
                    <div className="rounded-xl border-2 border-[#F4B41A] overflow-hidden bg-[#FFFDF6]">
                      <div className="bg-[#F4B41A] px-3 py-1 flex items-center gap-1.5 text-[10px] font-extrabold text-[#0A1D37]">
                        <span>
                          {lang === 'es'
                            ? '+15% Dscto. adicional Socios CLUB KALLPA'
                            : '+15% Extra off CLUB KALLPA Members'}
                        </span>
                      </div>
                      <div className="p-3 flex items-center justify-between gap-2">
                        <div className="leading-tight">
                          <span className="block text-xs font-extrabold text-[#0A1D37]">
                            {lang === 'es' ? 'Tarifa Socio Club' : 'Club Member Rate'}
                          </span>
                          <span className="block text-[10px] text-slate-500">
                            {lang === 'es' ? 'Código KALLPA15' : 'Code KALLPA15'}
                          </span>
                        </div>
                        <div className="text-right">
                          <span className="num-tabular text-xl sm:text-2xl font-black text-[#0A1D37] leading-none block">
                            {formatPrice(clubUsd)}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => handleOpenDetail(villa)}
                        className="py-2.5 px-3 rounded-lg border border-slate-300 hover:border-[#0A1D37] text-xs font-bold text-[#0A1D37] uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-center gap-1"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Detalles</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleBook(villa.id)}
                        className="py-2.5 px-3 rounded-lg bg-[#0A1D37] hover:bg-[#C88A36] text-white text-xs font-extrabold uppercase tracking-wider transition-colors shadow-sm cursor-pointer flex items-center justify-center gap-1"
                      >
                        <span>Reservar</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
};
