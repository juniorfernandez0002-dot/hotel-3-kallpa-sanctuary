import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useKallpa } from '../context/KallpaContext';

export const AuthorityBentoSection: React.FC = () => {
  const { lang } = useKallpa();
  const navigate = useNavigate();

  const metrics = [
    {
      num: '6',
      title: lang === 'es' ? 'Biósferas de Cristal' : 'Glass Biospheres',
      subtitle: lang === 'es' ? 'con piscina termal privada 38°C' : 'with 38°C heated plunge pool',
      image: '/images/hotel/hero-sanctuary-pool.jpg',
      onClick: () => navigate('/villas'),
    },
    {
      num: '52k',
      title: lang === 'es' ? 'Buyout Imperial (S/ 52,500)' : 'Imperial Buyout ($14,000)',
      subtitle: lang === 'es' ? '3 villas, 2 vuelos en heli y chef 24/7' : '3 villas, 2 heli flights & 24/7 chef',
      image: '/images/hotel/suite-master-king.jpg',
      onClick: () => navigate('/ofertas'),
    },
    {
      num: '9',
      title: lang === 'es' ? 'Pisos ALTURA 3800' : 'ALTURA 3800 Ecosystems',
      subtitle: lang === 'es' ? 'menú degustación y cava volcánica' : 'tasting menu & rock cellar',
      image: '/images/hotel/breakfast-gourmet-table.jpg',
      onClick: () => navigate('/gastronomia'),
    },
    {
      num: '10k',
      title: lang === 'es' ? 'Queñuas Reforestadas' : 'Rewilded Native Trees',
      subtitle: lang === 'es' ? 'y 42 tejedoras quechuas apoyadas' : 'and 42 Quechua weaving families',
      image: '/images/hotel/sacred-valley-andes.jpg',
      onClick: () => navigate('/comunidad'),
    },
  ];

  return (
    <section className="pt-20 sm:pt-24 pb-14 sm:pb-18 bg-andean-pattern border-b border-slate-200/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="text-center space-y-2">
          <span className="eyebrow-kallpa text-[#C88A36] block">
            {lang === 'es' ? 'AUTORIDAD & EXPERIENCIA CUMBRE' : 'HOSPITALITY AUTHORITY'}
          </span>
          <h2 className="font-editorial text-2xl sm:text-4xl font-bold text-[#0A1D37]">
            {lang === 'es'
              ? 'Conoce todo lo que Kallpa Sanctuary tiene para ti'
              : 'Discover everything Kallpa Sanctuary offers'}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {metrics.map((m) => (
            <button
              key={m.title}
              type="button"
              onClick={m.onClick}
              className="group text-left bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl border border-slate-100 transition-all duration-300 hover:-translate-y-1 cursor-pointer flex flex-col"
            >
              <div className="h-40 sm:h-44 w-full overflow-hidden bg-slate-100">
                <img
                  src={m.image}
                  alt={m.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-4 sm:p-5 flex items-center gap-3.5">
                <span className="num-tabular text-4xl sm:text-[2.6rem] font-extrabold text-[#0A1D37] leading-none">
                  {m.num}
                </span>
                <div className="min-w-0">
                  <span className="block font-bold text-sm sm:text-base text-[#141923] group-hover:text-[#C88A36] transition-colors leading-tight">
                    {m.title}
                  </span>
                  <span className="block text-xs text-slate-500 truncate mt-0.5">
                    {m.subtitle}
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
