export interface Product {
  id: string;
  name: string;
  category: 'meat_fish' | 'fruit_veg' | 'grocery' | 'homeware_toiletries';
  price: string;
  brand: string;
  halal: boolean;
  description: string;
  availability: 'In Stock' | 'Limited Stock' | 'Out of Stock';
  customization?: string;
  weightOrSize?: string;
}

export const CATEGORIES = {
  meat_fish: {
    label: "Butcher's Block & Seafood",
    description: "Fully halal-certified meat, poultry, and fresh catches. Hand-cut and butchered to your exact request.",
    imagePlaceholder: "butcher"
  },
  fruit_veg: {
    label: "Market Garden Produce",
    description: "Fresh, vibrant seasonal Asian, African, and Afro-Caribbean fruits and vegetables.",
    imagePlaceholder: "produce"
  },
  grocery: {
    label: "The Global Pantry",
    description: "Tastes of home with 4,000+ authentic grocery items, flours, rices, spices, and drinks.",
    imagePlaceholder: "grocery"
  },
  homeware_toiletries: {
    label: "Homeware & International Care",
    description: "Traditional cooking utensils, steel woks, and classic international personal care brands.",
    imagePlaceholder: "homeware"
  }
};

export const PRODUCTS: Product[] = [
  // Halal Meat & Fish
  {
    id: "m1",
    name: "Halal Fresh British Lamb",
    category: "meat_fish",
    price: "£11.99 / kg",
    brand: "In-Store Butcher",
    halal: true,
    description: "Tender British lamb chops, shoulder, or leg. Cut to order by our expert craft butchers.",
    availability: "In Stock",
    customization: "Butchered to order (boneless, diced, or chops)",
    weightOrSize: "Sold by weight"
  },
  {
    id: "m2",
    name: "Halal Fresh High-Grade Goat Meat",
    category: "meat_fish",
    price: "£12.49 / kg",
    brand: "In-Store Butcher",
    halal: true,
    description: "Rich and savory goat meat, perfect for slow-cooked traditional curries and African stews.",
    availability: "In Stock",
    customization: "Butchered to order (diced on or off the bone)",
    weightOrSize: "Sold by weight"
  },
  {
    id: "m3",
    name: "Halal Premium Beef Prime Cuts",
    category: "meat_fish",
    price: "£9.99 / kg",
    brand: "In-Store Butcher",
    halal: true,
    description: "Fresh British beef steak cuts, ideal for grilling, stews, or roasting.",
    availability: "In Stock",
    customization: "Cut to preferred steak thickness or cubed for stews",
    weightOrSize: "Sold by weight"
  },
  {
    id: "m4",
    name: "Halal Whole Grade-A Chicken",
    category: "meat_fish",
    price: "£4.49 / kg",
    brand: "In-Store Poultry",
    halal: true,
    description: "Fresh, plump whole British chickens, grain-fed and fully halal-certified.",
    availability: "In Stock",
    customization: "Cleaned and portioned (quartered, halved, or skinless)",
    weightOrSize: "Approx. 1.5kg - 2.0kg"
  },
  {
    id: "m5",
    name: "Fresh Red Snapper",
    category: "meat_fish",
    price: "£13.99 / kg",
    brand: "Fresh Fish Counter",
    halal: true,
    description: "Line-caught premium red snapper, whole or steaked. Freshly delivered.",
    availability: "In Stock",
    customization: "Gilled, gutted, scaled, and filleted on request",
    weightOrSize: "Sold by weight"
  },
  {
    id: "m6",
    name: "Fresh Tilapia",
    category: "meat_fish",
    price: "£5.99 / kg",
    brand: "Fresh Fish Counter",
    halal: true,
    description: "Popular and fresh whole Tilapia, known for its mild and delicate flavour.",
    availability: "In Stock",
    customization: "Cleaned and prepared to your liking",
    weightOrSize: "Sold by weight"
  },
  {
    id: "m7",
    name: "Fresh Kingfish",
    category: "meat_fish",
    price: "£15.49 / kg",
    brand: "Fresh Fish Counter",
    halal: true,
    description: "Rich, meaty kingfish steaks, ideal for fish curries, pan-frying, or grilling.",
    availability: "Limited Stock",
    customization: "Sliced into steaks of your desired thickness",
    weightOrSize: "Sold by weight"
  },
  {
    id: "m8",
    name: "Halal Fresh Offal (Tripe, Kidney, Liver, Oxtail)",
    category: "meat_fish",
    price: "£4.99 - £8.99 / kg",
    brand: "In-Store Butcher",
    halal: true,
    description: "Fresh, well-cleaned beef or lamb offal (liver, kidney, tripe, and premium oxtail). Highly sought after for traditional soups.",
    availability: "In Stock",
    customization: "Cleaned and chopped by our butcher team",
    weightOrSize: "Sold by weight"
  },

  // Fruit & Veg
  {
    id: "f1",
    name: "Fresh Yellow Plantains",
    category: "fruit_veg",
    price: "£1.99 / kg",
    brand: "Market Garden",
    halal: true,
    description: "Naturally sweet yellow plantains. Perfect for dodo (fried plantain) or boiling.",
    availability: "In Stock",
    weightOrSize: "Sold by weight"
  },
  {
    id: "f2",
    name: "Green Cooking Plantains",
    category: "fruit_veg",
    price: "£1.89 / kg",
    brand: "Market Garden",
    halal: true,
    description: "Firm, unripe green plantains. Great for baking, frying as chips, or thickening soups.",
    availability: "In Stock",
    weightOrSize: "Sold by weight"
  },
  {
    id: "f3",
    name: "Fresh Tender Okra",
    category: "fruit_veg",
    price: "£3.99 / kg",
    brand: "Market Garden",
    halal: true,
    description: "Crisp, bright green okra pods. Essential for traditional okra soup, bhindi masala, or stews.",
    availability: "In Stock",
    weightOrSize: "Sold by weight"
  },
  {
    id: "f4",
    name: "Fresh Taro Root (Cocoa Yam)",
    category: "fruit_veg",
    price: "£4.49 / kg",
    brand: "Market Garden",
    halal: true,
    description: "Rich, starchy taro root. Ideal for boiling, steaming, or using in traditional West African and Asian dishes.",
    availability: "In Stock",
    weightOrSize: "Sold by weight"
  },
  {
    id: "f5",
    name: "Bright Green Bitter Melon (Karela)",
    category: "fruit_veg",
    price: "£4.29 / kg",
    brand: "Market Garden",
    halal: true,
    description: "Fresh Bitter gourd / Bitter melon. Excellent quality with firm skin, popular in subcontinent dishes.",
    availability: "In Stock",
    weightOrSize: "Sold by weight"
  },
  {
    id: "f6",
    name: "Scotch Bonnet & Mixed Birds Eye Chillies",
    category: "fruit_veg",
    price: "£1.49 / pack",
    brand: "Market Garden",
    halal: true,
    description: "Fiery, fresh scotch bonnets and Birds Eye chillies. High pungency and citrus undertone.",
    availability: "In Stock",
    weightOrSize: "200g pack"
  },

  // Grocery
  {
    id: "g1",
    name: "Tilda Pure Basmati Rice",
    category: "grocery",
    price: "£14.99",
    brand: "Tilda",
    halal: true,
    description: "Premium fragrant, long-grain basmati rice. Fluffy and non-sticky, perfect for biryanis and pilau.",
    availability: "In Stock",
    weightOrSize: "5kg bag"
  },
  {
    id: "g2",
    name: "Elephant Atta Medium Flour",
    category: "grocery",
    price: "£8.49",
    brand: "Elephant Atta",
    halal: true,
    description: "The UK's favorite brand of chapati flour. Premium blend of durum wheat and wholemeal.",
    availability: "In Stock",
    weightOrSize: "10kg bag"
  },
  {
    id: "g3",
    name: "Elephant Atta Chakki Gold Flour",
    category: "grocery",
    price: "£9.29",
    brand: "Elephant Atta",
    halal: true,
    description: "100% whole wheat flour, stoneground for soft, nutritious, and delicious chapatis and rotis.",
    availability: "In Stock",
    weightOrSize: "10kg bag"
  },
  {
    id: "g4",
    name: "Rubicon Mango Juice Drink",
    category: "grocery",
    price: "£1.79",
    brand: "Rubicon",
    halal: true,
    description: "Exotic, rich Alphonso mango nectar. Incredibly sweet and satisfying fruit juice drink.",
    availability: "In Stock",
    weightOrSize: "1L Carton"
  },
  {
    id: "g5",
    name: "Grace Foods Premium Canned Ackee",
    category: "grocery",
    price: "£7.99",
    brand: "Grace Foods",
    halal: true,
    description: "The premium national fruit of Jamaica, canned in brine. Perfect for preparing traditional Ackee & Saltfish.",
    availability: "In Stock",
    weightOrSize: "540g can"
  },
  {
    id: "g6",
    name: "Grace Foods Callaloo",
    category: "grocery",
    price: "£2.49",
    brand: "Grace Foods",
    halal: true,
    description: "Canned Jamaican green leaf vegetable (callaloo). Ready to heat and season.",
    availability: "In Stock",
    weightOrSize: "280g can"
  },
  {
    id: "g7",
    name: "Grace Foods Organic Coconut Milk",
    category: "grocery",
    price: "£1.39",
    brand: "Grace Foods",
    halal: true,
    description: "Creamy, rich coconut milk. Excellent base for Caribbean curries, rice & peas, and Asian dishes.",
    availability: "In Stock",
    weightOrSize: "400ml can"
  },
  {
    id: "g8",
    name: "Ahmed Chilli Garlic Sauce / Pickle Range",
    category: "grocery",
    price: "£2.19",
    brand: "Ahmed",
    halal: true,
    description: "Authentic, tangy chilli garlic sauce and multi-variety pickles (mango, mixed, lime). Pure taste of Pakistan.",
    availability: "In Stock",
    weightOrSize: "300g glass jar"
  },
  {
    id: "g9",
    name: "Al Rabih Premium Halva Blend",
    category: "grocery",
    price: "£3.49",
    brand: "Al Rabih",
    halal: true,
    description: "Sweet, crumbly sesame seed paste confection. Authentic Lebanese recipe, perfect with coffee.",
    availability: "In Stock",
    weightOrSize: "450g tub"
  },
  {
    id: "g10",
    name: "Laziza Kheer Mix (Pistachio & Almond)",
    category: "grocery",
    price: "£1.19",
    brand: "Laziza",
    halal: true,
    description: "Ready-to-use rice pudding mix seasoned with green cardamom, saffron, and nuts.",
    availability: "In Stock",
    weightOrSize: "155g box"
  },
  {
    id: "g11",
    name: "Amina Halal Tandoori Marinade",
    category: "grocery",
    price: "£2.59",
    brand: "Amina",
    halal: true,
    description: "Spiced, creamy yoghurt marinade. Fully halal ingredients, perfect for homemade tandoori chicken barbecues.",
    availability: "In Stock",
    weightOrSize: "375g jar"
  },

  // Homeware & Toiletries
  {
    id: "h1",
    name: "Traditional Heavy-Duty Cast Iron Karahi Pot",
    category: "homeware_toiletries",
    price: "£24.99",
    brand: "Bazaar Homeware",
    halal: true,
    description: "Traditional deep, circular cooking pot used in South Asian cooking. Retains heat perfectly.",
    availability: "In Stock",
    weightOrSize: "12-Inch Diameter"
  },
  {
    id: "h2",
    name: "Asian Stainless Steel Steam Basket cooker",
    category: "homeware_toiletries",
    price: "£14.99",
    brand: "Bazaar Homeware",
    halal: true,
    description: "Multi-layered steel steamer, perfect for making momos, dumplings, or steamed rice.",
    availability: "In Stock",
    weightOrSize: "3-tier"
  },
  {
    id: "h3",
    name: "Dettol Antiseptic Liquid (International Range)",
    category: "homeware_toiletries",
    price: "£4.99",
    brand: "Dettol",
    halal: true,
    description: "Trusted antiseptic liquid for first aid, laundry, and personal hygiene.",
    availability: "In Stock",
    weightOrSize: "500ml bottle"
  },
  {
    id: "h4",
    name: "Glow & Lovely Advanced Multi-Vitamin Cream",
    category: "homeware_toiletries",
    price: "£3.29",
    brand: "Glow & Lovely",
    halal: true,
    description: "Popular international skin moisturizer cream with vitamins B3, C, and E.",
    availability: "In Stock",
    weightOrSize: "80g tube"
  }
];
