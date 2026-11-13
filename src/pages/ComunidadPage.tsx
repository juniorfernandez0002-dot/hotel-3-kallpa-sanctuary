import React from 'react';
import { Star, Heart, Trees, Users, Sparkles } from 'lucide-react';
import { useKallpa } from '../context/KallpaContext';
import { KALLPA_REVIEWS } from '../data/kallpaData';

export const ComunidadPage: React.FC = () => {
  const { lang } = useKallpa();

  return (
    <div className="pt-28 pb-24 bg-andean-pattern text-[#141923] min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        {/* Header Hero Card */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-10 space-y-4">
          <span className="eyebrow-kallpa text-[#C88A36] block">
            IMPACTO REGENERATIVO & EXPERIENCIA REAL · VALLE SAGRADO
          </span>
          <h1 className="font-editorial text-3xl sm:text-5xl font-bold text-[#0A1D37] leading-tight">
            {lang === 'es' ? 'Comunidad, Rewilding & 840+ Opiniones' : 'Community, Rewilding & 840+ Verified Reviews'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal max-w-3xl">
            {lang === 'es'
              ? 'Nuestra existencia en Machu Picchu solo tiene sentido si protege el bosque nublado y fortalece las raíces culturales de las familias quechuas que custodian este valle sagrado desde hace siglos.'
              : 'Our existence in Machu Picchu only makes sense if it safeguards the cloud forest and empowers the Quechua families who have guarded this sacred valley for centuries.'}
          </p>

          {/* Trust Badges Bar */}
          <div className="pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#0A1D37] flex items-center justify-center text-[#F6D37A] text-xl font-bold">
                ★
              </div>
              <div>
                <span className="text-sm font-bold text-[#0A1D37] block">Forbes Travel Guide</span>
                <span className="text-xs text-[#C88A36] font-bold">★ 5.0 Star Rating 2026</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#0A1D37] text-white flex items-center justify-center font-extrabold text-sm font-mono">
                9.98
              </div>
              <div>
                <span className="text-sm font-bold text-[#0A1D37] block">TripAdvisor Travelers' Choice</span>
                <span className="text-xs text-slate-500 font-semibold">Best of the Best · #1 Perú</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#D91E5B]/15 text-[#D91E5B] flex items-center justify-center font-extrabold text-xs">
                GOLD
              </div>
              <div>
                <span className="text-sm font-bold text-[#0A1D37] block">Condé Nast Traveler</span>
                <span className="text-xs text-slate-500 font-semibold">Gold List Sudamérica 2026</span>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Pillars of Kallpa Sanctuary */}
        <div className="space-y-6">
          <div className="space-y-1">
            <span className="eyebrow-kallpa text-[#C88A36] block">
              COMPROMISO AMBIENTAL & HUMANO
            </span>
            <h2 className="font-editorial text-2xl sm:text-4xl font-bold text-[#0A1D37]">
              {lang === 'es' ? 'Los 4 Pilares de Kallpa Sanctuary' : 'The 4 Pillars of Kallpa Sanctuary'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
              <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                <Trees className="w-5 h-5" />
              </div>
              <h3 className="font-editorial text-lg font-bold text-[#0A1D37]">
                {lang === 'es' ? '10,000 Queñuas Nativas' : '10,000 Native Queñuas'}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                {lang === 'es'
                  ? 'Reforestación activa del bosque altoandino de Polylepis para proteger el nacimiento de las aguas del santuario.'
                  : 'Active reforestation of Polylepis cloud forests protecting the mountain aquifers and bird habitats.'}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
              <div className="w-11 h-11 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="font-editorial text-lg font-bold text-[#0A1D37]">
                {lang === 'es' ? '42 Familias Quechuas' : '42 Quechua Families'}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                {lang === 'es'
                  ? 'Cooperativa de tejedoras tradicionales y guardianes del sendero con empleo digno y seguro médico integral.'
                  : 'Artisan textile guild and trail stewards receiving direct revenue and comprehensive medical coverage.'}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
              <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="font-editorial text-lg font-bold text-[#0A1D37]">
                {lang === 'es' ? '100% Geotérmico & Solar' : '100% Geothermal & Solar'}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                {lang === 'es'
                  ? 'Toda la energía térmica de las piscinas proviene de fallas volcánicas sin emisión de carbono a la atmósfera.'
                  : 'All plunge pool heating is drawn from natural volcanic underground channels with zero carbon footprint.'}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
              <div className="w-11 h-11 rounded-xl bg-rose-50 text-rose-700 flex items-center justify-center">
                <Heart className="w-5 h-5" />
              </div>
              <h3 className="font-editorial text-lg font-bold text-[#0A1D37]">
                {lang === 'es' ? '0 Plásticos de Un Solo Uso' : 'Zero Single-Use Plastics'}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                {lang === 'es'
                  ? 'Embotellado en vidrio in-situ con agua mineral de manantial filtrada por roca volcánica.'
                  : 'On-site glass bottling using natural spring waters filtered through volcanic basalt rocks.'}
              </p>
            </div>
          </div>
        </div>

        {/* 840+ Verified Reviews */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="eyebrow-kallpa text-[#C88A36] block">
                VOZ DE NUESTROS HUÉSPEDES
              </span>
              <h2 className="font-editorial text-2xl sm:text-4xl font-bold text-[#0A1D37] mt-1">
                {lang === 'es' ? '840+ Testimonios Verificados' : '840+ Verified Guest Testimonials'}
              </h2>
            </div>

            <div className="text-xs font-semibold text-slate-500">
              Puntuación general: <span className="text-[#0A1D37] font-black text-base">9.98 / 10</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {KALLPA_REVIEWS.map((rev) => (
              <div
                key={rev.id}
                className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 shadow-md hover:shadow-lg transition-all flex flex-col justify-between space-y-6"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-[#C88A36]">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
                      {rev.verifiedSource}
                    </span>
                  </div>

                  <h3 className="font-editorial text-lg font-bold text-[#0A1D37]">
                    "{rev.title}"
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                    {rev.content}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={rev.avatar}
                      alt={rev.author}
                      className="w-10 h-10 rounded-full object-cover border border-slate-200"
                    />
                    <div>
                      <span className="text-xs font-bold text-[#0A1D37] block">
                        {rev.author}
                      </span>
                      <span className="text-[10px] text-slate-500 block">
                        {rev.authorRole} · {rev.authorLocation}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
