import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  MapPin,
  Calendar,
  Users,
  CreditCard,
  ArrowRight,
  Sparkles,
  ShieldCheck,
} from 'lucide-react';
import { useKallpa } from '../context/KallpaContext';

export const HeroStage: React.FC = () => {
  const { lang, setBookingOpen, setTargetVillaId } = useKallpa();
  const navigate = useNavigate();

  const [activeSlide, setActiveSlide] = useState(0);
  const [propertyChoice, setPropertyChoice] = useState('all');
  const [checkIn, setCheckIn] = useState('2026-11-20');
  const checkOut = '2026-11-24';
  const [guests, setGuests] = useState('2');

  const slides = [
    {
      id: 'biosferas',
      label: lang === 'es' ? 'Biósferas de Cristal (38°C)' : 'Glass Biospheres',
      eyebrow: 'MACHU PICCHU & VALLE SAGRADO · ELEVACIÓN 2,430M',
      titleLead: lang === 'es' ? 'El Lujo Más Allá' : 'Luxury Beyond',
      titleHighlight: lang === 'es' ? 'de las Nubes' : 'the Sacred Clouds',
      subtitle:
        lang === 'es'
          ? '6 Biósferas de cristal suspendidas sobre el cañón del Urubamba con piscinas termales a 38°C, helipuerto ICAO propio y mayordomía quechua 24/7.'
          : '6 Suspended glass biospheres over the Urubamba gorge with private 38°C volcanic plunge pools, private helipad and 24/7 personal Quechua butlers.',
      image: '/images/hotel/hero-sanctuary-pool.jpg',
      badge: lang === 'es' ? 'TEMPORADA SOLSTICIO · -35% DIRECTO' : 'SOLSTICE SEASON · -35% OFF',
      primaryAction: {
        label: lang === 'es' ? 'EXPLORAR BIÓSFERAS' : 'EXPLORE BIOSPHERES',
        link: '/villas',
      },
    },
    {
      id: 'buyout',
      label: lang === 'es' ? 'Buyout Imperial (S/ 52,500)' : 'Imperial Buyout ($14k)',
      eyebrow: 'ESTADÍA CUMBRE · SANTUARIO A PUERTA CERRADA · HASTA 8 HUÉSPEDES',
      titleLead: lang === 'es' ? 'El Buyout Imperial' : 'Private Imperial',
      titleHighlight: lang === 'es' ? 'de Machu Picchu' : 'Sanctuary Buyout',
      subtitle:
        lang === 'es'
          ? '3 Biósferas completas privatizadas, 2 vuelos en helicóptero bimotor ida y vuelta Cusco — Kallpa, chef privado 24/7 y acceso arqueológico exclusivo al alba por S/ 52,500 PEN.'
          : '3 Entire biospheres, 2 twin-engine helicopter charters, 24/7 dedicated private chef, and exclusive dawn archaeology at Machu Picchu for $14,000 USD.',
      image: '/images/hotel/suite-master-king.jpg',
      badge: 'S/ 52,500 PEN · 12 CUOTAS SIN INTERESES',
      primaryAction: {
        label: lang === 'es' ? 'VER BUYOUT IMPERIAL' : 'VIEW IMPERIAL BUYOUT',
        link: '/ofertas',
      },
    },
    {
      id: 'helicopter',
      label: lang === 'es' ? 'Llegada en Helicóptero' : 'Helicopter Charter',
      eyebrow: 'HELIPUERTO CERTIFICADO ICAO SPKP · 18 MIN DESDE CUSCO',
      titleLead: lang === 'es' ? 'Vuelo Panorámico' : 'Scenic Aerial Flight',
      titleHighlight: lang === 'es' ? 'Sobre los Glaciares' : 'Above the Glaciers',
      subtitle:
        lang === 'es'
          ? 'Sobrevuelo panorámico sobre los nevados Verónica y Salkantay en helicóptero bimotor Eurocopter con champaña a bordo y aterrizaje directo en el helipuerto del santuario.'
          : 'Scenic flyover of snow-capped Verónica and Salkantay in a private twin-engine Eurocopter with champagne, landing directly on our clifftop helipad.',
      image: '/images/hotel/sacred-valley-andes.jpg',
      badge: lang === 'es' ? 'CONCIERGE AÉREO VIP' : 'VIP AERIAL ACCESS',
      primaryAction: {
        label: lang === 'es' ? 'VER EXPEDICIONES' : 'VIEW EXPEDITIONS',
        link: '/villas',
      },
    },
  ];

  const current = slides[activeSlide];

  // Auto-rotate hero every 8 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 8500);
    return () => clearInterval(timer);
  }, [slides.length]);

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (propertyChoice === 'buyout') {
      setTargetVillaId('buyout-imperial');
    }
    setBookingOpen(true);
  };

  return (
    <section className="relative w-full pt-20 overflow-hidden bg-[#FAF9F7]">
      {/* 1. MONUMENTAL FULL-WIDTH VISUAL THEATER (85vh) */}
      <div className="relative h-[82vh] min-h-[580px] max-h-[780px] w-full overflow-hidden">
        {/* Background Photo */}
        <img
          key={current.image}
          src={current.image}
          alt={current.titleLead}
          className="w-full h-full object-cover transition-all duration-1000 scale-100"
        />

        {/* Luminous Warm Vignette Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A1D37]/90 via-[#0A1D37]/35 to-black/30" />
        <div className="absolute inset-0 bg-radial from-transparent via-transparent to-black/40" />

        {/* Center Editorial Stage */}
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-4 sm:px-6 max-w-5xl mx-auto space-y-5 pb-16">
          {/* Eyebrow Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/30 text-white text-[11px] font-extrabold uppercase tracking-[0.22em] shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#F6D37A]" />
            <span>{current.eyebrow}</span>
          </div>

          {/* Monumental Headline */}
          <h1 className="font-editorial text-4xl sm:text-6xl lg:text-[4.6rem] font-bold text-white leading-[1.06] tracking-tight drop-shadow-md">
            {current.titleLead} <br />
            <span className="text-[#F6D37A] italic font-normal font-garamond text-5xl sm:text-7xl lg:text-[5.4rem]">
              {current.titleHighlight}
            </span>
          </h1>

          {/* Editorial Subtitle */}
          <p className="text-sm sm:text-base text-slate-100 max-w-2xl mx-auto leading-relaxed drop-shadow-sm font-medium">
            {current.subtitle}
          </p>

          {/* Dual Action Buttons */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => navigate(current.primaryAction.link)}
              className="px-7 py-3.5 rounded-full bg-[#C88A36] hover:bg-[#AE7225] text-white font-extrabold text-xs uppercase tracking-wider shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2 cursor-pointer"
            >
              <span>{current.primaryAction.label}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => {
                setTargetVillaId('buyout-imperial');
                setBookingOpen(true);
              }}
              className="px-6 py-3.5 rounded-full bg-white/20 hover:bg-white/30 text-white font-extrabold text-xs uppercase tracking-wider backdrop-blur-md border border-white/35 transition-all shadow-md cursor-pointer"
            >
              <span>BUYOUT IMPERIAL S/ 52,500</span>
            </button>
          </div>
        </div>

        {/* Interactive Experience Selector Pills (Bottom of Theater) */}
        <div className="absolute bottom-16 sm:bottom-20 inset-x-0 z-20 flex items-center justify-center gap-2 px-4">
          <div className="bg-black/40 backdrop-blur-md p-1 rounded-full border border-white/20 flex items-center gap-1">
            {slides.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setActiveSlide(idx)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  activeSlide === idx
                    ? 'bg-white text-[#0A1D37] shadow-sm'
                    : 'text-white/80 hover:text-white hover:bg-white/10'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 2. THE INTEGRATED SINGLE-LINE LUXURY BOOKING PILL (Floating Cleanly) */}
      <div className="relative z-30 max-w-6xl mx-auto px-4 sm:px-6 -mt-10 sm:-mt-12">
        <form
          onSubmit={handleBookingSubmit}
          className="bg-white rounded-2xl sm:rounded-full shadow-[0_16px_50px_rgba(10,29,55,0.15)] border border-slate-200/90 p-3 sm:p-3.5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-2 sm:gap-3 items-center"
        >
          {/* 1. Destination / Biosphere */}
          <div className="lg:col-span-3 px-4 py-2 bg-slate-50 rounded-xl sm:rounded-full border border-slate-100 flex items-center gap-2.5">
            <MapPin className="w-4 h-4 text-[#C88A36] shrink-0" />
            <div className="min-w-0 flex-1">
              <span className="block text-[9px] font-extrabold uppercase tracking-wider text-slate-500">
                Experiencia o Villa
              </span>
              <select
                value={propertyChoice}
                onChange={(e) => setPropertyChoice(e.target.value)}
                className="w-full text-xs font-bold text-[#0A1D37] bg-transparent focus:outline-none cursor-pointer truncate"
              >
                <option value="all">Todas las Biósferas (2,600m)</option>
                <option value="glass">Biósfera Cristal & Neblinas</option>
                <option value="canopy">Santuario Dosel & Árboles</option>
                <option value="buyout">Buyout Imperial Privado (S/ 52,500)</option>
              </select>
            </div>
          </div>

          {/* 2. Dates */}
          <div className="lg:col-span-3 px-4 py-2 bg-slate-50 rounded-xl sm:rounded-full border border-slate-100 flex items-center gap-2.5 relative hover:bg-slate-100 transition-colors">
            <Calendar className="w-4 h-4 text-[#C88A36] shrink-0" />
            <div className="min-w-0 flex-1">
              <span className="block text-[9px] font-extrabold uppercase tracking-wider text-slate-500">
                Fechas de Estadía
              </span>
              <span className="num-tabular text-xs font-bold text-[#0A1D37] block truncate">
                {checkIn.split('-')[2] || '20'} NOV — {checkOut.split('-')[2] || '24'} NOV 2026
              </span>
            </div>
            <input
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
            />
          </div>

          {/* 3. Guests */}
          <div className="lg:col-span-2 px-4 py-2 bg-slate-50 rounded-xl sm:rounded-full border border-slate-100 flex items-center gap-2.5">
            <Users className="w-4 h-4 text-[#C88A36] shrink-0" />
            <div className="min-w-0 flex-1">
              <span className="block text-[9px] font-extrabold uppercase tracking-wider text-slate-500">
                Huéspedes
              </span>
              <select
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="w-full text-xs font-bold text-[#0A1D37] bg-transparent focus:outline-none cursor-pointer"
              >
                <option value="2">2 Huéspedes</option>
                <option value="4">4 Huéspedes</option>
                <option value="8">8 Huéspedes (Buyout)</option>
              </select>
            </div>
          </div>

          {/* 4. Financing 0% */}
          <div className="lg:col-span-2 px-3 py-2 bg-slate-50 rounded-xl sm:rounded-full border border-slate-100 flex items-center gap-2">
            <CreditCard className="w-4 h-4 text-[#C88A36] shrink-0" />
            <div className="min-w-0 flex-1 leading-tight">
              <span className="block text-[9px] font-extrabold uppercase tracking-wider text-[#D91E5B]">
                12 Cuotas 0%
              </span>
              <span className="text-[10px] font-bold text-[#0A1D37] block truncate">
                BCP, BBVA, Interbank
              </span>
            </div>
          </div>

          {/* 5. CTA Button */}
          <div className="lg:col-span-2">
            <button
              type="submit"
              className="w-full py-3.5 px-4 rounded-xl sm:rounded-full bg-[#0A1D37] hover:bg-[#C88A36] text-white font-black text-xs uppercase tracking-wider transition-colors shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>{lang === 'es' ? 'BUSCAR' : 'SEARCH'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>

        {/* Assurance Note */}
        <div className="mt-3 text-center flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-slate-500">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#C88A36]" />
            <span>TCEA 0.00% con tarjetas de crédito peruanas</span>
          </span>
          <span className="text-slate-300">·</span>
          <span>Helipuerto ICAO SPKP certificado</span>
          <span className="text-slate-300">·</span>
          <span>Cancelación flexible 48h garantizada</span>
        </div>
      </div>
    </section>
  );
};
