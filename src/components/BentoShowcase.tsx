import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Compass, Eye, Flame, Droplets } from 'lucide-react';
import { useKallpa } from '../context/KallpaContext';

export const BentoShowcase: React.FC = () => {
  const { lang, setBookingOpen } = useKallpa();

  return (
    <section className="py-20 px-6 sm:px-10 max-w-7xl mx-auto space-y-12">
      {/* SECTION HEADER */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/10">
        <div className="space-y-2">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#C5A880] font-mono font-bold flex items-center gap-2">
            <Compass className="w-3.5 h-3.5 text-[#C5A880]" />
            02 / {lang === 'es' ? 'ARQUITECTURA DE LA TIERRA Y EL CIELO' : 'EARTH & SKY ARCHITECTURE'}
          </span>
          <h2 className="font-cinzel text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
            {lang === 'es' ? 'Espacios Escultóricos de la Biósfera' : 'Biosphere Sculptural Spaces'}
          </h2>
        </div>
        <p className="max-w-md text-xs sm:text-sm text-white/70 font-light leading-relaxed">
          {lang === 'es'
            ? 'Una integración radical de cristal acústico, granito ancestral y fuentes termales geotérmicas concebida para una experiencia que desafía la gravedad.'
            : 'A radical synthesis of acoustic structural glass, ancestral granite, and geothermal hot springs engineered to defy gravity.'}
        </p>
      </div>

      {/* BENTO GRID: UNCOMMON HIGH-IMPACT LAYOUT */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {/* BENTO 1: GRAND HERO BIOSPHERE (Col span 2, row span 2) */}
        <div className="md:col-span-2 md:row-span-2 group relative rounded-3xl overflow-hidden border border-white/15 hover:border-[#C5A880]/60 transition-all duration-500 bg-[#0B1118] flex flex-col justify-between min-h-[460px] shadow-2xl">
          <img
            src="https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1600&q=88"
            alt="Pabellón Biósfera de Cristal"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 brightness-[0.75]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#06090E] via-[#06090E]/30 to-transparent pointer-events-none" />

          {/* Top Stamp */}
          <div className="relative z-10 p-6 sm:p-8 flex items-center justify-between">
            <span className="text-[10px] font-mono uppercase tracking-widest text-white/90 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/15">
              2,600 M.S.N.M. · PABELLÓN CUMBRE
            </span>
            <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white group-hover:bg-[#C5A880] group-hover:text-black transition-colors">
              <Eye className="w-4 h-4" />
            </div>
          </div>

          {/* Bottom Content */}
          <div className="relative z-10 p-6 sm:p-8 space-y-3">
            <span className="text-[10px] font-mono text-[#C5A880] uppercase font-bold tracking-widest block">
              {lang === 'es' ? 'INGENIERÍA BIOCLIMÁTICA' : 'BIOCLIMATIC ENGINEERING'}
            </span>
            <h3 className="font-cinzel text-2xl sm:text-4xl font-bold text-white leading-tight">
              {lang === 'es' ? 'Biósferas de Cristal Voladas sobre el Cañón' : 'Cantilevered Glass Biospheres'}
            </h3>
            <p className="text-xs sm:text-sm text-white/75 font-light leading-relaxed max-w-lg">
              {lang === 'es'
                ? 'Paredes acústicas de 360° que regulan la luz, chimenea de cobre y piscina termal privada a 38°C suspendida sobre el vacío.'
                : '360° dynamic acoustic glass regulating alpine illumination, with a private 38°C geothermal pool hovering over the gorge.'}
            </p>
            <div className="pt-2">
              <Link
                to="/villas"
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#C5A880] hover:text-white transition-colors"
              >
                <span>{lang === 'es' ? 'Explorar Planos & Disponibilidad' : 'Inspect Floorplan & Rates'}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* BENTO 2: RESTAURANTE ALTURA 3800 */}
        <div className="group relative rounded-3xl overflow-hidden border border-white/15 hover:border-[#F59E0B]/60 transition-all duration-500 bg-[#0B1118] flex flex-col justify-between min-h-[260px] p-6">
          <img
            src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=85"
            alt="Restaurante ALTURA 3800"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 brightness-[0.65]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#06090E] via-black/40 to-transparent pointer-events-none" />

          <div className="relative z-10 flex justify-between items-start">
            <span className="p-2 rounded-xl bg-[#F59E0B]/20 text-[#F59E0B]">
              <Flame className="w-4 h-4" />
            </span>
            <span className="text-[9px] font-mono uppercase tracking-widest text-white/70 bg-black/50 px-2.5 py-1 rounded">
              9 TIEMPOS
            </span>
          </div>

          <div className="relative z-10 space-y-1">
            <h4 className="font-cinzel text-lg sm:text-xl font-bold text-white">
              ALTURA 3800
            </h4>
            <p className="text-[11px] text-white/70 font-light line-clamp-2">
              {lang === 'es' ? 'Gastronomía de ecosistemas y cava subterránea en roca viva.' : 'Highland ecosystems tasting menu and underground rock cellar.'}
            </p>
          </div>
        </div>

        {/* BENTO 3: SAMI TERMAL & MANANTIAL */}
        <div className="group relative rounded-3xl overflow-hidden border border-white/15 hover:border-[#C5A880]/60 transition-all duration-500 bg-[#0B1118] flex flex-col justify-between min-h-[260px] p-6">
          <img
            src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1200&q=85"
            alt="SAMI Termal Spa"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 brightness-[0.65]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#06090E] via-black/40 to-transparent pointer-events-none" />

          <div className="relative z-10 flex justify-between items-start">
            <span className="p-2 rounded-xl bg-[#C5A880]/20 text-[#C5A880]">
              <Droplets className="w-4 h-4" />
            </span>
            <span className="text-[9px] font-mono uppercase tracking-widest text-white/70 bg-black/50 px-2.5 py-1 rounded">
              40°C TERMAL
            </span>
          </div>

          <div className="relative z-10 space-y-1">
            <h4 className="font-cinzel text-lg sm:text-xl font-bold text-white">
              SAMI Termal Spa
            </h4>
            <p className="text-[11px] text-white/70 font-light line-clamp-2">
              {lang === 'es' ? 'Pozas volcánicas de manantial y sanación acústica 432Hz.' : 'Natural volcanic mineral pools and 432Hz sound baths.'}
            </p>
          </div>
        </div>

        {/* BENTO 4: FUNICULAR PRIVADO DE CRISTAL */}
        <div className="group relative rounded-3xl overflow-hidden border border-white/15 hover:border-white/40 transition-all duration-500 bg-[#0B1118] flex flex-col justify-between min-h-[240px] p-6">
          <img
            src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=85"
            alt="Funicular Panorámico"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 brightness-[0.65]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#06090E] via-black/40 to-transparent pointer-events-none" />

          <div className="relative z-10">
            <span className="text-[9px] font-mono uppercase tracking-widest text-[#C5A880] font-bold">
              TRANSPORTE PRIVADO
            </span>
          </div>

          <div className="relative z-10 space-y-1">
            <h4 className="font-cinzel text-base sm:text-lg font-bold text-white">
              {lang === 'es' ? 'Funicular Panorámico' : 'Panoramic Funicular'}
            </h4>
            <p className="text-[11px] text-white/70 font-light">
              {lang === 'es' ? 'Conexión acristalada directa hacia el río sagrado.' : 'Glass tram descent to sacred river contours.'}
            </p>
          </div>
        </div>

        {/* BENTO 5: HELIPUERTO NOCTURNO & ASTRONOMÍA */}
        <div className="group relative rounded-3xl overflow-hidden border border-white/15 hover:border-white/40 transition-all duration-500 bg-[#0B1118] flex flex-col justify-between min-h-[240px] p-6">
          <img
            src="https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1200&q=85"
            alt="Helipuerto & Astronomía"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 brightness-[0.65]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#06090E] via-black/40 to-transparent pointer-events-none" />

          <div className="relative z-10">
            <span className="text-[9px] font-mono uppercase tracking-widest text-[#F59E0B] font-bold">
              ESTELAR & VIP
            </span>
          </div>

          <div className="relative z-10 space-y-1">
            <h4 className="font-cinzel text-base sm:text-lg font-bold text-white">
              {lang === 'es' ? 'Domo Astronómico & Helipuerto' : 'Observatory & Helipad'}
            </h4>
            <p className="text-[11px] text-white/70 font-light">
              {lang === 'es' ? 'Telescopio de investigación y helipuerto nocturno.' : 'Research-grade telescope & night-rated private helipad.'}
            </p>
          </div>
        </div>
      </div>

      {/* ACTION BANNER */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#0B141E] to-[#06090E] border border-white/15 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
        <div className="space-y-1">
          <span className="text-xs font-mono text-[#C5A880] uppercase font-bold block">
            {lang === 'es' ? 'EXPERIENCIA DE ALTA GAMA PERSONALIZADA' : 'BESPOKE HIGH-END SANCTUARY'}
          </span>
          <h4 className="font-cinzel text-xl sm:text-2xl font-bold text-white">
            {lang === 'es' ? '¿Deseas personalizar tu estadía con vuelos en helicóptero o tren Hiram Bingham?' : 'Customizing your arrival with helicopter or Hiram Bingham Pullman train?'}
          </h4>
        </div>
        <button
          type="button"
          onClick={() => setBookingOpen(true)}
          className="py-3 px-6 rounded-xl bg-white text-[#06090E] hover:bg-[#C5A880] hover:text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md shrink-0 cursor-pointer"
        >
          {lang === 'es' ? 'Diseñar mi Estadía' : 'Customize My Stay'}
        </button>
      </div>
    </section>
  );
};
