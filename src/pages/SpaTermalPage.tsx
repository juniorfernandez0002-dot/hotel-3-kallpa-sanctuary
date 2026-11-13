import React from 'react';
import { Volume2, ArrowRight, Flame } from 'lucide-react';
import { useKallpa } from '../context/KallpaContext';

export const SpaTermalPage: React.FC = () => {
  const { lang, buildWhatsAppUrl, setAmbientSound } = useKallpa();

  const spaTreatments = [
    {
      title: { es: 'Ritual Volcánico de Piedras Negras & Aceite de Muña', en: 'Black Volcanic Basalt & Wild Muña Ritual' },
      duration: '90 MIN',
      focus: { es: 'Descompresión muscular profunda y activación energética', en: 'Deep muscular decompression & energetic grounding' },
      desc: {
        es: 'Basaltos volcánicos pulidos por el río Urubamba calentados a 52°C, aplicados a lo largo de los meridianos energéticos con aceite orgánico prensado en frío de muña silvestre y molle.',
        en: 'River-smoothed volcanic basalts heated to 52°C applied along energy meridians with cold-pressed organic wild muña and sacred molle oils.',
      },
    },
    {
      title: { es: 'Exfoliación con Sal Rosada de Maras & Cacao Chuncho', en: 'Maras Pink Crystal & Chuncho Cacao Polish' },
      duration: '60 MIN',
      focus: { es: 'Remineralización cutánea y estimulación celular', en: 'Dermal remineralization and antioxidant renewal' },
      desc: {
        es: 'Cristales puros de las salineras de Maras mezclados con pulpa cruda de cacao nativo del VRAEM para eliminar toxinas y dejar la piel sedosa e hidratada.',
        en: 'Raw mineral salt crystals from Maras salt ponds folded with pure Amazonian cacao pulp to detoxify and deeply nourish skin.',
      },
    },
    {
      title: { es: 'Terapia de Sonido Ancestral en Piscina Termal Flotante', en: 'Floating Sound Immersion in Thermal Waters' },
      duration: '75 MIN',
      focus: { es: 'Equilibrio de ondas cerebrales y serenidad total', en: 'Brainwave entrainment, nervous system calm' },
      desc: {
        es: 'Inmersión acústica guiada por un sabio quechua utilizando cuencos de cuarzo andino, flautas prehispánicas de carrizo y palos de lluvia mientras descansa en una terma a 38°C.',
        en: 'Acoustic immersion led by an authentic Quechua elder using quartz singing bowls, pre-Columbian reed flutes, and water chimes while floating in 38°C thermal waters.',
      },
    },
    {
      title: { es: 'Circuito Hidrotermal Volcánico de Contraste', en: 'Contrast Volcanic Hydrothermal Circuit' },
      duration: '120 MIN',
      focus: { es: 'Regeneración vascular y estimulación del sistema inmune', en: 'Vascular stimulation and immune boost' },
      desc: {
        es: 'Secuencia terapéutica guiada: poza caliente a 40°C rica en litio y magnesio, pozo frío de vertiente glaciar a 14°C, y domo de vapor herbal aromatizado con eucalipto serrano.',
        en: 'Guided thermal sequence: 40°C mineral hot springs rich in lithium, 14°C glacial plunge, and herbal mud steam dome infused with highland eucalyptus.',
      },
    },
  ];

  const handleWhatsAppBooking = (treatmentName: string) => {
    const msg =
      lang === 'es'
        ? `Hola Concierge Kallpa, deseo reservar una sesión de "${treatmentName}" en Sami Spa Termal.`
        : `Hello Kallpa Concierge, I would like to book "${treatmentName}" at Sami Thermal Spa.`;
    window.open(buildWhatsAppUrl(msg), '_blank');
  };

  return (
    <div className="pt-28 pb-24 bg-andean-pattern text-[#141923] min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        {/* Header Hero Card */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="eyebrow-kallpa text-[#C88A36] flex items-center gap-2">
                <Flame className="w-3.5 h-3.5 text-[#D91E5B]" />
                <span>BIENESTAR GEOTÉRMICO ANDINO · 2,600 M.S.N.M.</span>
              </span>
              <h1 className="font-editorial text-3xl sm:text-5xl font-bold text-[#0A1D37] leading-tight">
                Sami Spa Termal & Aguas Volcánicas
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                {lang === 'es'
                  ? 'Aguas termominerales subterráneas que brotan a 38°C y 40°C a través de fallas de granito volcánico. Un santuario holístico diseñado para disolver la tensión y restablecer el equilibrio biológico en el bosque nublado de Machu Picchu.'
                  : 'Subterranean thermo-mineral spring waters emerging at 38°C and 40°C through volcanic granite fissures. A holistic sanctuary designed to restore biological rhythm in the Machu Picchu cloud forest.'}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setAmbientSound(true)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0A1D37] text-white text-xs font-bold hover:bg-[#C88A36] transition-colors cursor-pointer"
                >
                  <Volume2 className="w-4 h-4 text-[#F6D37A]" />
                  <span>{lang === 'es' ? 'Paisaje Sonoro 432Hz' : '432Hz Soundscape'}</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 relative rounded-2xl overflow-hidden border border-slate-200 shadow-md aspect-4/3 bg-slate-100">
              <img
                src="/images/hotel/spa-thermal-stone.jpg"
                alt="Sami Spa Termal"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-xs font-bold text-white flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-[#F6D37A]">
                  <Flame className="w-3.5 h-3.5" />
                  38.5°C Manantial Volcánico
                </span>
                <span className="text-slate-200">Aguas Ricas en Litio</span>
              </div>
            </div>
          </div>
        </div>

        {/* Treatment Menu */}
        <div className="space-y-6">
          <div className="space-y-1">
            <span className="eyebrow-kallpa text-[#C88A36] block">
              MENÚ TERAPÉUTICO DE AUTOR
            </span>
            <h2 className="font-editorial text-2xl sm:text-4xl font-bold text-[#0A1D37]">
              {lang === 'es' ? 'Rituales Ancestrales Andinos' : 'Ancestral Andean Rituals'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {spaTreatments.map((t, idx) => (
              <div
                key={idx}
                className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 shadow-md hover:shadow-lg transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold text-[#0A1D37] bg-slate-100 px-2.5 py-1 rounded-md">
                      {t.duration}
                    </span>
                    <span className="text-[10px] font-bold text-[#C88A36] uppercase tracking-wider">
                      SAMI SPA KALLPA
                    </span>
                  </div>

                  <h3 className="font-editorial text-xl font-bold text-[#0A1D37] leading-snug">
                    {lang === 'es' ? t.title.es : t.title.en}
                  </h3>

                  <p className="text-xs font-bold text-[#C88A36]">
                    {lang === 'es' ? t.focus.es : t.focus.en}
                  </p>

                  <p className="text-xs text-slate-600 leading-relaxed font-normal">
                    {lang === 'es' ? t.desc.es : t.desc.en}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-500">
                    Incluido en Buyout Imperial
                  </span>
                  <button
                    type="button"
                    onClick={() => handleWhatsAppBooking(lang === 'es' ? t.title.es : t.title.en)}
                    className="py-2 px-4 rounded-xl bg-[#0A1D37] hover:bg-[#C88A36] text-white text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5"
                  >
                    <span>Reservar Ritual</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
