export type PageId = 'home' | 'menu' | 'reserve' | 'story';

export interface FlavorMeters {
  smoke: number;
  char: number;
  richness: number;
}

export interface MenuItem {
  id: number;
  name: string;
  category: 'Live-Fire Cuts' | 'Raw & Smoked' | 'Hearth Sides' | 'Desserts' | 'Smoked Cocktails';
  price: number;
  featured: boolean;
  woodProfile: string;
  pairing: string;
  meters: FlavorMeters;
  spice: number;
  tags: string[];
  notes: string;
  ingredients: string[];
  ambient: string;
  image: string;
}

export interface AlchemyStage {
  stage: string;
  temp: number;
  label: string;
  shortLabel: string;
  wood: string;
  fuel: string;
  angle: number;
  arcPct: number;
  color: string;
  glow: string;
  ambient: string;
  flameIntensity: number;
  dishId: number;
  technique: string;
}

export interface FloorTable {
  id: string;
  zone: "Chef's Counter" | "Main Hearth Hall" | "Velvet Lounge" | "Starlight Terrace";
  cap: number;
  type: "circle" | "rect";
  x: number;
  y: number;
  r?: number;
  w?: number;
  h?: number;
  vibe: string;
}

export interface Review {
  name: string;
  role: string;
  quote: string;
}

export interface GalleryItem {
  cat: "The Fire" | "Plates" | "Cocktails" | "Atmosphere";
  tall: boolean;
  title: string;
  caption: string;
  url: string;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

export interface ReservationData {
  partySize: number;
  date: string;
  time: string;
  occasion: string;
  tableId: string;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  guestNotes: string;
  vipConfirmationCode?: string;
}

export interface ToastNotification {
  id: string;
  message: string;
  icon?: 'sparkles' | 'fire' | 'check' | 'cart' | 'gift';
}
