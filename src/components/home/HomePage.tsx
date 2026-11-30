import React from 'react';
import { HeroSection } from './HeroSection';
import { AngledRibbonMarquee } from './AngledRibbonMarquee';
import { SignaturesSection } from './SignaturesSection';
import { WoodSommelierSection } from './WoodSommelierSection';
import { FireAlchemySection } from './FireAlchemySection';
import { MenuSectionWithCart } from './MenuSectionWithCart';
import { ReserveSection } from './ReserveSection';
import { OfferBanner } from './OfferBanner';
import { ReviewsMarquee } from './ReviewsMarquee';
import { AgencyOfferShowcase } from './AgencyOfferShowcase';
import { StoryPage } from '../story/StoryPage';

export const HomePage: React.FC = () => {
  return (
    <div className="relative w-full">
      {/* 00:01 Hero Section with Ambient Particles & Video/Image Background */}
      <HeroSection />

      {/* 00:02 Angled Ribbon Marquee with Dual Animated Tracks */}
      <AngledRibbonMarquee />

      {/* 00:03-00:04 Chef's Signatures Carousel & 3D Interactive Flip */}
      <SignaturesSection />

      {/* 00:05 Interactive Wood & Smoke Sommelier Tasting Module */}
      <WoodSommelierSection />

      {/* 00:06 900°F Fire Alchemy Dial with Live Heat Staging */}
      <FireAlchemySection />

      {/* 00:07 Wood-Fired Menu & Active Order Quick-Add */}
      <MenuSectionWithCart />

      {/* 00:08 Architectural Reserve Floorplan & Seat Booking */}
      <ReserveSection />

      {/* 00:09 Golden Scratch Card & VIP Vault Reveal */}
      <OfferBanner />

      {/* 00:10 Critical Acclaim Reviews Marquee */}
      <ReviewsMarquee />

      {/* 00:11 Elevate Your Dining Experience Heritage & Gallery */}
      <StoryPage />

      {/* 00:12 Grand Finale Selling Page Showcase (Year End Sale • 90% OFF • ₹3,999 All-Inclusive Build) */}
      <AgencyOfferShowcase />
    </div>
  );
};
