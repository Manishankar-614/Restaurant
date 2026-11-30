import React, { useState } from 'react';
import { useApp } from './context/AppContext';
import { Preloader } from './components/common/Preloader';
import { PageCurtain } from './components/common/PageCurtain';
import { CustomCursor } from './components/common/CustomCursor';
import { FilmGrain } from './components/common/FilmGrain';
import { ToastStack } from './components/common/ToastStack';
import { Navbar } from './components/layout/Navbar';
import { MobileMenu } from './components/layout/MobileMenu';
import { Footer } from './components/layout/Footer';
import { HomePage } from './components/home/HomePage';
import { MenuPage } from './components/menu/MenuPage';
import { ReservationPage } from './components/reservations/ReservationPage';
import { StoryPage } from './components/story/StoryPage';
import { CartDrawer } from './components/cart/CartDrawer';
import { VipPassModal } from './components/reservations/VipPassModal';
import { WebsiteBookingModal } from './components/modals/WebsiteBookingModal';
import { StickyVipBadge } from './components/common/StickyVipBadge';

export const AppContent: React.FC = () => {
  const {
    currentPage,
    confirmedReservation,
    setConfirmedReservation,
    isOfferModalOpen,
    setIsOfferModalOpen,
    reservation,
  } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-obsidian text-champagne selection:bg-moltenGold/30 selection:text-champagne">
      {/* 00:00 Preloader: Glowing Neon Flame Outline & Counter */}
      <Preloader />

      {/* Shutter Page Curtain Transition */}
      <PageCurtain />

      {/* Custom Precision Cursor - Clean native cursor */}
      <CustomCursor />

      {/* Subtle Analog Film Grain */}
      <FilmGrain />

      {/* 00:01 Floating Luxury Navbar */}
      <Navbar onToggleMobileMenu={() => setMobileMenuOpen(true)} />

      {/* Mobile Slide-in Navigation */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />

      {/* Active Page View */}
      <main className="w-full">
        {currentPage === 'home' && <HomePage />}
        {currentPage === 'menu' && <MenuPage />}
        {currentPage === 'reserve' && <ReservationPage />}
        {currentPage === 'story' && <StoryPage />}
      </main>

      {/* Full Luxury Footer */}
      <Footer />

      {/* 00:06 Active Side-Over Cart Drawer */}
      <CartDrawer />

      {/* 00:08 Holographic Golden Ticket & VIP Reveal Modal */}
      {(confirmedReservation || isOfferModalOpen) && (
        <VipPassModal
          reservation={confirmedReservation || reservation}
          onClose={() => {
            setConfirmedReservation(null);
            setIsOfferModalOpen(false);
          }}
        />
      )}

      {/* TRIGGER10X ₹3,999 All-Inclusive Website Booking Modal */}
      <WebsiteBookingModal />

      {/* Floating Bottom-Left Sticky VIP Offer Badge (References 1, 2, 3) */}
      <StickyVipBadge />

      {/* Toast Notifications Stack */}
      <ToastStack />
    </div>
  );
};

export default AppContent;

