export type PageRoute = 'home' | 'menu' | 'gallery' | 'about' | 'contact';

export type MenuCategory =
  | 'Starters'
  | 'Goan & Coastal Mains'
  | 'Tandoor & Breads'
  | 'Biryanis'
  | 'Bar Bites'
  | 'Mocktails'
  | 'Beverages';

export type DietaryLabel = 'Seafood' | 'Poultry' | 'Meat' | 'Veg' | 'Beverage';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  price: number;
  dietary: DietaryLabel;
  featured?: boolean;
  image?: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  dateLabel: string;
  rating: number;
  comment: string;
  context: string;
}

export type GalleryCategory = 'Dining' | 'Bar' | 'Exterior' | 'Events';

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  caption: string;
  image?: string;
  aspect: 'wide' | 'standard';
  accentTone?: 'amber' | 'emerald' | 'charcoal';
}

export interface OwnerProfile {
  name: string;
  role: string;
  welcomeMessage: string;
  storyParagraphOne: string;
  storyParagraphTwo: string;
  quote: string;
  sinceLabel: string;
}

export const IMAGES = {
  heroLounge: '/src/assets/images/hero_goan_lounge_1798640301737.jpg',
  fishCurry: '/src/assets/images/dish_goan_fish_curry_1798640301177.jpg',
  tandoorPlatter: '/src/assets/images/dish_tandoor_platter_1798640302792.jpg',
  coastalBiryani: '/src/assets/images/dish_coastal_biryani_1798640303319.jpg',
  signatureDrinks: '/src/assets/images/bar_signature_drinks_1798640303796.jpg',
  exteriorEvening: '/src/assets/images/exterior_goa_evening_1798640305083.jpg',
} as const;

export const RESTAURANT_INFO = {
  name: 'Three Star Restaurant and Bar',
  shortName: 'Three Star',
  tagline: 'Coastal Goan flavours, warm tandoor plates, and unhurried evenings in Nagve.',
  addressLine1: 'Verna Pirni, Nagve',
  addressLine2: 'Goa 403722',
  fullAddress: 'Verna Pirni, Nagve, Goa 403722',
  phoneDisplay: '086055 11353',
  phoneHref: 'tel:+918605511353',
  whatsappNumber: '918605511353',
  whatsappHref:
    'https://wa.me/918605511353?text=Hello%20Three%20Star%20Restaurant%20and%20Bar%2C%20I%20would%20like%20to%20inquire%20about%20a%20table.',
  hours: 'Monday – Sunday, 11:30 AM – 11:00 PM',
  hoursShort: 'Daily, 11:30 AM – 11:00 PM',
  rating: 3.7,
  reviewCount: 58,
  lat: 15.3571415,
  lng: 73.927286,
  coordinatesDisplay: '15.3571415, 73.927286',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=15.3571415,73.927286&t=k&z=20&ie=UTF8&iwloc=&output=embed',
  directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=15.3571415,73.927286',
  googleReviewUrl:
    'https://www.google.com/maps/search/?api=1&query=Three+Star+Restaurant+and+Bar+Verna+Pirni+Nagve+Goa+403722',
} as const;

export const DEFAULT_OWNER_PROFILE: OwnerProfile = {
  name: '[Owner Name Placeholder]',
  role: 'Founder & Host · Three Star Restaurant and Bar',
  welcomeMessage:
    'Welcome to Three Star Restaurant and Bar in Nagve. Whether you are stopping by for a relaxed afternoon fish curry lunch or gathering with friends over tandoor starters and evening drinks, our team is glad to have you at our table.',
  storyParagraphOne:
    '[Edit owner biography placeholder: Share how Three Star began in Verna Pirni, the family recipes behind the kitchen, and what local hospitality means to your team.]',
  storyParagraphTwo:
    '[Edit venue milestone placeholder: Highlight key dishes perfected over the years, community regulars from Verna and Nagve, and plans for seasonal coastal specials.]',
  quote: 'Good food takes patience, honest spices, and a room where everyone feels welcome.',
  sinceLabel: '[Year Established Placeholder]',
};

export const DEFAULT_RESPONSIBLE_SERVICE_NOTICE =
  '[Editable Responsible-Service Notice] Alcoholic beverages are served strictly to guests of legal drinking age as per Goa excise regulations (21+ years; valid photo ID may be requested). Please drink responsibly and arrange a designated driver or cab when enjoying our lounge bar. Last beverage order is taken at 10:30 PM.';

export const MENU_CATEGORIES: MenuCategory[] = [
  'Starters',
  'Goan & Coastal Mains',
  'Tandoor & Breads',
  'Biryanis',
  'Bar Bites',
  'Mocktails',
  'Beverages',
];

export const DEFAULT_MENU_ITEMS: MenuItem[] = [
  // Starters
  {
    id: 'st-1',
    name: 'Prawn Rava Fry',
    category: 'Starters',
    description: 'Fresh coastal prawns marinated in red chili-lime paste and pan-crisp semolina.',
    price: 420,
    dietary: 'Seafood',
    featured: true,
    image: IMAGES.tandoorPlatter,
  },
  {
    id: 'st-2',
    name: 'Squid Butter Garlic',
    category: 'Starters',
    description: 'Tender calamari rings tossed in toasted garlic butter, crushed pepper, and coriander.',
    price: 390,
    dietary: 'Seafood',
  },
  {
    id: 'st-3',
    name: 'Crispy Corn & Chili',
    category: 'Starters',
    description: 'Golden sweet corn kernels tossed with shallots, green chili, and fresh spring onion.',
    price: 240,
    dietary: 'Veg',
  },
  {
    id: 'st-4',
    name: 'Chicken Cafreal Dry',
    category: 'Starters',
    description: 'Goan-style chicken marinated with green coriander, cloves, cinnamon, and vinegar.',
    price: 340,
    dietary: 'Poultry',
  },
  // Goan & Coastal Mains
  {
    id: 'gm-1',
    name: 'Goan Kingfish Curry',
    category: 'Goan & Coastal Mains',
    description: 'Simmered kingfish steaks in roasted coconut and kokum masala, served with steamed rice.',
    price: 480,
    dietary: 'Seafood',
    featured: true,
    image: IMAGES.fishCurry,
  },
  {
    id: 'gm-2',
    name: 'Prawn Balchão Masala',
    category: 'Goan & Coastal Mains',
    description: 'Tangy, spiced tomato-and-vinegar reduction prepared in traditional Goan style.',
    price: 460,
    dietary: 'Seafood',
  },
  {
    id: 'gm-3',
    name: 'Chicken Xacuti',
    category: 'Goan & Coastal Mains',
    description: 'Slow-cooked curry with toasted coconut, star anise, fennel, and roasted red chilies.',
    price: 380,
    dietary: 'Poultry',
  },
  {
    id: 'gm-4',
    name: 'Vegetable Caldine',
    category: 'Goan & Coastal Mains',
    description: 'Mild turmeric and coconut milk stew with seasonal coastal vegetables and steamed rice.',
    price: 290,
    dietary: 'Veg',
  },
  // Tandoor & Breads
  {
    id: 'tb-1',
    name: 'Three Star Tandoor Platter',
    category: 'Tandoor & Breads',
    description: 'Assorted charcoal-grilled chicken tikka, spiced prawns, mint chutney, and pickled onions.',
    price: 680,
    dietary: 'Seafood',
    featured: true,
    image: IMAGES.tandoorPlatter,
  },
  {
    id: 'tb-2',
    name: 'Chicken Tikka',
    category: 'Tandoor & Breads',
    description: 'Yogurt-and-spice marinated boneless chicken roasted over live clay-oven embers.',
    price: 340,
    dietary: 'Poultry',
  },
  {
    id: 'tb-3',
    name: 'Paneer Malai Tikka',
    category: 'Tandoor & Breads',
    description: 'Soft cottage cheese finished in cream, crushed cardamom, and mild green chilies.',
    price: 310,
    dietary: 'Veg',
  },
  {
    id: 'tb-4',
    name: 'Butter Garlic Naan',
    category: 'Tandoor & Breads',
    description: 'Hand-stretched tandoor flatbread brushed with roasted garlic butter and coriander.',
    price: 90,
    dietary: 'Veg',
  },
  // Biryanis
  {
    id: 'bi-1',
    name: 'Coastal Prawn Handi Biryani',
    category: 'Biryanis',
    description: 'Aged saffron basmati layered with spiced prawns, caramelized onions, and cool raita.',
    price: 490,
    dietary: 'Seafood',
    featured: true,
    image: IMAGES.coastalBiryani,
  },
  {
    id: 'bi-2',
    name: 'Chicken Dum Biryani',
    category: 'Biryanis',
    description: 'Slow-steamed brass handi biryani fragrant with mint, whole spices, and fried shallots.',
    price: 370,
    dietary: 'Poultry',
    featured: true,
    image: IMAGES.coastalBiryani,
  },
  {
    id: 'bi-3',
    name: 'Subz Handi Biryani',
    category: 'Biryanis',
    description: 'Garden vegetables and basmati rice sealed and steamed with saffron and cashews.',
    price: 290,
    dietary: 'Veg',
  },
  // Bar Bites
  {
    id: 'bb-1',
    name: 'Masala Peanut Chaat',
    category: 'Bar Bites',
    description: 'Roasted peanuts tossed with finely chopped onion, tomato, lime, and chili powder.',
    price: 160,
    dietary: 'Veg',
  },
  {
    id: 'bb-2',
    name: 'Goan Sausage Fry',
    category: 'Bar Bites',
    description: 'Spicy local chouriço sautéed with sliced red onions, curry leaves, and potatoes.',
    price: 360,
    dietary: 'Meat',
  },
  {
    id: 'bb-3',
    name: 'Pepper Garlic Fries',
    category: 'Bar Bites',
    description: 'Crisp thick-cut fries tossed with cracked black pepper, sea salt, and house dip.',
    price: 190,
    dietary: 'Veg',
  },
  // Mocktails
  {
    id: 'mk-1',
    name: 'Emerald Mint Lime Cooler',
    category: 'Mocktails',
    description: 'Muddled garden mint, kaffir lime zest, chilled soda, and a hint of green apple.',
    price: 180,
    dietary: 'Beverage',
    featured: true,
    image: IMAGES.signatureDrinks,
  },
  {
    id: 'mk-2',
    name: 'Kokum Ginger Fizz',
    category: 'Mocktails',
    description: 'Goan kokum reduction shaken with crushed ginger, roasted cumin, and sparkling water.',
    price: 170,
    dietary: 'Beverage',
  },
  {
    id: 'mk-3',
    name: 'Spiced Mango Sunset',
    category: 'Mocktails',
    description: 'Alphonso mango nectar layered with fresh lime juice and a mild chili-salt rim.',
    price: 200,
    dietary: 'Beverage',
  },
  // Beverages
  {
    id: 'bv-1',
    name: 'House Bar Pour (30 ml / 60 ml)',
    category: 'Beverages',
    description: 'Placeholder price — update with current whisky, rum, gin, or Goan feni bar menu.',
    price: 260,
    dietary: 'Beverage',
  },
  {
    id: 'bv-2',
    name: 'Draft / Bottled Lager',
    category: 'Beverages',
    description: 'Served chilled from our bar counter. Price placeholder editable by management.',
    price: 220,
    dietary: 'Beverage',
  },
  {
    id: 'bv-3',
    name: 'Fresh Lime Soda (Sweet / Salt)',
    category: 'Beverages',
    description: 'Pressed fresh limes topped with crisp chilled soda water.',
    price: 110,
    dietary: 'Beverage',
  },
  {
    id: 'bv-4',
    name: 'Goan Sol Kadhi',
    category: 'Beverages',
    description: 'Refreshing chilled coconut milk digestif tinted with kokum, garlic, and green chili.',
    price: 140,
    dietary: 'Beverage',
  },
];

export const SAMPLE_REVIEWS: ReviewItem[] = [
  {
    id: 'rv-1',
    author: 'Rohan Desai',
    dateLabel: 'Sample review · Google',
    rating: 4,
    context: 'Evening dinner & drinks',
    comment:
      'Stopped by near Verna Pirni for dinner with colleagues. The fish curry and tandoor platter arrived hot, portions were fair, and the lounge area stays comfortable even on busy weekends.',
  },
  {
    id: 'rv-2',
    author: 'Sneha Fernandes',
    dateLabel: 'Sample review · Google',
    rating: 4,
    context: 'Family lunch',
    comment:
      'Convenient location in Nagve with quick service for weekday lunch. Chicken xacuti and garlic naan were standouts. Seating gets lively after 7 PM.',
  },
  {
    id: 'rv-3',
    author: 'Vikram Naik',
    dateLabel: 'Sample review · Google',
    rating: 3,
    context: 'Weekend bar visit',
    comment:
      'Good local hangout for drinks and bar bites at sensible prices. Service slowed slightly during the Friday rush, though the staff remained polite throughout.',
  },
  {
    id: 'rv-4',
    author: 'Priya Kulkarni',
    dateLabel: 'Sample review · Google',
    rating: 4,
    context: 'Takeaway & dining',
    comment:
      'Coastal prawn biryani was well spiced without being overly oily. Nice warm lighting indoors and easy to locate off the Verna Pirni road.',
  },
];

export const RATING_DISTRIBUTION = [
  {stars: 5, percent: 34, count: 20},
  {stars: 4, percent: 28, count: 16},
  {stars: 3, percent: 19, count: 11},
  {stars: 2, percent: 10, count: 6},
  {stars: 1, percent: 9, count: 5},
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Main Dining Room & Evening Service',
    category: 'Dining',
    caption: 'Warm amber pendant lighting over dark teak tables inside the main hall.',
    image: IMAGES.heroLounge,
    aspect: 'wide',
  },
  {
    id: 'gal-2',
    title: 'Cocktail & Mocktail Counter',
    category: 'Bar',
    caption: 'Signature spiced amber pours and emerald mint-lime coolers from the bar.',
    image: IMAGES.signatureDrinks,
    aspect: 'standard',
  },
  {
    id: 'gal-3',
    title: 'Evening Courtyard & Entrance',
    category: 'Exterior',
    caption: 'Tropical palms and softly lit veranda seating at Verna Pirni, Nagve.',
    image: IMAGES.exteriorEvening,
    aspect: 'wide',
  },
  {
    id: 'gal-4',
    title: 'Goan Kingfish Curry Table',
    category: 'Dining',
    caption: 'Traditional coconut-kokum fish curry plated with rava fry and steamed rice.',
    image: IMAGES.fishCurry,
    aspect: 'standard',
  },
  {
    id: 'gal-5',
    title: 'Charcoal Tandoor Spread',
    category: 'Events',
    caption: 'Group platters prepared fresh for weekend tables and private gatherings.',
    image: IMAGES.tandoorPlatter,
    aspect: 'standard',
  },
  {
    id: 'gal-6',
    title: 'Brass Handi Biryani Presentation',
    category: 'Dining',
    caption: 'Saffron-scented coastal biryani sealed and served hot at the table.',
    image: IMAGES.coastalBiryani,
    aspect: 'standard',
  },
  {
    id: 'gal-7',
    title: 'Weekend Live Music Corner',
    category: 'Events',
    caption: '[Photo slot placeholder — replace with real event or celebration photo from Nagve.]',
    aspect: 'standard',
    accentTone: 'amber',
  },
  {
    id: 'gal-8',
    title: 'Late-Evening Bar Lounge',
    category: 'Bar',
    caption: '[Photo slot placeholder — replace with bar counter, glassware, or spirits shelf photo.]',
    aspect: 'standard',
    accentTone: 'emerald',
  },
];
