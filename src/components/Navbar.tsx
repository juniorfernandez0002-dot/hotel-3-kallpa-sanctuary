import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Menu, X, Sparkles, Phone } from 'lucide-react';
import { BrandLogoKallpa } from './BrandLogoKallpa';
import { useKallpa } from '../context/KallpaContext';

export const Navbar: React.FC = () => {
  const { lang, setLang, currency, setCurrency, setBookingOpen } = useKallpa();
  const location = useLocation();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'villas', path: '/villas', label: lang === 'es' ? 'Biósferas' : 'Biospheres' },
    { id: 'buyout', path: '/ofertas', label: lang === 'es' ? 'Buyout Imperial' : 'Imperial Buyout', badge: 'S/ 52k' },
    { id: 'gastronomia', path: '/gastronomia', label: lang === 'es' ? 'Gastronomía' : 'Dining' },
    { id: 'spa', path: '/spa', label: lang === 'es' ? 'Spa Termal' : 'Thermal Spa' },
    { id: 'comunidad', path: '/comunidad', label: lang === 'es' ? 'Reseñas' : 'Reviews', badge: '9.98' },
    { id: 'cuotas', path: '/cuotas', label: lang === 'es' ? 'Cuotas 0%' : '0% Splits' },
  ];

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-2xs">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-18 sm:h-20 flex items-center justify-between gap-3">
        {/* LEFT: HERALDIC EMBLEM & BRAND TITLE */}
        <Link
          to="/"
          className="flex items-center gap-2.5 sm:gap-3 shrink-0 group focus:outline-none"
          aria-label="Kallpa Sanctuary Machu Picchu"
        >
          <BrandLogoKallpa className="w-10 h-10 transition-transform duration-300 group-hover:scale-105 shrink-0" />
          <div className="leading-tight text-left">
            <span className="font-editorial text-lg sm:text-2xl font-bold tracking-wider text-[#0A1D37] block">
              KALLPA
            </span>
            <span className="text-[8px] sm:text-[9px] font-extrabold uppercase tracking-[0.22em] text-[#C88A36] block mt-0.5">
              SANCTUARY · MACHU PICCHU
            </span>
          </div>
        </Link>

        {/* CENTER: DESKTOP SINGLE-LINE NAVIGATION */}
        <nav className="hidden lg:flex items-center gap-3.5 xl:gap-6 text-[11px] xl:text-xs font-bold uppercase tracking-wider text-[#0A1D37]">
          {navLinks.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.id}
                to={item.path}
                className={`relative py-2 whitespace-nowrap transition-colors hover:text-[#C88A36] flex items-center gap-1.5 ${
                  isActive ? 'text-[#C88A36] font-black' : ''
                }`}
              >
                <span>{item.label}</span>
                {item.badge && (
                  <span
                    className={`px-1.5 py-0.5 rounded text-[9px] font-black ${
                      item.id === 'buyout'
                        ? 'bg-[#D91E5B] text-white shadow-2xs'
                        : 'bg-amber-100 text-[#0A1D37]'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
                {isActive && (
                  <span className="absolute bottom-0 inset-x-0 h-0.5 bg-[#C88A36] rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* RIGHT: CONTROLS & PRIMARY ACTION */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          {/* Currency Toggle */}
          <div className="flex items-center bg-slate-100 rounded-full p-0.5 border border-slate-200 text-[10px] font-extrabold">
            <button
              type="button"
              onClick={() => setCurrency('PEN')}
              className={`px-2 py-0.5 rounded-full transition-colors cursor-pointer ${
                currency === 'PEN' ? 'bg-[#0A1D37] text-white shadow-xs' : 'text-slate-600 hover:text-[#0A1D37]'
              }`}
            >
              PEN S/
            </button>
            <button
              type="button"
              onClick={() => setCurrency('USD')}
              className={`px-2 py-0.5 rounded-full transition-colors cursor-pointer ${
                currency === 'USD' ? 'bg-[#0A1D37] text-white shadow-xs' : 'text-slate-600 hover:text-[#0A1D37]'
              }`}
            >
              USD$
            </button>
          </div>

          {/* Language Selector */}
          <div className="flex items-center gap-1 text-[11px] font-bold text-slate-500">
            <button
              type="button"
              onClick={() => setLang('es')}
              className={`cursor-pointer transition-colors ${
                lang === 'es' ? 'text-[#0A1D37] underline underline-offset-2 font-black' : 'hover:text-[#0A1D37]'
              }`}
            >
              ES
            </button>
            <span>/</span>
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`cursor-pointer transition-colors ${
                lang === 'en' ? 'text-[#0A1D37] underline underline-offset-2 font-black' : 'hover:text-[#0A1D37]'
              }`}
            >
              EN
            </button>
          </div>

          {/* Primary Action Button */}
          <button
            type="button"
            onClick={() => setBookingOpen(true)}
            className="px-5 py-2.5 rounded-full bg-[#0A1D37] hover:bg-[#C88A36] text-white font-extrabold text-xs uppercase tracking-wider transition-all duration-300 flex items-center gap-2 cursor-pointer shadow-sm hover:shadow-md whitespace-nowrap"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#F6D37A]" />
            <span>{lang === 'es' ? 'RESERVAR' : 'BOOK STAY'}</span>
            <ArrowRight className="w-3.5 h-3.5 text-white/80" />
          </button>
        </div>

        {/* MOBILE CONTROLS */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            onClick={() => setBookingOpen(true)}
            className="px-3.5 py-1.5 rounded-full bg-[#0A1D37] text-white text-[10px] font-extrabold uppercase tracking-wider"
          >
            RESERVAR
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Abrir menú"
            className="p-2 rounded-lg text-[#0A1D37] hover:bg-slate-100"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* MOBILE FULL-SCREEN DRAWER */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-20 bg-white border-b border-slate-200 p-6 shadow-xl space-y-4">
          <div className="space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.id}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between text-base font-bold text-[#0A1D37] py-2.5 border-b border-slate-100"
              >
                <span>{link.label}</span>
                {link.badge && (
                  <span className="px-2 py-0.5 rounded-full bg-[#C88A36] text-white text-[10px] font-bold">
                    {link.badge}
                  </span>
                )}
              </Link>
            ))}
          </div>

          <div className="pt-4 flex items-center justify-between border-t border-slate-100">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
              <span>Moneda:</span>
              <button
                type="button"
                onClick={() => setCurrency('PEN')}
                className={currency === 'PEN' ? 'font-black text-[#0A1D37]' : ''}
              >
                PEN S/
              </button>
              <span>|</span>
              <button
                type="button"
                onClick={() => setCurrency('USD')}
                className={currency === 'USD' ? 'font-black text-[#0A1D37]' : ''}
              >
                USD$
              </button>
            </div>
            <a
              href="https://wa.me/51986849173"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 text-xs font-bold text-[#25D366]"
            >
              <Phone className="w-4 h-4" />
              <span>WhatsApp VIP</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
