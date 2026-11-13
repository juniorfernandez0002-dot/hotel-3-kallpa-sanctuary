import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Mail, Phone, MapPin } from 'lucide-react';
import { BrandLogoKallpa } from './BrandLogoKallpa';
import { BankBadge } from './OfficialBankBadges';
import {
  InstagramIcon,
  FacebookIcon,
  YouTubeIcon,
  TikTokIcon,
  WhatsAppLogo,
} from './SocialIcons';
import { useKallpa } from '../context/KallpaContext';

export const Footer: React.FC = () => {
  const { lang, setBookingOpen } = useKallpa();

  return (
    <footer className="bg-[#0A1D37] text-white pt-16 sm:pt-20 pb-12 border-t border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
        {/* LEVEL 1: BRAND MANIFESTO & CLUB KALLPA INVITATION */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-white/10 items-center">
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-center gap-3">
              <BrandLogoKallpa className="w-10 h-10" light />
              <div>
                <span className="font-editorial text-2xl font-bold tracking-wider block">
                  KALLPA SANCTUARY
                </span>
                <span className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#F6D37A]">
                  MACHU PICCHU & VALLE SAGRADO · PERÚ
                </span>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed font-normal">
              {lang === 'es'
                ? 'El primer refugio de cristal bioclimático suspendido en el bosque nublado de Machu Picchu. Integración sagrada entre piscinas termales a 38°C, vuelos en helicóptero bimotor y custodia comunitaria de 10,000 queñuas reforestadas.'
                : 'The premier bioclimatic glass sanctuary cantilevered over the Machu Picchu cloud forest. 38°C volcanic plunge pools, helicopter transfers, and community rewilding of 10,000 native queñuas.'}
            </p>
          </div>

          <div className="lg:col-span-5 bg-white/5 border border-white/15 rounded-2xl p-5 sm:p-6 backdrop-blur-sm">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#F6D37A] block mb-1">
              CLUB PRIVADO KALLPA · -15% DTO
            </span>
            <h4 className="text-sm font-bold text-white mb-2">
              {lang === 'es' ? 'Acceso preferente y beneficios directos' : 'VIP Preferred Access & Direct Benefits'}
            </h4>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder={lang === 'es' ? 'Su correo para código VIP...' : 'Your email for VIP code...'}
                className="flex-1 bg-black/40 border border-white/20 rounded-lg px-3.5 py-2 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-[#C88A36]"
              />
              <button
                type="button"
                onClick={() => setBookingOpen(true)}
                className="px-4 py-2 bg-[#C88A36] hover:bg-[#AE7225] text-white rounded-lg text-xs font-extrabold uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap"
              >
                {lang === 'es' ? 'Unirse' : 'Join'}
              </button>
            </div>
          </div>
        </div>

        {/* LEVEL 2: 5 STRUCTURED DIRECTORY COLUMNS */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 py-8 border-b border-white/10 text-xs">
          {/* Col 1: Villas */}
          <div className="space-y-3">
            <h5 className="font-bold uppercase tracking-wider text-[#F6D37A]">
              Biósferas & Villas
            </h5>
            <ul className="space-y-2 text-slate-300">
              <li>
                <Link to="/villas" className="hover:text-white transition-colors">
                  Pabellón Biósfera de Cristal
                </Link>
              </li>
              <li>
                <Link to="/villas" className="hover:text-white transition-colors">
                  Santuario Dosel & Árboles
                </Link>
              </li>
              <li>
                <Link to="/villas" className="hover:text-white transition-colors">
                  Residencia Acantilado Río
                </Link>
              </li>
              <li>
                <Link to="/villas" className="hover:text-white transition-colors">
                  Master Suite Ciudadela Inca
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 2: Ofertas */}
          <div className="space-y-3">
            <h5 className="font-bold uppercase tracking-wider text-[#F6D37A]">
              Paquetes & Buyout
            </h5>
            <ul className="space-y-2 text-slate-300">
              <li>
                <Link to="/ofertas" className="hover:text-white transition-colors">
                  Buyout Imperial (S/ 52,500)
                </Link>
              </li>
              <li>
                <Link to="/ofertas" className="hover:text-white transition-colors">
                  Expedición Solsticio Heli
                </Link>
              </li>
              <li>
                <Link to="/ofertas" className="hover:text-white transition-colors">
                  Travesía Belmond Hiram Bingham
                </Link>
              </li>
              <li>
                <Link to="/cuotas" className="hover:text-white transition-colors">
                  12 Cuotas Sin Intereses
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Gastronomía & Spa */}
          <div className="space-y-3">
            <h5 className="font-bold uppercase tracking-wider text-[#F6D37A]">
              Gastronomía & Spa
            </h5>
            <ul className="space-y-2 text-slate-300">
              <li>
                <Link to="/gastronomia" className="hover:text-white transition-colors">
                  Restaurante ALTURA 3800
                </Link>
              </li>
              <li>
                <Link to="/gastronomia" className="hover:text-white transition-colors">
                  Cava en Roca Volcánica
                </Link>
              </li>
              <li>
                <Link to="/spa" className="hover:text-white transition-colors">
                  Pozas Termales a 38°C & 40°C
                </Link>
              </li>
              <li>
                <Link to="/spa" className="hover:text-white transition-colors">
                  Sanación Sonora Andina 432Hz
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Comunidad */}
          <div className="space-y-3">
            <h5 className="font-bold uppercase tracking-wider text-[#F6D37A]">
              Comunidad & Impacto
            </h5>
            <ul className="space-y-2 text-slate-300">
              <li>
                <Link to="/comunidad" className="hover:text-white transition-colors">
                  10,000 Queñuas Reforestadas
                </Link>
              </li>
              <li>
                <Link to="/comunidad" className="hover:text-white transition-colors">
                  Cooperativa Textil Quechua
                </Link>
              </li>
              <li>
                <Link to="/comunidad" className="hover:text-white transition-colors">
                  840+ Reseñas Verificadas (9.98)
                </Link>
              </li>
              <li>
                <Link to="/comunidad" className="hover:text-white transition-colors">
                  Energía 100% Geotérmica & Solar
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 5: Contacto */}
          <div className="space-y-3 col-span-2 sm:col-span-1">
            <h5 className="font-bold uppercase tracking-wider text-[#F6D37A]">
              Ubicación & Concierge
            </h5>
            <div className="space-y-2 text-slate-300 text-xs">
              <p className="flex items-start gap-1.5">
                <MapPin className="w-4 h-4 text-[#C88A36] shrink-0 mt-0.5" />
                <span>Valle Sagrado & Machu Picchu, Cusco, Perú (Helipuerto ICAO SPKP)</span>
              </p>
              <p className="flex items-center gap-1.5">
                <Phone className="w-4 h-4 text-[#C88A36] shrink-0" />
                <span>+51 986 849 173</span>
              </p>
              <p className="flex items-center gap-1.5">
                <Mail className="w-4 h-4 text-[#C88A36] shrink-0" />
                <span>concierge@kallpasanctuary.pe</span>
              </p>
            </div>
          </div>
        </div>

        {/* LEVEL 3: OFFICIAL PERUVIAN BANK ALLIANCES (12 CUOTAS 0%) */}
        <div className="py-6 border-b border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-[#F6D37A]" />
            <span className="text-xs text-slate-300 font-semibold">
              Hasta 12 cuotas fijas sin intereses con tarjetas de crédito peruanas:
            </span>
          </div>

          <div className="flex items-center gap-2 flex-wrap justify-center">
            <BankBadge bank="bcp" />
            <BankBadge bank="interbank" />
            <BankBadge bank="bbva" />
            <BankBadge bank="scotiabank" />
            <BankBadge bank="diners" />
          </div>
        </div>

        {/* LEVEL 4: OFFICIAL SOCIAL MEDIA & LIBRO DE RECLAMACIONES */}
        <div className="py-6 border-b border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Canales Oficiales:
            </span>
            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram Oficial"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook Oficial"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube Oficial"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
              >
                <YouTubeIcon className="w-4 h-4" />
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noreferrer"
                aria-label="TikTok Oficial"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
              >
                <TikTokIcon className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/51986849173"
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp Concierge"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#25D366] flex items-center justify-center text-white transition-colors"
              >
                <WhatsAppLogo className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Libro de Reclamaciones */}
          <div className="flex items-center gap-3">
            <Link
              to="/comunidad"
              className="flex items-center gap-2.5 px-3 py-1.5 rounded-lg border border-white/20 bg-white/5 hover:bg-white/10 transition-colors text-xs text-slate-300"
            >
              <img
                src="/images/brands/libro-reclamaciones.webp"
                alt="Libro de Reclamaciones conforme al Código de Protección y Defensa del Consumidor del Perú"
                className="h-6 w-auto object-contain"
              />
              <div className="text-left font-mono text-[9px] leading-tight">
                <span className="block font-bold text-white">LIBRO DE RECLAMACIONES</span>
                <span className="text-slate-400">D.S. 011-2011-PCM · INDECOPI</span>
              </div>
            </Link>
          </div>
        </div>

        {/* LEVEL 5: BOTTOM BAR WITH AMPLE RIGHT CLEARANCE FOR FLOATING WHATSAPP */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400 pr-28 sm:pr-32">
          <div>
            <span>© 2026 KALLPA SANCTUARY PERÚ S.A.C. · RUC 20608934521 · TODOS LOS DERECHOS RESERVADOS</span>
          </div>

          <div className="flex items-center gap-4 flex-wrap justify-center">
            <Link to="/comunidad" className="hover:text-slate-200 transition-colors">
              Privacidad
            </Link>
            <span>·</span>
            <Link to="/comunidad" className="hover:text-slate-200 transition-colors">
              Términos
            </Link>
            <span>·</span>
            <span className="text-slate-500 text-[9.5px] font-sans font-normal tracking-tight">
              Diseñado & Desarrollado por{' '}
              <a
                href="https://www.myfriendinc.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-slate-200 hover:underline transition-colors font-medium"
              >
                My Friend Inc.
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
