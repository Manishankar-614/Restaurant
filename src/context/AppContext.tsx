import React, { createContext, useContext, useState } from 'react';
import { PageId, MenuItem, CartItem, ToastNotification, ReservationData } from '../types';
import { sound } from '../utils/audio';

interface AppContextType {
  currentPage: PageId;
  navigateTo: (page: PageId) => void;
  isCurtainActive: boolean;
  curtainSubtitle: string;
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  promoDiscount: number;
  cartTotal: number;
  promoCode: string;
  promoApplied: boolean;
  setPromoCode: (code: string) => void;
  applyPromoCode: (code?: string) => boolean;
  addToCart: (item: MenuItem, ev?: React.MouseEvent) => void;
  updateQty: (id: number, delta: number) => void;
  removeFromCart: (id: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  toasts: ToastNotification[];
  showToast: (message: string, icon?: ToastNotification['icon']) => void;
  dismissToast: (id: string) => void;
  isOfferModalOpen: boolean;
  setIsOfferModalOpen: (open: boolean) => void;
  isWebsiteBookingModalOpen: boolean;
  setIsWebsiteBookingModalOpen: (open: boolean) => void;
  reservation: ReservationData;
  updateReservation: (data: Partial<ReservationData>) => void;
  confirmedReservation: ReservationData | null;
  setConfirmedReservation: (res: ReservationData | null) => void;
  isHearthAudioOn: boolean;
  toggleHearthAudio: () => void;
}

const PAGE_SUBTITLES: Record<PageId, string> = {
  home: "Wood-Fired Kitchen & Bar",
  menu: "Culinary Alchemy & Live-Fire Menu",
  reserve: "VIP Table Reservations & Floor Plan",
  story: "Heritage, Hearth & Philosophy"
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [isCurtainActive, setIsCurtainActive] = useState<boolean>(false);
  const [curtainSubtitle, setCurtainSubtitle] = useState<string>(PAGE_SUBTITLES.home);

  const [cart, setCart] = useState<CartItem[]>([]);
  const [promoCode, setPromoCode] = useState<string>('');
  const [promoApplied, setPromoApplied] = useState<boolean>(false);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isOfferModalOpen, setIsOfferModalOpen] = useState<boolean>(false);
  const [isWebsiteBookingModalOpen, setIsWebsiteBookingModalOpen] = useState<boolean>(false);
  const [toasts, setToasts] = useState<ToastNotification[]>([]);
  const [isHearthAudioOn, setIsHearthAudioOn] = useState<boolean>(false);

  const [reservation, setReservation] = useState<ReservationData>({
    partySize: 2,
    date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    time: "7:30 PM",
    occasion: "Date Night",
    tableId: "C2",
    guestName: "",
    guestEmail: "",
    guestPhone: "",
    guestNotes: ""
  });

  const [confirmedReservation, setConfirmedReservation] = useState<ReservationData | null>(null);

  const showToast = (message: string, icon: ToastNotification['icon'] = 'sparkles') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, icon }]);
    setTimeout(() => {
      dismissToast(id);
    }, 4200);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const navigateTo = (page: PageId) => {
    if (page === currentPage) return;
    sound.playClick();
    setCurtainSubtitle(PAGE_SUBTITLES[page] || "Wood-Fired Kitchen & Bar");
    setIsCurtainActive(true);

    setTimeout(() => {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: 'instant' });
      setTimeout(() => {
        setIsCurtainActive(false);
      }, 450);
    }, 400);
  };

  // Flying glowing ember orb animation when adding to cart
  const launchFlyOrb = (clientX: number, clientY: number) => {
    const cartBtn = document.getElementById('nav-cart-btn');
    if (!cartBtn) return;
    const targetRect = cartBtn.getBoundingClientRect();
    const targetX = targetRect.left + targetRect.width / 2;
    const targetY = targetRect.top + targetRect.height / 2;

    const orb = document.createElement('div');
    orb.style.position = 'fixed';
    orb.style.left = `${clientX}px`;
    orb.style.top = `${clientY}px`;
    orb.style.width = '14px';
    orb.style.height = '14px';
    orb.style.borderRadius = '9999px';
    orb.style.background = '#FF5A1F';
    orb.style.boxShadow = '0 0 18px 4px rgba(255, 90, 31, 0.95), 0 0 28px rgba(229, 169, 60, 0.8)';
    orb.style.zIndex = '999';
    orb.style.pointerEvents = 'none';
    orb.style.transform = 'translate(-50%, -50%) scale(1)';
    orb.style.transition = 'all 0.65s cubic-bezier(0.2, 0.8, 0.2, 1)';
    document.body.appendChild(orb);

    requestAnimationFrame(() => {
      orb.style.left = `${targetX}px`;
      orb.style.top = `${targetY}px`;
      orb.style.transform = 'translate(-50%, -50%) scale(0.35)';
      orb.style.opacity = '0.5';
    });

    setTimeout(() => {
      orb.remove();
      cartBtn.classList.add('cart-bounce');
      setTimeout(() => cartBtn.classList.remove('cart-bounce'), 500);
    }, 660);
  };

  const addToCart = (item: MenuItem, ev?: React.MouseEvent) => {
    sound.playChime();
    if (ev) {
      launchFlyOrb(ev.clientX, ev.clientY);
    }
    setCart((prev) => {
      const existing = prev.find((i) => i.item.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.item.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
    showToast(`Added ${item.name} to order`, 'cart');
  };

  const updateQty = (id: number, delta: number) => {
    sound.playClick();
    setCart((prev) =>
      prev
        .map((i) => {
          if (i.item.id === id) {
            return { ...i, quantity: i.quantity + delta };
          }
          return i;
        })
        .filter((i) => i.quantity > 0)
    );
  };

  const removeFromCart = (id: number) => {
    sound.playClick();
    setCart((prev) => prev.filter((i) => i.item.id !== id));
  };

  const clearCart = () => {
    setCart([]);
    setPromoApplied(false);
  };

  const applyPromoCode = (customCode?: string) => {
    const codeToTest = (customCode || promoCode).trim().toUpperCase();
    if (codeToTest === 'EMBER15' || codeToTest === 'EMBERGOLD' || codeToTest === 'EMBERVIP') {
      sound.playChime();
      setPromoApplied(true);
      setPromoCode(codeToTest);
      showToast('Exclusive 15% VIP Ember discount applied!', 'gift');
      return true;
    }
    showToast('Invalid invitation code. Try "EMBER15" or "EMBERGOLD"', 'fire');
    return false;
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + item.item.price * item.quantity, 0);
  const promoDiscount = promoApplied ? Math.round(cartSubtotal * 0.15) : 0;
  const cartTotal = Math.max(0, cartSubtotal - promoDiscount);

  const updateReservation = (data: Partial<ReservationData>) => {
    setReservation((prev) => ({ ...prev, ...data }));
  };

  const toggleHearthAudio = () => {
    const newState = sound.toggleHearth();
    setIsHearthAudioOn(newState);
    if (newState) {
      showToast('Wood-fired hearth atmosphere ignited', 'fire');
    } else {
      showToast('Hearth atmosphere muted', 'sparkles');
    }
  };

  return (
    <AppContext.Provider
      value={{
        currentPage,
        navigateTo,
        isCurtainActive,
        curtainSubtitle,
        cart,
        cartCount,
        cartSubtotal,
        promoDiscount,
        cartTotal,
        promoCode,
        promoApplied,
        setPromoCode,
        applyPromoCode,
        addToCart,
        updateQty,
        removeFromCart,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        toasts,
        showToast,
        dismissToast,
        isOfferModalOpen,
        setIsOfferModalOpen,
        isWebsiteBookingModalOpen,
        setIsWebsiteBookingModalOpen,
        reservation,
        updateReservation,
        confirmedReservation,
        setConfirmedReservation,
        isHearthAudioOn,
        toggleHearthAudio
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
