import { MenuItem, AlchemyStage, FloorTable, Review, GalleryItem } from '../types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 1,
    name: "45-Day Dry-Aged Ribeye",
    category: "Live-Fire Cuts",
    price: 58,
    featured: true,
    woodProfile: "White Oak & Marrow · 900°F",
    pairing: "Charred Oak Old Fashioned",
    meters: { smoke: 92, char: 96, richness: 94 },
    spice: 1,
    tags: ["Chef's Pick", "Gluten-Free"],
    notes: "Bone-in prime cut seared directly over 900°F white oak coals, basted with roasted bone marrow butter and charred scallion ash.",
    ingredients: ["White Oak Smoke", "Bone Marrow", "Himalayan Salt", "Black Garlic"],
    ambient: "rgba(255, 90, 31, 0.24)",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=850&q=85"
  },
  {
    id: 2,
    name: "Ember-Charred Octopus",
    category: "Raw & Smoked",
    price: 26,
    featured: true,
    woodProfile: "Applewood & Vine · 700°F",
    pairing: "Ember Mezcal Margarita",
    meters: { smoke: 84, char: 88, richness: 76 },
    spice: 3,
    tags: ["Chef's Pick", "Spicy", "Gluten-Free"],
    notes: "Spanish octopus blistered over open flame, glazed in Calabrian chili honey with smoked fingerling potatoes and saffron aioli.",
    ingredients: ["Calabrian Chili", "Wild Honey", "Saffron Aioli", "Charred Lemon"],
    ambient: "rgba(229, 169, 60, 0.24)",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=850&q=85"
  },
  {
    id: 3,
    name: "Smoked Wagyu Beef Tartare",
    category: "Raw & Smoked",
    price: 28,
    featured: true,
    woodProfile: "Cold Cherrywood Smoke · 250°F",
    pairing: "Smoked Negroni Sbagliato",
    meters: { smoke: 78, char: 35, richness: 95 },
    spice: 1,
    tags: ["Chef's Pick", "Gluten-Free"],
    notes: "Hand-cut A5 Wagyu kissed with cold cherrywood smoke under glass, cured egg yolk, black truffle oil, and grilled sourdough.",
    ingredients: ["A5 Wagyu", "Cherrywood Smoke", "Cured Yolk", "Black Truffle"],
    ambient: "rgba(180, 83, 9, 0.24)",
    image: "https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&w=850&q=85"
  },
  {
    id: 4,
    name: "Cedar-Plank Black Cod",
    category: "Live-Fire Cuts",
    price: 46,
    featured: true,
    woodProfile: "Smoldering Cedar · 450°F",
    pairing: "Yuzu & Juniper Highball",
    meters: { smoke: 82, char: 68, richness: 88 },
    spice: 1,
    tags: ["Chef's Pick", "Gluten-Free"],
    notes: "Red miso-glazed Alaskan black cod slow-roasted on smoldering cedar planks with charred baby bok choy and smoked dashi.",
    ingredients: ["Alaskan Cod", "Red Miso", "Smoked Dashi", "Cedar Aroma"],
    ambient: "rgba(229, 169, 60, 0.22)",
    image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=850&q=85"
  },
  {
    id: 5,
    name: "Harissa Wood-Roasted Cauliflower",
    category: "Hearth Sides",
    price: 22,
    featured: true,
    woodProfile: "White Oak Ember · 700°F",
    pairing: "Smoked Rose Spritz",
    meters: { smoke: 80, char: 86, richness: 72 },
    spice: 3,
    tags: ["Vegan", "Spicy", "Gluten-Free"],
    notes: "Whole hearth-roasted heirloom cauliflower steak lacquered in smoky rose harissa over whipped tahini and toasted pine nuts.",
    ingredients: ["Rose Harissa", "Whipped Tahini", "Pine Nuts", "Pomegranate"],
    ambient: "rgba(255, 90, 31, 0.22)",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=850&q=85"
  },
  {
    id: 6,
    name: "Smoked Valrhona Chocolate Tart",
    category: "Desserts",
    price: 16,
    featured: true,
    woodProfile: "Torched Oak & Salt · 450°F",
    pairing: "Charred Oak Old Fashioned",
    meters: { smoke: 62, char: 54, richness: 98 },
    spice: 0,
    tags: ["Chef's Pick"],
    notes: "70% dark Valrhona ganache infused with smoked cream, torched marshmallow meringue, Maldon sea salt, and espresso anglaise.",
    ingredients: ["70% Valrhona", "Torched Meringue", "Maldon Salt", "Espresso"],
    ambient: "rgba(180, 83, 9, 0.28)",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=850&q=85"
  },
  {
    id: 7,
    name: "Wild Mushroom & Truffle Flatbread",
    category: "Hearth Sides",
    price: 24,
    featured: false,
    woodProfile: "Brick Hearth Floor · 750°F",
    pairing: "Pinot Noir Reserve",
    meters: { smoke: 72, char: 82, richness: 85 },
    spice: 0,
    tags: ["Chef's Pick"],
    notes: "Blistered hearth sourdough topped with roasted chanterelles, aged fontina, thyme, and black winter truffle oil.",
    ingredients: ["Chanterelles", "Black Truffle", "Aged Fontina", "Wild Thyme"],
    ambient: "rgba(217, 119, 6, 0.22)",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=850&q=85"
  },
  {
    id: 8,
    name: "Hearth-Roasted Peach Sorbet",
    category: "Desserts",
    price: 15,
    featured: false,
    woodProfile: "Orchard Embers · 400°F",
    pairing: "Champagne Brut",
    meters: { smoke: 45, char: 52, richness: 65 },
    spice: 0,
    tags: ["Vegan", "Gluten-Free"],
    notes: "Caramelized orchard peaches, smoked maple reduction, and house-churned Madagascar vanilla oat sorbet.",
    ingredients: ["Orchard Peach", "Smoked Maple", "Madagascar Vanilla", "Mint"],
    ambient: "rgba(229, 169, 60, 0.22)",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=850&q=85"
  },
  {
    id: 9,
    name: "Charred Oak Old Fashioned",
    category: "Smoked Cocktails",
    price: 19,
    featured: false,
    woodProfile: "Torched Oak Stave · Tableside",
    pairing: "45-Day Dry-Aged Ribeye",
    meters: { smoke: 88, char: 74, richness: 90 },
    spice: 1,
    tags: ["Chef's Pick", "Vegan", "Gluten-Free"],
    notes: "Small-batch Kentucky bourbon, maple-smoke demerara, aromatic bitters, and torched rosemary smoked tableside.",
    ingredients: ["Small-Batch Bourbon", "Oak Smoke", "Maple Demerara", "Rosemary"],
    ambient: "rgba(255, 90, 31, 0.26)",
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=850&q=85"
  },
  {
    id: 10,
    name: "Ember Mezcal Margarita",
    category: "Smoked Cocktails",
    price: 18,
    featured: false,
    woodProfile: "Charred Pineapple · Lava Salt",
    pairing: "Ember-Charred Octopus",
    meters: { smoke: 85, char: 65, richness: 70 },
    spice: 3,
    tags: ["Spicy", "Vegan", "Gluten-Free"],
    notes: "Artisanal espadín mezcal, hearth-charred pineapple, fresh lime, habanero tincture, and black volcanic salt rim.",
    ingredients: ["Espadín Mezcal", "Charred Pineapple", "Habanero", "Lava Salt"],
    ambient: "rgba(229, 169, 60, 0.25)",
    image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=850&q=85"
  }
];

export const ALCHEMY_STAGES: AlchemyStage[] = [
  {
    stage: "Stage 01",
    temp: 250,
    label: "250°F Cold Smoke",
    shortLabel: "Cold Smoke",
    wood: "Cherrywood & Herbs",
    fuel: "Fuel: Smoldering Cherrywood Shavings",
    angle: 45,
    arcPct: 0.25,
    color: "#60a5fa",
    glow: "rgba(96, 165, 250, 0.32)",
    ambient: "radial-gradient(circle at 30% 50%, rgba(96, 165, 250, 0.16), transparent 62%)",
    flameIntensity: 0.35,
    dishId: 3,
    technique: "Delicate cold cherrywood wisps are captured under crystal cloches at 250°F, perfuming raw A5 Wagyu Tartare with ethereal aroma without cooking a single fiber."
  },
  {
    stage: "Stage 02",
    temp: 450,
    label: "450°F Applewood Slow Roast",
    shortLabel: "Slow Roast",
    wood: "Applewood & Cedar",
    fuel: "Fuel: Aged Orchard Applewood & Cedar Planks",
    angle: 135,
    arcPct: 0.5,
    color: "#E5A93C",
    glow: "rgba(229, 169, 60, 0.45)",
    ambient: "radial-gradient(circle at 30% 50%, rgba(229, 169, 60, 0.2), transparent 62%)",
    flameIntensity: 0.58,
    dishId: 4,
    technique: "Gentle radiant embers at 450°F slowly caramelize red miso over Alaskan Black Cod resting on damp cedar planks, yielding buttery flakes infused with sweet orchard smoke."
  },
  {
    stage: "Stage 03",
    temp: 700,
    label: "700°F White Oak Grill",
    shortLabel: "Oak Grill",
    wood: "Seasoned White Oak",
    fuel: "Fuel: Live White Oak Split Logs",
    angle: 225,
    arcPct: 0.75,
    color: "#f97316",
    glow: "rgba(249, 115, 22, 0.55)",
    ambient: "radial-gradient(circle at 30% 50%, rgba(249, 115, 22, 0.22), transparent 62%)",
    flameIntensity: 0.8,
    dishId: 2,
    technique: "Suspended inches above dancing 700°F white-oak tongues, Spanish Octopus develops crisp charred tentacles while staying meltingly tender inside its Calabrian chili glaze."
  },
  {
    stage: "Stage 04",
    temp: 900,
    label: "900°F Blistering Hearth Sear",
    shortLabel: "Hearth Sear",
    wood: "Incandescent Oak Coals",
    fuel: "Fuel: 900°F Incandescent White Oak Coal Bed",
    angle: 330,
    arcPct: 0.98,
    color: "#FF5A1F",
    glow: "rgba(255, 90, 31, 0.7)",
    ambient: "radial-gradient(circle at 30% 50%, rgba(255, 90, 31, 0.26), transparent 62%)",
    flameIntensity: 1.0,
    dishId: 1,
    technique: "Cast directly over incandescent 900°F white-oak coals for a mahogany Maillard crust in 90 seconds, locking in bone-marrow juices while perfuming our 45-day dry-aged Ribeye."
  }
];

export const REVIEWS: Review[] = [
  { name: "Julian M.", role: "Food & Wine Critic", quote: "The 45-day ribeye tastes like pure liquid amber. Easily the most theatrical wood-fired dining room in the city." },
  { name: "Camille R.", role: "Michelin Enthusiast", quote: "Sitting at the Chef's Counter watching 900°F embers dance inches from our plates was unforgettable." },
  { name: "Devon K.", role: "Verified Guest", quote: "That Smoked Valrhona Chocolate Tart and Charred Oak Old Fashioned ruined every other restaurant for us." },
  { name: "Sophia L.", role: "Design Director", quote: "Dark, seductive, and impossibly warm. The vinyl playlist and candlelight make it the ultimate date night." }
];

export const TIME_SLOTS: string[] = ["5:30 PM", "6:00 PM", "6:45 PM", "7:30 PM", "8:15 PM", "9:00 PM", "9:45 PM", "10:30 PM"];
export const OCCASIONS: string[] = ["Date Night", "Anniversary", "Birthday", "Business Dinner", "Celebration"];

export const FLOOR_TABLES: FloorTable[] = [
  { id: "C1", zone: "Chef's Counter", cap: 2, type: "circle", x: 115, y: 90, r: 16, vibe: "Front-row hearth heat & direct chef interaction." },
  { id: "C2", zone: "Chef's Counter", cap: 2, type: "circle", x: 192, y: 90, r: 16, vibe: "Center hearth spotlight with complimentary welcome bite." },
  { id: "C3", zone: "Chef's Counter", cap: 2, type: "circle", x: 268, y: 90, r: 16, vibe: "Watch live plating and tableside smoke infusions." },
  { id: "C4", zone: "Chef's Counter", cap: 2, type: "circle", x: 345, y: 90, r: 16, vibe: "Corner hearth perch next to the cocktail pass." },

  { id: "T1", zone: "Main Hearth Hall", cap: 4, type: "rect", x: 44, y: 158, w: 54, h: 36, vibe: "Warm candlelit 4-top with full open-kitchen view." },
  { id: "T2", zone: "Main Hearth Hall", cap: 6, type: "rect", x: 124, y: 158, w: 64, h: 36, vibe: "Centerpiece obsidian stone table for celebratory groups." },
  { id: "T3", zone: "Main Hearth Hall", cap: 2, type: "rect", x: 214, y: 158, w: 46, h: 36, vibe: "Intimate two-top framed by glowing amber sconces." },
  { id: "T4", zone: "Main Hearth Hall", cap: 4, type: "rect", x: 76, y: 214, w: 58, h: 36, vibe: "Cozy banquette near the curated vinyl console." },
  { id: "T5", zone: "Main Hearth Hall", cap: 4, type: "rect", x: 176, y: 214, w: 58, h: 36, vibe: "Prime dining room view with effortless bar access." },

  { id: "L1", zone: "Velvet Lounge", cap: 4, type: "rect", x: 320, y: 158, w: 96, h: 38, vibe: "Plush tucked-away velvet booth for private conversation." },
  { id: "L2", zone: "Velvet Lounge", cap: 6, type: "rect", x: 320, y: 214, w: 96, h: 38, vibe: "VIP corner lounge booth with dedicated sommelier." },

  { id: "R1", zone: "Starlight Terrace", cap: 2, type: "circle", x: 105, y: 318, r: 19, vibe: "Heated fire-pit table under the night sky." },
  { id: "R2", zone: "Starlight Terrace", cap: 4, type: "rect", x: 192, y: 300, w: 76, h: 34, vibe: "Panoramic city twilight view surrounded by olive trees." },
  { id: "R3", zone: "Starlight Terrace", cap: 2, type: "circle", x: 355, y: 318, r: 19, vibe: "Romantic lantern-lit terrace table for two." }
];

export const GALLERY_IMAGES: GalleryItem[] = [
  { cat: "The Fire", tall: true, title: "900°F White-Oak Hearth", caption: "Live fire cooking at the heart of EMBER's open kitchen.", url: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1000&q=85" },
  { cat: "Plates", tall: false, title: "45-Day Dry-Aged Ribeye", caption: "Seared over glowing embers and finished with marrow butter.", url: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=85" },
  { cat: "Cocktails", tall: true, title: "Smoked Botanical Ritual", caption: "Hand-carved crystal ice and tableside oak smoke.", url: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1000&q=85" },
  { cat: "Atmosphere", tall: false, title: "The Obsidian Dining Room", caption: "Warm amber lighting, raw stone textures, and velvet booths.", url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=85" },
  { cat: "Plates", tall: true, title: "Artisanal Hearth Plating", caption: "Seasonal harvests meeting precise culinary craft.", url: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=85" },
  { cat: "Atmosphere", tall: false, title: "Late Night Vinyl Bar", caption: "Curated analog records and rare small-batch spirits.", url: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1000&q=85" },
  { cat: "Cocktails", tall: false, title: "Ember Mezcal Infusion", caption: "Charred pineapple, volcanic salt, and artisanal mezcal.", url: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=1000&q=85" },
  { cat: "The Fire", tall: false, title: "Hearth-Seared Precision", caption: "Cast iron heat meeting heritage dry-aged cuts.", url: "https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=1000&q=85" }
];

export const WHEEL_DISHES = [MENU_ITEMS[0], MENU_ITEMS[1], MENU_ITEMS[3], MENU_ITEMS[5], MENU_ITEMS[8]];

export const PAGE_SUBTITLES: Record<string, string> = {
  home: "Wood-Fired Kitchen & Bar",
  menu: "Culinary Alchemy & Live-Fire Menu",
  reserve: "VIP Table Reservations & Floor Plan",
  story: "Heritage, Hearth & Philosophy"
};

export interface WoodSommelierItem {
  id: string;
  name: string;
  origin: string;
  temp: string;
  burnTime: string;
  notes: string;
  meters: { smoke: number; sweet: number; char: number; earth: number };
  glow: string;
  dishId: number;
  drinkId: number;
}

export const WOOD_SOMMELIER: WoodSommelierItem[] = [
  {
    id: "oak",
    name: "White Oak",
    origin: "Appalachian Seasoned Heartwood",
    temp: "900°F",
    burnTime: "4.5 hrs",
    notes: "Dense, clean-burning heartwood delivering bold toasted-vanilla char aromatics and searing radiant heat ideal for thick dry-aged cuts.",
    meters: { smoke: 88, sweet: 52, char: 96, earth: 84 },
    glow: "radial-gradient(circle at 72% 48%, rgba(255, 90, 31, 0.22), transparent 60%)",
    dishId: 1,
    drinkId: 9
  },
  {
    id: "applewood",
    name: "Applewood",
    origin: "Hudson Valley Orchard Prunings",
    temp: "520°F",
    burnTime: "2.5 hrs",
    notes: "Delicate, subtly sweet orchard smoke that caramelizes delicate shellfish and butter sauces without masking ocean minerality.",
    meters: { smoke: 58, sweet: 92, char: 62, earth: 54 },
    glow: "radial-gradient(circle at 72% 48%, rgba(212, 175, 55, 0.22), transparent 60%)",
    dishId: 4,
    drinkId: 10
  },
  {
    id: "binchotan",
    name: "Binchotan Charcoal",
    origin: "Kishu Wakayama White Oak",
    temp: "980°F",
    burnTime: "6.0 hrs",
    notes: "Ultra-pure Japanese white charcoal radiating intense infrared heat with whisper-clean smoke for blistered Wagyu and wild mushrooms.",
    meters: { smoke: 44, sweet: 30, char: 99, earth: 78 },
    glow: "radial-gradient(circle at 72% 48%, rgba(239, 68, 68, 0.22), transparent 60%)",
    dishId: 5,
    drinkId: 9
  },
  {
    id: "cherrywood",
    name: "Cherrywood",
    origin: "Pacific Northwest Aged Timber",
    temp: "420°F",
    burnTime: "3.0 hrs",
    notes: "Silky, mahogany-tinted smoke layered with dark stone-fruit sweetness—tailored for cold-smoked bone marrow and dark cacao desserts.",
    meters: { smoke: 76, sweet: 86, char: 54, earth: 72 },
    glow: "radial-gradient(circle at 72% 48%, rgba(190, 62, 48, 0.24), transparent 60%)",
    dishId: 3,
    drinkId: 10
  }
];
