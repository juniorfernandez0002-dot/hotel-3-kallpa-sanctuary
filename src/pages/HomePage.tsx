import React from 'react';
import { HeroStage } from '../components/HeroStage';
import { AuthorityBentoSection } from '../components/AuthorityBentoSection';
import { ImperialBuyoutSection } from '../components/ImperialBuyoutSection';
import { VillasShowcaseSection } from '../components/VillasShowcaseSection';
import { BankOffersBanner } from '../components/BankOffersBanner';
import { CommunityReviewsSection } from '../components/CommunityReviewsSection';

export const HomePage: React.FC = () => {
  return (
    <main className="min-h-screen bg-[#FAF9F7] text-[#141923]">
      {/* 1. Split Campaign Hero Slider + Floating Elevated White Booking Bar */}
      <HeroStage />

      {/* 2. Authority Metric Photo Bento Cards (Conoce todo lo que Kallpa Sanctuary tiene para ti) */}
      <AuthorityBentoSection />

      {/* 3. The Imperial Private Buyout Suite (S/ 52,500 PEN Presidential Experience) */}
      <ImperialBuyoutSection />

      {/* 4. Best Rates Showcase Cards with Slanted Ribbons & Dual Rate Architecture */}
      <VillasShowcaseSection />

      {/* 5. Bank Alliances & Zero-Interest Installments Banner with Real Cards */}
      <BankOffersBanner />

      {/* 6. 840+ Verified Reviews, Forbes 5-Star & Quechua Community Rewilding */}
      <CommunityReviewsSection />
    </main>
  );
};
