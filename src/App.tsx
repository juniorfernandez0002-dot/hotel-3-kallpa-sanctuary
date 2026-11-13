import React, { useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { KallpaProvider } from './context/KallpaContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BookingDrawer } from './components/BookingDrawer';
import { VillaDetailModal } from './components/VillaDetailModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

import { HomePage } from './pages/HomePage';
import { VillasPage } from './pages/VillasPage';
import { OfertasPage } from './pages/OfertasPage';
import { GastronomiaPage } from './pages/GastronomiaPage';
import { SpaTermalPage } from './pages/SpaTermalPage';
import { ComunidadPage } from './pages/ComunidadPage';
import { CuotasPage } from './pages/CuotasPage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  return null;
};

export const App: React.FC = () => {
  return (
    <KallpaProvider>
      <HashRouter>
        <ScrollToTop />
        <div className="min-h-screen bg-[#0A0D12] text-white flex flex-col font-sans antialiased selection:bg-[#C5A880] selection:text-[#0A0D12]">
          {/* Main Navigation with Apple-style Dropdown Menus */}
          <Navbar />

          {/* Page Routing */}
          <div className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/villas" element={<VillasPage />} />
              <Route path="/ofertas" element={<OfertasPage />} />
              <Route path="/gastronomia" element={<GastronomiaPage />} />
              <Route path="/spa" element={<SpaTermalPage />} />
              <Route path="/comunidad" element={<ComunidadPage />} />
              <Route path="/cuotas" element={<CuotasPage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </div>

          {/* 5-Level Structured Luxury Footer with Official Bank Badges, Social Strip & Author Link */}
          <Footer />

          {/* Modals & Overlays */}
          <VillaDetailModal />
          <BookingDrawer />

          {/* Floating WhatsApp Concierge Button */}
          <FloatingWhatsApp />
        </div>
      </HashRouter>
    </KallpaProvider>
  );
};

export default App;
