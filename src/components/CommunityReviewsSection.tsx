import React from 'react';
import { Star, Trees, Users, Sparkles, Heart } from 'lucide-react';
import { useKallpa } from '../context/KallpaContext';
import { KALLPA_REVIEWS } from '../data/kallpaData';

export const CommunityReviewsSection: React.FC = () => {
  const { lang } = useKallpa();

  return (
    <section className="py-16 sm:py-24 bg-[#FAF9F7] border-b border-slate-200/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-16">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="eyebrow-kallpa text-[#C88A36] block">
            {lang === 'es' ? 'CONFIANZA & OPINIONES REALES' : 'GUEST REVIEWS & REPUTATION'}
          </span>
          <h2 className="font-editorial text-2xl sm:text-4xl font-bold text-[#141923] leading-tight">
            {lang === 'es'
              ? '840+ Testimonios Verificados & Máxima Distinción'
              : '840+ Verified Reviews & Global Acclaim'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Puntuación promedio de <strong className="text-[#0A1D37]">9.98 / 10</strong> otorgada por huéspedes de más de 35 países.
          </p>
        </div>

        {/* 3 Global Trust Badges Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#C88A36]/15 text-[#C88A36] flex items-center justify-center font-bold text-xl">
              ★
            </div>
            <div>
              <span className="text-sm font-bold text-[#0A1D37] block">Forbes Travel Guide</span>
              <span className="text-xs text-[#C88A36] font-semibold">★ 5.0 Star Rating 2026</span>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#0A1D37] text-white flex items-center justify-center font-extrabold text-sm font-mono">
              9.98
            </div>
            <div>
              <span className="text-sm font-bold text-[#0A1D37] block">TripAdvisor Best of Best</span>
              <span className="text-xs text-slate-500 font-semibold">#1 en Todo el Perú</span>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#D91E5B]/15 text-[#D91E5B] flex items-center justify-center font-extrabold text-xs">
              GOLD
            </div>
            <div>
              <span className="text-sm font-bold text-[#0A1D37] block">Condé Nast Traveler</span>
              <span className="text-xs text-slate-500 font-semibold">Gold List Sudamérica</span>
            </div>
          </div>
        </div>

        {/* 4 Verified Guest Reviews Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {KALLPA_REVIEWS.map((rev) => (
            <div
              key={rev.id}
              className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 shadow-md hover:shadow-lg transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-[#C88A36]">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#0A1D37] bg-slate-100 px-2.5 py-0.5 rounded-full">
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

              {/* Guest Profile & Photos */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={rev.avatar}
                    alt={rev.author}
                    className="w-10 h-10 rounded-full object-cover border border-slate-200"
                  />
                  <div>
                    <span className="text-xs font-bold text-[#0A1D37] block">{rev.author}</span>
                    <span className="text-[10px] text-slate-500">
                      {rev.authorLocation} · {rev.date}
                    </span>
                  </div>
                </div>

                {rev.guestPhotos && rev.guestPhotos.length > 0 && (
                  <div className="flex -space-x-2">
                    {rev.guestPhotos.map((photo, pIdx) => (
                      <img
                        key={pIdx}
                        src={photo}
                        alt="Foto huésped"
                        className="w-8 h-8 rounded-lg object-cover border border-white shadow-xs"
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Community & Rewilding Value Pillars */}
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-md">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex items-start gap-3">
              <Trees className="w-5 h-5 text-[#C88A36] shrink-0 mt-1" />
              <div>
                <span className="font-bold text-sm text-[#0A1D37] block">10,000 Queñuas Nativas</span>
                <span className="text-xs text-slate-500">Reforestación activa en el bosque nublado</span>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Users className="w-5 h-5 text-[#C88A36] shrink-0 mt-1" />
              <div>
                <span className="font-bold text-sm text-[#0A1D37] block">42 Familias Quechuas</span>
                <span className="text-xs text-slate-500">Cooperativa textil y empleo digno local</span>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-[#C88A36] shrink-0 mt-1" />
              <div>
                <span className="font-bold text-sm text-[#0A1D37] block">100% Geotérmico & Solar</span>
                <span className="text-xs text-slate-500">Aguas termales con cero emisión de carbono</span>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Heart className="w-5 h-5 text-[#C88A36] shrink-0 mt-1" />
              <div>
                <span className="font-bold text-sm text-[#0A1D37] block">0 Plásticos Descartables</span>
                <span className="text-xs text-slate-500">Embotellado en vidrio de manantial in-situ</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
