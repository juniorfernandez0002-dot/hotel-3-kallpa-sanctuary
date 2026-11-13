import React, { createContext, useContext, useState } from 'react';
import { VillaKallpa } from '../data/kallpaData';

export type Lang = 'es' | 'en';
export type Currency = 'PEN' | 'USD';

interface KallpaContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
  currency: Currency;
  setCurrency: (currency: Currency) => void;
  exchangeRate: number; // 1 USD = 3.75 PEN
  formatPrice: (amountUsd: number) => string;
  selectedVilla: VillaKallpa | null;
  setSelectedVilla: (villa: VillaKallpa | null) => void;
  bookingOpen: boolean;
  setBookingOpen: (open: boolean) => void;
  targetVillaId: string;
  setTargetVillaId: (id: string) => void;
  appliedPromoCode: string;
  setAppliedPromoCode: (code: string) => void;
  isClubMember: boolean;
  setIsClubMember: (isMember: boolean) => void;
  ambientSound: boolean;
  setAmbientSound: (playing: boolean) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
  buildWhatsAppUrl: (message: string) => string;
}

const KallpaContext = createContext<KallpaContextType | undefined>(undefined);

export const KallpaProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Lang>('es');
  const [currency, setCurrency] = useState<Currency>('PEN'); // Default PEN S/ as user emphasized soles
  const [selectedVilla, setSelectedVilla] = useState<VillaKallpa | null>(null);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [targetVillaId, setTargetVillaId] = useState<string>('biosphere-glass-pavilion');
  const [appliedPromoCode, setAppliedPromoCode] = useState<string>('KALLPA15');
  const [isClubMember, setIsClubMember] = useState<boolean>(true);
  const [ambientSound, setAmbientSound] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const exchangeRate = 3.75;

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  };

  const formatPrice = (amountUsd: number) => {
    if (currency === 'PEN') {
      const pen = Math.round(amountUsd * exchangeRate);
      return `S/ ${pen.toLocaleString('es-PE')}`;
    }
    return `$${amountUsd.toLocaleString('en-US')} USD`;
  };

  const buildWhatsAppUrl = (message: string) => {
    const phone = '51986849173';
    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  };

  return (
    <KallpaContext.Provider
      value={{
        lang,
        setLang,
        currency,
        setCurrency,
        exchangeRate,
        formatPrice,
        selectedVilla,
        setSelectedVilla,
        bookingOpen,
        setBookingOpen,
        targetVillaId,
        setTargetVillaId,
        appliedPromoCode,
        setAppliedPromoCode,
        isClubMember,
        setIsClubMember,
        ambientSound,
        setAmbientSound,
        toastMessage,
        showToast,
        buildWhatsAppUrl,
      }}
    >
      {children}
      {toastMessage && (
        <div className="fixed bottom-24 right-6 z-50 bg-[#0B1118]/95 text-white px-5 py-3.5 rounded-2xl border border-[#C5A880]/40 shadow-2xl backdrop-blur-xl flex items-center gap-3 animate-fade-in glow-gold">
          <span className="w-2 h-2 rounded-full bg-[#C5A880]" />
          <span className="text-xs font-medium tracking-wide">{toastMessage}</span>
        </div>
      )}
    </KallpaContext.Provider>
  );
};

export const useKallpa = () => {
  const context = useContext(KallpaContext);
  if (!context) {
    throw new Error('useKallpa must be used within a KallpaProvider');
  }
  return context;
};
