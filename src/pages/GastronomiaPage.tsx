import React from 'react';
import { Clock, Users, Wine, Flame, Mountain, Sparkles, ChefHat, CheckCircle2 } from 'lucide-react';
import { useKallpa } from '../context/KallpaContext';

export const GastronomiaPage: React.FC = () => {
  const { lang, setBookingOpen, buildWhatsAppUrl } = useKallpa();

  const tastingCourses = [
    {
      step: '01',
      elevation: '2,400 M',
      name: { es: 'Rocas de Sal de Maras & Raíces Sagradas', en: 'Maras Pink Salt Rocks & Ancient Roots' },
      desc: {
        es: 'Maceración de arracacha silvestre con sal rosada mineral milenaria, emulsión de huacatay de altura y brotes frescos de rocío.',
        en: 'Wild arracacha cured with ancient pink mineral salt, high-altitude huacatay emulsion, and dewy micro-greens.'
      },
      image: '/images/gastronomia/curso-01-sal-maras.jpg',
      technique: { es: 'Maceración en Salmuera de Maras', en: 'Maras Salt Brine Curing' },
      pairing: { es: 'Intipalka N°1 Gran Reserva (Ica)', en: 'Intipalka N°1 Gran Reserva (Ica)' },
      ecosystem: { es: 'Quebrada Salina Andina', en: 'Andean Salt Canyon' },
    },
    {
      step: '02',
      elevation: '3,200 M',
      name: { es: 'Trucha de Laguna Glaciar & Flor de Saúco', en: 'Glacial Lagoon Trout & Elderflower' },
      desc: {
        es: 'Curada en frío glaciar, perfume de saúco silvestre, perlas de aguaymanto fermentado y crujiente de piel andina.',
        en: 'Cold-cured in glacial water brine, wild elderflower aroma, fermented goldenberry pearls, and crispy skin.'
      },
      image: '/images/gastronomia/curso-02-trucha-andina.jpg',
      technique: { es: 'Curado Glaciar & Ahumado Leve', en: 'Glacial Curing & Light Smoke' },
      pairing: { es: 'Tacama Blanco de Blancos Sauvignon Blanc', en: 'Tacama Blanco de Blancos Sauvignon Blanc' },
      ecosystem: { es: 'Laguna Altoandina', en: 'High Alpine Lagoon' },
    },
    {
      step: '03',
      elevation: '2,800 M',
      name: { es: 'Maíz Blanco Gigante del Valle & Emulsión de Muña', en: 'Sacred Valley Giant White Corn' },
      desc: {
        es: 'Granos ancestrales de Urubamba tostados a la leña de queñua, crema tibia de queso andino madurado y hojas de muña.',
        en: 'Heritage Urubamba giant corn roasted on queñua wood embers, aged alpine cheese crema, and fresh muña leaves.'
      },
      image: '/images/gastronomia/curso-03-maiz-valle.jpg',
      technique: { es: 'Fuego de Leña de Queñua a 350°C', en: 'Queñua Woodfire Roast at 350°C' },
      pairing: { es: 'Cerveza Sagrada Artesanal de Maíz & Muña', en: 'Sacred Craft Ale of Purple Corn & Muña' },
      ecosystem: { es: 'Valle Sagrado de los Incas', en: 'Sacred Valley of the Incas' },
    },
    {
      step: '04',
      elevation: '3,800 M',
      name: { es: 'Tubérculos de Puna en Cenizas de Queñua', en: 'High Puna Tubers in Queñua Ash' },
      desc: {
        es: 'Selección de papas nativas q’ompis, mashua negra y oca cocidas bajo tierra en horno de huatia con arcilla chaco.',
        en: 'Heirloom q’ompis native potatoes, black mashua, and oca slow-steamed underground in ancestral huatia clay ovens.'
      },
      image: '/images/gastronomia/curso-04-tuberculos-ceniza.jpg',
      technique: { es: 'Huatia Ancestral en Arcilla Chaco', en: 'Ancestral Huatia in Chaco Clay' },
      pairing: { es: 'Chicha de Jora Macerada 21 Días', en: 'Chicha de Jora 21-Day Oak Ferment' },
      ecosystem: { es: 'Puna & Pastizales Altos', en: 'Alpine Puna Grasslands' },
    },
    {
      step: '05',
      elevation: '2,600 M',
      name: { es: 'Pato Confitado en Chicha de Jora & Ají Criollo', en: 'Confit Duck in Chicha de Jora Reduction' },
      desc: {
        es: 'Braseado lento por 14 horas en reducción espesa de maíz fermentado, demi-glace de cacao y crema ahumada de ají amarillo.',
        en: '14-hour slow braised duck breast in rich fermented corn reduction, cacao demi-glace, and smoked yellow chili cream.'
      },
      image: '/images/gastronomia/curso-05-pato-confitado.jpg',
      technique: { es: 'Cocción Lenta al Vacío 14 Horas', en: '14-Hour Sous-Vide Slow Braise' },
      pairing: { es: 'Gran Tacama Tannat D’Amphora 2019', en: 'Gran Tacama Tannat D’Amphora 2019' },
      ecosystem: { es: 'Quebradas Fértiles', en: 'Fertile River Ravines' },
    },
    {
      step: '06',
      elevation: '4,100 M',
      name: { es: 'Cordero de Alta Puna Glaseado en Miel de Bosque', en: 'Highland Lamb Glazed in Forest Honey' },
      desc: {
        es: 'Cordero criado en pastos de altura, glaseado con miel silvestre de bosque nublado, reducción de hierbas y puré sedoso de tarwi.',
        en: 'Free-range alpine lamb roasted with wild cloud forest honey, Andean mist herbs reduction, and silky tarwi bean puree.'
      },
      image: '/images/gastronomia/curso-06-cordero-puna.jpg',
      technique: { es: 'Glaseado en Miel & Humo de Queñua', en: 'Honey Glaze & Queñua Smoked' },
      pairing: { es: 'Malbec de Quebrada Alta 2,200m Moquegua', en: 'High Altitude Malbec 2,200m Moquegua' },
      ecosystem: { es: 'Cumbres Glaciares de Vilcabamba', en: 'Vilcabamba Glacial Ridges' },
    },
    {
      step: '07',
      elevation: '3,500 M',
      name: { es: 'Elixir Limpiador de Sauco & Hierbaluisa', en: 'Cleansing Mist Elixir' },
      desc: {
        es: 'Infusión en frío servida a 432Hz con vapor aromático de hierbaluisa y saúco para purificar las papilas antes de las notas dulces.',
        en: 'Cold-brew botanical tonic calibrated at 432Hz with lemon verbena mist to cleanse the palate before sweet notes.'
      },
      image: '/images/gastronomia/curso-07-elixir-sauco.jpg',
      technique: { es: 'Calibración Sonora a 432Hz & Extracción Fría', en: '432Hz Sound Calibration & Cold Extraction' },
      pairing: { es: 'Rocío Botánico de Neblina de Machu Picchu', en: 'Botanical Dew of Machu Picchu Mist' },
      ecosystem: { es: 'Bosque Nublado Calibrado', en: 'Cloud Mist Canopy' },
    },
    {
      step: '08',
      elevation: '2,200 M',
      name: { es: 'Granizado de Lúcuma & Cristales de Hielo', en: 'Lúcuma Granita & Glacial Crystals' },
      desc: {
        es: 'Lúcuma de seda batida con leche vegetal de castañas de Madre de Dios, granizado de hielo glacial y orquídeas comestibles.',
        en: 'Silky native lúcuma folded with Amazonian Brazil nut milk, glacial shaved ice granita, and edible sanctuary orchids.'
      },
      image: '/images/gastronomia/curso-08-lucuma-granizado.jpg',
      technique: { es: 'Cristalización en Hielo & Mantecado Artesanal', en: 'Glacial Ice Churning & Botanical Frost' },
      pairing: { es: 'Cosecha Tardía Torontel de Quebrada Iqueña', en: 'Late Harvest Torontel from Ica Valleys' },
      ecosystem: { es: 'Ceja de Selva Alta', en: 'High Jungle Brow' },
    },
    {
      step: '09',
      elevation: '1,800 M',
      name: { es: 'Cacao Chuncho Nativo del VRAEM al 85%', en: 'Single-Origin 85% Chuncho Wild Cacao' },
      desc: {
        es: 'El cacao nativo más aromático del mundo, ganache tibio aterciopelado, crocante de quinua roja inflada y sal rosada de Maras.',
        en: 'The most aromatic heirloom cacao on Earth, warm velvety ganache, puffed red quinoa crisp, and Maras pink salt crunch.'
      },
      image: '/images/gastronomia/curso-09-cacao-chuncho.jpg',
      technique: { es: 'Atemperado de Cacao Criollo en Mármol', en: 'Marble-Tempered Single-Origin Cacao' },
      pairing: { es: 'Destilado de Cacao Chuncho en Alambique de Cobre', en: 'Copper Still Chuncho Cacao Spirit' },
      ecosystem: { es: 'Selva Virgen del Urubamba', en: 'Urubamba Virgin Rainforest' },
    },
  ];

  const handleWhatsAppBooking = () => {
    const msg =
      lang === 'es'
        ? 'Hola Central Kallpa Sanctuary, deseo reservar una mesa para el Menú Degustación ALTURA 3800 (9 Tiempos) en el Santuario.'
        : 'Hello Kallpa Sanctuary Desk, I would like to reserve a table for the ALTURA 3800 9-Course Tasting Menu.';
    window.open(buildWhatsAppUrl(msg), '_blank');
  };

  return (
    <div className="pt-28 pb-24 bg-[#FAF9F7] text-[#141923] min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-16">
        {/* HERO SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="eyebrow-kallpa text-[#C88A36] block">
              GASTRONOMÍA DE PISOS ECOLÓGICOS · CUSCO
            </span>
            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-bold text-[#0A1D37] leading-none">
              ALTURA 3800
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
              Un viaje culinario de autor que explora la biodiversidad vertical de los Andes peruanos: desde los valles interandinos a 1,800 metros hasta las cumbres glaciares por encima de los 4,100 metros. Cada creación rinde tributo a las comunidades campesinas quechuas, al fuego de leña de queñua y a la cocción subterránea en horno de huatia milenaria.
            </p>
            <div className="flex flex-wrap items-center gap-6 pt-2 text-xs font-bold text-slate-500">
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#C88A36]" />
                Almuerzo & Cena Degustación
              </span>
              <span className="flex items-center gap-1.5">
                <Users className="w-4 h-4 text-[#C88A36]" />
                Exclusivo 18 comensales por servicio
              </span>
              <span className="flex items-center gap-1.5">
                <ChefHat className="w-4 h-4 text-[#C88A36]" />
                Dirección: Chef Mateo Quispe
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 relative rounded-3xl overflow-hidden border border-slate-200 shadow-xl aspect-4/3 bg-slate-100 group">
            <img
              src="/images/hotel/breakfast-gourmet-table.jpg"
              alt="ALTURA 3800 Dining Room"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A1D37]/80 via-[#0A1D37]/20 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 text-xs font-bold text-white flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-[#F6D37A]" />
                Fuego de Huatia Ancestral
              </span>
              <span className="text-[#F6D37A] bg-black/40 px-2 py-0.5 rounded-full border border-white/20">
                ★ 5.0 Forbes Travel Guide
              </span>
            </div>
          </div>
        </div>

        {/* 9-COURSE TASTING MENU WITH AUTHENTIC DISH ILLUSTRATIONS */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="eyebrow-kallpa text-[#C88A36] block">
              MENÚ DEGUSTACIÓN INSIGNIA · 9 TIEMPOS
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#0A1D37]">
              Secuencia de 9 Ecosistemas Andinos
            </h2>
            <p className="text-xs text-slate-500 max-w-lg mx-auto">
              Cada plato representa una altitud geográfica, sus ingredientes endémicos y un maridaje de autor con bodegas andinas o destilados botánicos.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tastingCourses.map((c) => (
              <div
                key={c.step}
                className="rounded-2xl bg-white border border-slate-200/90 shadow-md hover:shadow-xl hover:border-[#C88A36]/40 transition-all duration-300 overflow-hidden flex flex-col justify-between group"
              >
                {/* Course Dish Photography Header */}
                <div className="relative aspect-16/10 overflow-hidden bg-slate-900">
                  <img
                    src={c.image}
                    alt={lang === 'es' ? c.name.es : c.name.en}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-[#0A1D37] text-white shadow-md border border-white/20 flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-[#F6D37A]" />
                      TIEMPO {c.step}
                    </span>
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-white/95 text-[#0A1D37] shadow-md flex items-center gap-1">
                      <Mountain className="w-3 h-3 text-[#C88A36]" />
                      {c.elevation}
                    </span>
                  </div>

                  {/* Bottom Ecosystem on Image */}
                  <div className="absolute bottom-2.5 left-3 right-3">
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#F6D37A] drop-shadow-sm">
                      {lang === 'es' ? c.ecosystem.es : c.ecosystem.en}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="font-editorial text-lg font-bold text-[#0A1D37] leading-snug group-hover:text-[#C88A36] transition-colors">
                      {lang === 'es' ? c.name.es : c.name.en}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed font-normal">
                      {lang === 'es' ? c.desc.es : c.desc.en}
                    </p>
                  </div>

                  {/* Gastronomic Meta: Technique & Wine Pairing */}
                  <div className="pt-3 border-t border-slate-100 space-y-2 text-[11px]">
                    <div className="flex items-center gap-1.5 text-slate-700">
                      <Flame className="w-3.5 h-3.5 text-[#C88A36] shrink-0" />
                      <span className="font-medium text-slate-500">Técnica:</span>
                      <span className="font-semibold text-slate-800 truncate">
                        {lang === 'es' ? c.technique.es : c.technique.en}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-700">
                      <Wine className="w-3.5 h-3.5 text-[#996515] shrink-0" />
                      <span className="font-medium text-slate-500">Maridaje:</span>
                      <span className="font-semibold text-[#0A1D37] truncate">
                        {lang === 'es' ? c.pairing.es : c.pairing.en}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* PHILOSOPHY & CULINARY PILLARS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
          <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-sm space-y-2">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-[#C88A36] flex items-center justify-center mb-3">
              <Flame className="w-5 h-5" />
            </div>
            <h4 className="font-editorial text-lg font-bold text-[#0A1D37]">
              Fuego Ancestral & Huatia
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed font-normal">
              Cocinamos con leña de queñua caída y rocas volcánicas sobre tierra viva. La técnica de huatia concentra los azúcares naturales de los tubérculos andinos.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-sm space-y-2">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0A1D37] flex items-center justify-center mb-3">
              <Mountain className="w-5 h-5" />
            </div>
            <h4 className="font-editorial text-lg font-bold text-[#0A1D37]">
              Comercio Justo con 12 Ayllus
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed font-normal">
              El 100% de nuestras papas nativas, maíces y hierbas de altura provienen directamente de familias campesinas de Ollantaytambo, Chinchero y Maras sin intermediarios.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-sm space-y-2">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-3">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <h4 className="font-editorial text-lg font-bold text-[#0A1D37]">
              Cero Desperdicio & Reciclaje Geotérmico
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed font-normal">
              El calor residual de los hornos calienta el sistema de pisos radiantes de las suites y los compostajes nutren nuestro jardín botánico de orquídeas.
            </p>
          </div>
        </div>

        {/* THE ROCK WINE CELLAR */}
        <div className="p-8 sm:p-12 rounded-3xl bg-[#0A1D37] text-white grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-xl">
          <div className="lg:col-span-8 space-y-3">
            <span className="eyebrow-kallpa text-[#F6D37A] block">
              CAVA SUBTERRÁNEA EN ROCA VOLCÁNICA
            </span>
            <h3 className="font-editorial text-2xl sm:text-4xl font-bold">
              Vinos de Altura & Destilados Botánicos de Selva
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
              Más de 350 etiquetas seleccionadas a mano por nuestra sommelier jefa. Vinos de quebrada de Ica y Moquegua, parcelas biodinámicas de los Andes a más de 2,000m, y destilados de botánicos amazónicos macerados en alambique de cobre martillado.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-3">
            <button
              type="button"
              onClick={handleWhatsAppBooking}
              className="w-full py-3.5 px-6 rounded-xl bg-[#C88A36] hover:bg-[#AE7225] text-white text-xs font-extrabold uppercase tracking-wider transition-colors cursor-pointer shadow-md text-center"
            >
              Reservar Mesa con Concierge
            </button>
            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              className="w-full py-3.5 px-6 rounded-xl border border-white/20 hover:border-white text-xs font-bold uppercase tracking-wider text-white transition-colors cursor-pointer text-center"
            >
              Ver Estadías Gastronómicas
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};