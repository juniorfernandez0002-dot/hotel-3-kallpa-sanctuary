import React, { useState } from 'react';
import { Star, ShieldCheck, Heart, Award, MessageCircle } from 'lucide-react';
import { useKallpa } from '../context/KallpaContext';
import { VERIFIED_REVIEWS } from '../data/kallpaData';

export const CommunityAndReviewsSection: React.FC = () => {
  const { lang, buildWhatsAppUrl } = useKallpa();
  const [activeFilter, setActiveFilter] = useState<'all' | 'honeymoon' | 'gourmet' | 'csuite'>('all');

  const filteredReviews = VERIFIED_REVIEWS.filter((rev) => {
    if (activeFilter === 'honeymoon') return rev.id === 'rev-1' || rev.id === 'rev-3';
    if (activeFilter === 'gourmet') return rev.id === 'rev-1' || rev.id === 'rev-4';
    if (activeFilter === 'csuite') return rev.id === 'rev-2';
    return true;
  });

  const handleShareStory = () => {
    const text =
      lang === 'es'
        ? 'Hola KALLPA Concierge, deseo compartir mi reseña y fotografías de mi estadía en el santuario.'
        : 'Hello KALLPA Concierge, I would like to submit my guest review and stay photos.';
    window.open(buildWhatsAppUrl(text), '_blank');
  };

  return (
    <section className="py-20 px-6 sm:px-10 max-w-7xl mx-auto space-y-16">
      {/* 1. SECTION HEADER WITH GLOBAL PRESS TRUST ENDORSEMENTS */}
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/10">
          <div className="space-y-2">
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#C5A880] font-mono font-bold flex items-center gap-2">
              <Award className="w-3.5 h-3.5 text-[#C5A880]" />
              03 / {lang === 'es' ? 'RESPALDO GLOBAL & COMUNIDAD DE VIAJEROS' : 'GLOBAL ENDORSEMENTS & COMMUNITY'}
            </span>
            <h2 className="font-cinzel text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
              {lang === 'es' ? 'La Voz de Nuestros Huéspedes' : 'Verified Guest Chronicles'}
            </h2>
          </div>
          <p className="max-w-md text-xs sm:text-sm text-white/70 font-light leading-relaxed">
            {lang === 'es'
              ? 'Más de 840 reseñas verificadas y el reconocimiento unánime de las guías de hospitalidad más rigurosas del mundo.'
              : 'Over 840 verified traveler accounts and unanimous top-tier accolades from the world’s most stringent luxury rating authorities.'}
          </p>
        </div>

        {/* TRUST BANNER: 3 MAJOR GLOBAL AWARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl bg-[#0B1118] border border-white/10 flex items-center gap-4 glow-emerald">
            <div className="p-3 rounded-xl bg-[#F59E0B]/20 text-[#F59E0B] font-bold text-lg font-mono">
              ★ 5.0
            </div>
            <div>
              <span className="text-xs font-bold text-white block">Forbes Travel Guide 2026</span>
              <span className="text-[11px] text-white/50 block">Calificación Cinco Estrellas Oficial</span>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-[#0B1118] border border-white/10 flex items-center gap-4 glow-emerald">
            <div className="p-3 rounded-xl bg-[#C5A880]/20 text-[#C5A880] font-bold text-lg font-mono">
              99.8
            </div>
            <div>
              <span className="text-xs font-bold text-white block">Condé Nast Gold List</span>
              <span className="text-[11px] text-white/50 block">#1 Resort de Lujo en Sudamérica</span>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-[#0B1118] border border-white/10 flex items-center gap-4 glow-emerald">
            <div className="p-3 rounded-xl bg-[#C5A880]/20 text-[#C5A880] font-bold text-lg font-mono">
              9.98
            </div>
            <div>
              <span className="text-xs font-bold text-white block">TripAdvisor Travellers' Choice</span>
              <span className="text-[11px] text-white/50 block">Best of the Best 2026 · 840+ Reseñas</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. FILTER TABS FOR REVIEWS */}
      <div className="flex items-center gap-3 sm:gap-6 border-b border-white/10 pb-3 overflow-x-auto no-scrollbar text-xs">
        <button
          type="button"
          onClick={() => setActiveFilter('all')}
          className={`pb-2 uppercase tracking-wider font-mono text-[11px] transition-colors cursor-pointer whitespace-nowrap ${
            activeFilter === 'all' ? 'text-[#C5A880] font-bold border-b-2 border-[#C5A880]' : 'text-white/50 hover:text-white'
          }`}
        >
          {lang === 'es' ? 'Todas las Crónicas (840)' : 'All Reviews (840)'}
        </button>
        <button
          type="button"
          onClick={() => setActiveFilter('honeymoon')}
          className={`pb-2 uppercase tracking-wider font-mono text-[11px] transition-colors cursor-pointer whitespace-nowrap ${
            activeFilter === 'honeymoon' ? 'text-[#C5A880] font-bold border-b-2 border-[#C5A880]' : 'text-white/50 hover:text-white'
          }`}
        >
          {lang === 'es' ? 'Lunas de Miel & Romance' : 'Honeymoon & Romance'}
        </button>
        <button
          type="button"
          onClick={() => setActiveFilter('gourmet')}
          className={`pb-2 uppercase tracking-wider font-mono text-[11px] transition-colors cursor-pointer whitespace-nowrap ${
            activeFilter === 'gourmet' ? 'text-[#C5A880] font-bold border-b-2 border-[#C5A880]' : 'text-white/50 hover:text-white'
          }`}
        >
          {lang === 'es' ? 'Alta Gastronomía & Cava' : 'Culinary & Cellar'}
        </button>
        <button
          type="button"
          onClick={() => setActiveFilter('csuite')}
          className={`pb-2 uppercase tracking-wider font-mono text-[11px] transition-colors cursor-pointer whitespace-nowrap ${
            activeFilter === 'csuite' ? 'text-[#C5A880] font-bold border-b-2 border-[#C5A880]' : 'text-white/50 hover:text-white'
          }`}
        >
          {lang === 'es' ? 'Cumbres C-Suite & Helipuerto' : 'C-Suite Summits'}
        </button>
      </div>

      {/* 3. VERIFIED REVIEWS CARDS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredReviews.map((rev) => (
          <div
            key={rev.id}
            className="p-6 sm:p-8 rounded-3xl bg-[#0B1118] border border-white/10 hover:border-white/30 transition-all duration-300 space-y-6 flex flex-col justify-between shadow-xl"
          >
            <div className="space-y-4">
              {/* Header: Author + Source Stamp */}
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <img
                    src={rev.avatar}
                    alt={rev.author}
                    className="w-12 h-12 rounded-full object-cover border-2 border-[#C5A880]/50"
                  />
                  <div>
                    <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                      {rev.author}
                      <ShieldCheck className="w-3.5 h-3.5 text-[#C5A880]" />
                    </h3>
                    <span className="text-[11px] text-white/50 block font-mono">
                      {rev.authorLocation} &middot; {rev.authorRole}
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <div className="flex items-center gap-0.5 text-[#F59E0B]">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="text-[9px] font-mono text-[#C5A880] block mt-0.5 font-bold uppercase">
                    {rev.verifiedSource}
                  </span>
                </div>
              </div>

              {/* Title & Content */}
              <div className="space-y-2">
                <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest block">
                  Estadía en: {rev.villaStayed} &middot; {rev.date}
                </span>
                <h4 className="font-editorial text-xl font-light text-white leading-snug italic">
                  "{rev.title}"
                </h4>
                <p className="text-xs text-white/70 leading-relaxed font-light">
                  {rev.content}
                </p>
              </div>

              {/* Guest Photos Attached */}
              {rev.guestPhotos.length > 0 && (
                <div className="pt-2">
                  <span className="text-[9px] font-mono text-white/40 uppercase tracking-wider block mb-2">
                    Fotografías tomadas por el huésped:
                  </span>
                  <div className="flex gap-2">
                    {rev.guestPhotos.map((photo, pIdx) => (
                      <img
                        key={pIdx}
                        src={photo}
                        alt="Guest stay perspective"
                        className="w-20 h-16 rounded-xl object-cover border border-white/10 brightness-90 hover:brightness-100 transition-all cursor-pointer"
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* 4. COMMUNITY IMPACT & CULTURAL PRESERVATION BENTO */}
      <div className="rounded-3xl bg-gradient-to-br from-[#0B141E] via-[#080D14] to-[#04070A] border border-[#C5A880]/30 p-8 sm:p-12 space-y-8 shadow-2xl">
        <div className="max-w-2xl space-y-2">
          <span className="text-[10px] font-mono text-[#C5A880] uppercase tracking-[0.25em] font-bold block flex items-center gap-2">
            <Heart className="w-3.5 h-3.5 text-[#C5A880]" />
            {lang === 'es' ? 'IMPACTO SOCIAL & HERENCIA QUECHUA' : 'SOCIAL IMPACT & ANCESTRAL HERITAGE'}
          </span>
          <h3 className="font-cinzel text-2xl sm:text-4xl font-bold text-white">
            {lang === 'es' ? 'Guardianes del Valle Sagrado' : 'Stewards of the Sacred Valley'}
          </h3>
          <p className="text-xs sm:text-sm text-white/70 font-light leading-relaxed">
            {lang === 'es'
              ? 'El ultra lujo solo tiene sentido cuando regenera el territorio que habita. En KALLPA, el 2% de cada estadía financia directamente proyectos de educación y reforestación.'
              : 'Ultra-luxury is only truly profound when it regenerates its surrounding sanctuary. 2% of every guest stay directly supports indigenous education and cloud forest rewilding.'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs text-white/80">
          <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2">
            <span className="text-2xl font-mono font-bold text-[#C5A880] block">10,000+</span>
            <h5 className="font-semibold text-white">Queñuas Reforestadas</h5>
            <p className="text-[11px] text-white/60 leading-relaxed">
              Árboles nativos sembrados en la cuenca alta para asegurar el agua pura de Machu Picchu y el hábitat del oso de anteojos.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2">
            <span className="text-2xl font-mono font-bold text-[#F59E0B] block">60 Familias</span>
            <h5 className="font-semibold text-white">Cooperativa Textil Chinchero</h5>
            <p className="text-[11px] text-white/60 leading-relaxed">
              Empleo justo y preservación de técnicas de tejido ancestral en telar de cintura con tintes botánicos naturales.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2">
            <span className="text-2xl font-mono font-bold text-white block">100% Geotermia</span>
            <h5 className="font-semibold text-white">Energía Limpia Autogenerada</h5>
            <p className="text-[11px] text-white/60 leading-relaxed">
              Toda la climatización de piscinas y calefacción de pisos se abastece del calor natural de la tierra sin quemar hidrocarburos.
            </p>
          </div>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10">
          <span className="text-xs text-white/60 font-light">
            {lang === 'es' ? '¿Deseas visitar el vivero de orquídeas o la cooperativa textil durante tu estadía?' : 'Interested in visiting the orchid sanctuary or weaving cooperative?'}
          </span>
          <button
            type="button"
            onClick={handleShareStory}
            className="py-2.5 px-5 rounded-xl border border-white/20 hover:border-[#C5A880] text-white hover:text-[#C5A880] text-xs font-mono uppercase tracking-wider transition-colors flex items-center gap-2 cursor-pointer"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>{lang === 'es' ? 'Coordinar con Concierge Comunitario' : 'Speak with Community Butler'}</span>
          </button>
        </div>
      </div>
    </section>
  );
};
