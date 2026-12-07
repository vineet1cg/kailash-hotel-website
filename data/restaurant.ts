export type MenuItem = {
  name: string;
  price: number;
  featured?: boolean;
  customizable?: boolean;
  bestseller?: boolean;
};

export type MenuCategory = {
  name: string;
  description: string;
  items: MenuItem[];
};

export type RestaurantImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  kind: "restaurant" | "food" | "brand" | "menu" | "offer";
  source: string;
};

export type RestaurantVideo = {
  id: string;
  src: string;
  poster: string;
  width: number;
  height: number;
  duration: string;
  title: string;
  caption: string;
  category: "Kitchen" | "Dining room" | "Guests" | "Opening";
};

export type HouseSpecial = {
  title: string;
  priceLabel: string;
  summary: string;
  detail: string;
  badge: string;
  image: string;
  imageAlt: string;
};

const dailyHours = ["11:30 AM–4:00 PM", "6:30 PM–11:30 PM"];

export const restaurant = {
  lastVerified: "2026-12-07",
  sourceNote:
    "Business details, rating, reviews, hours and interior photos come from the restaurant's Google Maps listing, linked Swiggy menu, and media shared directly by the Kailash Food Corner team.",
  business: {
    name: "Kailash Food Corner",
    legalName: "KAILASH FOOD CORNER",
    tagline: "Pure vegetarian comfort food in Sargasan",
    primaryCategory: "Pure vegetarian multi-cuisine diner",
    cuisines: ["Gujarati", "Punjabi", "Chinese", "Bhaji Pav", "South Indian", "Shakes"],
    dietary: ["Vegetarian"],
    description:
      "A casual pure-vegetarian restaurant in Sargasan serving Punjabi mains, Indo-Chinese favourites, bhaji pav, thalis, South Indian dosa, tawa breads and shakes.",
    ownerStory:
      "Located at Shop 8, Avani Prasth beside HDFC Bank in Sargasan, Kailash Food Corner pairs an open, home-style kitchen with a warm neighbourhood dining room for daily lunches, family dinners, and TP 9 doorstep delivery.",
    address:
      "Shop 8, Avani Prasth, beside HDFC Bank, near Maruti Amrakunj 3, TP 9, Sargasan, Gandhinagar, Gujarat 382419, India",
    landmark: "Beside HDFC Bank, near Maruti Amrakunj 3, Surya Circle, TP 9, Sargasan",
    deliveryNote: "Free delivery in TP 9, Sargasan · ₹10 packing charge on parcel and delivery orders",
    payments: ["Google Pay", "BHIM UPI", "PhonePe", "Cash"],
    phone: {
      display: "+91 97241 70659",
      e164: "+919724170659",
    },
    orderPhone: {
      display: "+91 88667 76864",
      e164: "+918866776864",
    },
    email: "PLACEHOLDER: restaurant email address",
    plusCode: "5JX5+VG Gandhinagar, Gujarat",
    coordinates: { latitude: 23.1997283, longitude: 72.6087907 },
    mapsUrl: "https://maps.app.goo.gl/ALtQbq4yQu5KJS4E7",
    mapEmbedUrl:
      "https://www.google.com/maps?q=23.1997283,72.6087907&z=17&output=embed",
    orderingUrl:
      "https://www.swiggy.com/city/ahmedabad/kailash-food-corner-avani-prasth-gandhinagar-rest988552",
    swiggyUrl:
      "https://www.swiggy.com/city/ahmedabad/kailash-food-corner-avani-prasth-gandhinagar-rest988552",
    zomatoUrl:
      "https://www.zomato.com/ahmedabad/kailash-food-corner-sargasan-gandhinagar",
    priceContext: "Approximately ₹200 for two · Thalis starting at ₹100",
  },
  hours: [
    { day: "Monday", periods: dailyHours },
    { day: "Tuesday", periods: dailyHours },
    { day: "Wednesday", periods: dailyHours },
    { day: "Thursday", periods: dailyHours },
    { day: "Friday", periods: dailyHours },
    { day: "Saturday", periods: dailyHours },
    { day: "Sunday", periods: dailyHours },
  ],
  rating: {
    value: 4.7,
    count: 132,
    photoCount: 152,
    source: "Google Maps",
  },
  reviewHighlights: [
    {
      author: "Prasad Datar",
      rating: 4,
      text: "Tried thali parcel; quantity was good for a single serve.",
      context: "Google review",
    },
    {
      author: "Guest consensus",
      rating: 5,
      text: "Guests repeatedly highlight friendly service, generous portions, and reliable everyday value.",
      context: "Across 132 Google reviews",
    },
  ],
  houseSpecials: [
    {
      title: "Punjabi Thali",
      priceLabel: "₹100 – ₹160",
      summary: "Complete meal plates for daily lunch and dinner.",
      detail: "2 Sabji, fresh tawa roti, dal fry, jeera rice, salad, and papad. Regular lunch thali at ₹120 and Special Thali with sweet & buttermilk at ₹160.",
      badge: "Daily thali",
      image: "/images/offers/punjabi-thali-100.jpg",
      imageAlt: "Punjabi Thali flyer showing two sabzis, roti, rice, salad, gulab jamun and papad",
    },
    {
      title: "Mumbai-Style Pav Bhaji",
      priceLabel: "₹120 – ₹220",
      summary: "Slow-simmered vegetable bhaji finished with butter.",
      detail: "Available as Bhaji Only (₹120), classic Bhaji Pav (₹160), Cheese Bhaji Pav (₹220), plus Jain and Swaminarayan preparations.",
      badge: "House favourite",
      image: "/images/offers/mumbai-pav-bhaji.jpg",
      imageAlt: "Mumbai-style buttered Pav Bhaji served hot with toasted pav and chopped onions",
    },
    {
      title: "Half Sabji & 1 kg Party Packs",
      priceLabel: "From ₹130",
      summary: "Portioned for solo cravings or family get-togethers.",
      detail: "Half bowls: Veg Sabji ₹130, Paneer Sabji ₹150, Kaju Sabji ₹170. Bulk 1 kg packs: Veg Sabji ₹400 and Kaju Sabji ₹550.",
      badge: "Takeaway & TP 9",
      image: "/images/offers/bulk-1kg-sabji.jpg",
      imageAlt: "Kailash Food Corner bulk 1 kg Veg Sabji and Kaju Sabji promotional card",
    },
    {
      title: "Wok-Tossed Chinese & Soups",
      priceLabel: "From ₹140",
      summary: "Hot soups, paneer starters, Hakka noodles and fried rice.",
      detail: "Freshly tossed to order over high flame — Manchow Soup, Veg Manchurian, Paneer Chilli, and Chilli Garlic Noodles.",
      badge: "Cooked to order",
      image: "/images/offers/chinese-flavour.jpg",
      imageAlt: "Kailash Food Corner wok-tossed vegetarian noodles with paneer and bell peppers",
    },
  ] satisfies HouseSpecial[],
  images: [
    {
      src: "/images/kailash-storefront.jpg",
      alt: "Front entrance of Kailash Food Corner illuminated in Sargasan",
      width: 1280,
      height: 952,
      kind: "restaurant",
      source: "Google Maps listing",
    },
    {
      src: "/images/kailash-dining-room-cropped.jpg",
      alt: "Bright dining room with wooden tables, warm pendant lights and framed dish artwork",
      width: 1280,
      height: 950,
      kind: "restaurant",
      source: "Google Maps listing",
    },
    {
      src: "/images/kailash-table-menu.jpg",
      alt: "Kailash Food Corner menu booklet resting on a polished wooden dining table",
      width: 900,
      height: 1600,
      kind: "menu",
      source: "Google Maps listing",
    },
    {
      src: "/images/oreo-chocolate-shake.jpg",
      alt: "Chocolate Oreo shake topped with whipped cream and crushed cookies",
      width: 750,
      height: 1125,
      kind: "food",
      source: "Google Maps listing",
    },
    {
      src: "/images/butter-tawa-roti.jpg",
      alt: "Stack of fresh tawa chapati rotis served with butter and chutneys",
      width: 568,
      height: 512,
      kind: "food",
      source: "Google Maps listing",
    },
    {
      src: "/images/paneer-dish.jpg",
      alt: "Spiced paneer stir-fry served in a ceramic oval platter",
      width: 664,
      height: 512,
      kind: "food",
      source: "Google Maps listing",
    },
    {
      src: "/images/kailash-interior-logo-wall.jpg",
      alt: "Wood-panelled dining room wall and framed food illustrations at Kailash Food Corner",
      width: 720,
      height: 1280,
      kind: "restaurant",
      source: "Google Maps listing",
    },
    {
      src: "/images/menu-kaju-vegetable-sabji.jpg",
      alt: "Printed Kailash Food Corner menu sheet showing kaju and vegetable dishes",
      width: 1132,
      height: 1600,
      kind: "menu",
      source: "Google Maps listing; photographed prices may be older",
    },
    {
      src: "/images/kailash-logo-badge.png",
      alt: "Kailash Food Corner official crest featuring a chef toque, fork, spoon and moustache",
      width: 512,
      height: 512,
      kind: "brand",
      source: "Google Maps listing",
    },
    {
      src: "/images/offers/punjabi-thali-100.jpg",
      alt: "Owner flyer for Punjabi Thali at ₹100 with 2 sabji, roti, dal, rice, salad and papad",
      width: 1024,
      height: 1280,
      kind: "offer",
      source: "Owner WhatsApp archive",
    },
    {
      src: "/images/offers/mumbai-pav-bhaji.jpg",
      alt: "Owner flyer for Mumbai-style buttered Pav Bhaji at ₹120",
      width: 971,
      height: 1280,
      kind: "offer",
      source: "Owner WhatsApp archive",
    },
    {
      src: "/images/offers/paneer-butter-masala.jpg",
      alt: "Owner flyer for Pure Veg Paneer Butter Masala",
      width: 971,
      height: 1280,
      kind: "offer",
      source: "Owner WhatsApp archive",
    },
    {
      src: "/images/offers/chinese-flavour.jpg",
      alt: "Owner flyer for vegetarian Chinese noodles with free delivery in TP 9",
      width: 971,
      height: 1280,
      kind: "offer",
      source: "Owner WhatsApp archive",
    },
    {
      src: "/images/offers/south-indian-dosa.jpg",
      alt: "Owner flyer for South Indian crispy dosa served with three chutneys",
      width: 1024,
      height: 1280,
      kind: "offer",
      source: "Owner WhatsApp archive",
    },
    {
      src: "/images/offers/creamy-milkshakes.jpg",
      alt: "Owner flyer for chocolate, strawberry and butterscotch milkshakes",
      width: 1024,
      height: 1280,
      kind: "offer",
      source: "Owner WhatsApp archive",
    },
    {
      src: "/images/offers/warm-soups.jpg",
      alt: "Owner flyer for Tomato, Hot and Sour, and Manchow vegetarian soups",
      width: 960,
      height: 1280,
      kind: "offer",
      source: "Owner WhatsApp archive",
    },
    {
      src: "/images/offers/winter-half-sabji.jpg",
      alt: "Owner winter offer flyer for half Veg, Paneer, and Kaju Sabji bowls",
      width: 1086,
      height: 1448,
      kind: "offer",
      source: "Owner WhatsApp archive",
    },
    {
      src: "/images/offers/bulk-1kg-sabji.jpg",
      alt: "Owner hot offer flyer for 1 kg Veg Sabji at ₹400 and Kaju Sabji at ₹550",
      width: 1024,
      height: 1280,
      kind: "offer",
      source: "Owner WhatsApp archive",
    },
    {
      src: "/images/offers/monsoon-half-sabji.jpg",
      alt: "Owner monsoon offer flyer for half Veg, Paneer, and Kaju Sabji",
      width: 971,
      height: 1280,
      kind: "offer",
      source: "Owner WhatsApp archive",
    },
    {
      src: "/images/offers/monsoon-takeaway-offer.jpg",
      alt: "Owner takeaway discount flyer offering 10% off above ₹500 and 15% off above ₹1000",
      width: 1024,
      height: 1280,
      kind: "offer",
      source: "Owner WhatsApp archive",
    },
  ] satisfies RestaurantImage[],
  videos: [
    {
      id: "wok-kitchen-flames",
      src: "/videos/wok-kitchen-flames.mp4",
      poster: "/images/posters/wok-kitchen-flames.jpg",
      width: 478,
      height: 850,
      duration: "0:32",
      title: "High-flame wok & kitchen prep",
      caption: "Inside the Kailash kitchen during dinner rush — fresh paneer starters tossed over open flame.",
      category: "Kitchen",
    },
    {
      id: "navratri-thali-naan",
      src: "/videos/navratri-thali-naan.mp4",
      poster: "/images/posters/navratri-thali-naan.jpg",
      width: 576,
      height: 1024,
      duration: "0:27",
      title: "Plated Punjabi thali & naan",
      caption: "A closer look at the stainless thali tray with two sabzis, dal, jeera rice, papad and tandoori naan.",
      category: "Dining room",
    },
    {
      id: "fresh-roti-prep",
      src: "/videos/fresh-roti-prep.mp4",
      poster: "/images/posters/fresh-roti-prep.jpg",
      width: 480,
      height: 848,
      duration: "0:35",
      title: "Hand-rolled rotis & dining hall",
      caption: "Fresh dough rolled by hand on the kitchen counter and a walkthrough of the Avani Prasth dining hall.",
      category: "Kitchen",
    },
    {
      id: "sargasan-storefront-review",
      src: "/videos/sargasan-storefront-review.mp4",
      poster: "/images/posters/sargasan-storefront-review.jpg",
      width: 576,
      height: 1024,
      duration: "0:45",
      title: "Sargasan storefront & guest table",
      caption: "Outside Shop 8, Avani Prasth and guests sharing their experience over a finished thali.",
      category: "Guests",
    },
    {
      id: "guest-testimonials",
      src: "/videos/guest-testimonials.mp4",
      poster: "/images/posters/guest-testimonials.jpg",
      width: 480,
      height: 848,
      duration: "1:11",
      title: "Voices from the dining room",
      caption: "Regular guests in Sargasan talking about their favourite dishes at Kailash Food Corner.",
      category: "Guests",
    },
    {
      id: "opening-celebration",
      src: "/videos/opening-celebration.mp4",
      poster: "/images/posters/opening-celebration.jpg",
      width: 720,
      height: 1280,
      duration: "0:41",
      title: "Opening day in Avani Prasth",
      caption: "Ribbon cutting and family celebration from the day Kailash Food Corner opened its doors.",
      category: "Opening",
    },
  ] satisfies RestaurantVideo[],
  menuPriceNote:
    "Menu prices in INR were retrieved from the linked Swiggy listing on 6 December 2026. Dine-in thali rates and seasonal TP 9 takeaway offers come directly from the owner's posted rate cards; confirm current dine-in pricing when ordering.",
  menu: [
    {
      name: "Salads & Papad",
      description: "Vegetarian accompaniments from the restaurant's delivery menu.",
      items: [
        { name: "Roasted Papad", price: 35 },
        { name: "Fried Papad", price: 35 },
        { name: "Green Salad", price: 90 },
        { name: "Kachumber", price: 90 },
      ],
    },
    {
      name: "Chinese Starters",
      description: "Vegetarian starters from Kailash's Indo-Chinese selection.",
      items: [
        { name: "Paneer 65", price: 280 },
        { name: "Veg Crispy", price: 230 },
        { name: "Chilli Potato", price: 230 },
        { name: "Mushroom Chilli Dry", price: 280 },
        { name: "Paneer Chilli Dry", price: 280 },
        { name: "Paneer Chilli Gravy", price: 280 },
        { name: "Paneer Mushroom Dry", price: 260 },
        { name: "Veg Manchurian Dry", price: 190, featured: true },
        { name: "Veg Manchurian Gravy", price: 190 },
        { name: "Veg Spring Roll", price: 250 },
      ],
    },
    {
      name: "Soup",
      description: "Warm vegetarian bowls from the Chinese section.",
      items: [
        { name: "Hot & Sour Soup", price: 160 },
        { name: "Manchow Soup", price: 150 },
        { name: "Tomato Soup", price: 150 },
        { name: "Veg Noodle Soup", price: 140 },
      ],
    },
    {
      name: "Chinese Mains",
      description: "Vegetarian noodles and rice from the Indo-Chinese menu.",
      items: [
        { name: "Chilli Garlic Noodles", price: 220 },
        { name: "Chinese Bhel", price: 260 },
        { name: "Hakka Noodles", price: 180 },
        { name: "Veg Fried Rice", price: 210 },
        { name: "Manchurian Fried Rice", price: 180 },
        { name: "Manchurian Noodles", price: 180 },
        { name: "Schezwan Fried Rice", price: 190 },
        { name: "Schezwan Noodles", price: 240 },
      ],
    },
    {
      name: "Rice & Biryani",
      description: "Vegetarian rice dishes; biryanis are listed with raita.",
      items: [
        { name: "Jeera Rice", price: 180 },
        { name: "Masala Rice", price: 180 },
        { name: "Plain Rice", price: 160 },
        { name: "Anokhi Biryani with Raita", price: 330 },
        { name: "Hyderabadi Biryani with Raita", price: 300 },
        { name: "Steam Rice", price: 160 },
        { name: "Veg Biryani with Raita", price: 300 },
      ],
    },
    {
      name: "Pulao",
      description: "Vegetarian pulao from the rice menu.",
      items: [
        { name: "Paneer Cheese Pulao", price: 230, customizable: true },
        { name: "Veg Pulao", price: 160, bestseller: true, featured: true, customizable: true },
      ],
    },
    {
      name: "Bhaji Pav",
      description: "The restaurant's vegetarian bhaji pav and masala pav selection.",
      items: [
        { name: "Cheese Masala Pav", price: 220, customizable: true },
        { name: "Bhaji Only", price: 120, bestseller: true, customizable: true },
        { name: "Bhaji Pav", price: 160, featured: true, customizable: true },
        { name: "Cheese Bhaji Pav", price: 220, customizable: true },
        { name: "Jain Swaminarayan Bhaji Pav", price: 170, customizable: true },
        { name: "Masala Pav", price: 160, customizable: true },
        { name: "Swaminarayan Bhaji Pav", price: 170, customizable: true },
      ],
    },
    {
      name: "Tawa Breads",
      description: "Freshly listed tawa chapati and paratha options.",
      items: [
        { name: "Butter Tawa Chapati Roti", price: 20 },
        { name: "Butter Tawa Paratha", price: 40 },
        { name: "Plain Tawa Chapati Roti", price: 15 },
        { name: "Plain Tawa Paratha", price: 30 },
      ],
    },
    {
      name: "Dal",
      description: "Vegetarian lentil dishes from the Punjabi menu.",
      items: [
        { name: "Dal Fry", price: 150, bestseller: true, featured: true },
        { name: "Dal Palak", price: 190 },
        { name: "Dal Makhani", price: 210 },
        { name: "Dal Palak Tadka", price: 200 },
        { name: "Dal Tadka", price: 170 },
      ],
    },
    {
      name: "French Fries",
      description: "Vegetarian sides from the fast-food menu.",
      items: [
        { name: "Classic Fries", price: 160 },
        { name: "Peri Peri Fries", price: 190 },
        { name: "Salted Fries", price: 160 },
      ],
    },
    {
      name: "Shakes",
      description: "Cold shakes; customization is available on the delivery menu.",
      items: [
        { name: "Butterscotch Shake", price: 170, customizable: true },
        { name: "Chocolate Shake", price: 170, customizable: true },
        { name: "Mango Shake", price: 190, customizable: true },
        { name: "Oreo Shake", price: 180, featured: true, customizable: true },
        { name: "Strawberry Shake", price: 190, customizable: true },
        { name: "Brownie Shake", price: 210, customizable: true },
        { name: "KitKat Shake", price: 190, customizable: true },
        { name: "Vanilla Shake", price: 150, customizable: true },
      ],
    },
    {
      name: "Punjabi Paneer",
      description: "Vegetarian paneer and kofta dishes from the Punjabi section.",
      items: [
        { name: "Cheese Butter Masala", price: 350 },
        { name: "Palak Paneer", price: 290 },
        { name: "Paneer Bhurji", price: 330 },
        { name: "Paneer Butter Masala", price: 330, featured: true },
        { name: "Paneer Cheese Masala", price: 330 },
        { name: "Paneer Handi", price: 310, bestseller: true },
        { name: "Paneer Mushroom Masala", price: 350, bestseller: true },
        { name: "Paneer Mutter Masala", price: 320 },
        { name: "Paneer Pasanda", price: 330 },
        { name: "Paneer Patiala", price: 330 },
        { name: "Paneer Tawa Masala", price: 320 },
        { name: "Paneer Tikka Masala", price: 350 },
        { name: "Paneer Toofani", price: 320 },
        { name: "Shahi Paneer", price: 330 },
        { name: "Cheese Kofta", price: 360 },
        { name: "Paneer Kofta", price: 340 },
        { name: "Kailash Special Paneer", price: 350 },
        { name: "Malai Kofta (Sweet)", price: 340 },
        { name: "Paneer Angara", price: 350 },
        { name: "Paneer Kadai", price: 330 },
        { name: "Paneer Kaleji", price: 350 },
        { name: "Paneer Lababdar (Sweetness)", price: 320 },
        { name: "Paneer Makhani", price: 330 },
        { name: "Paneer Rajwadi", price: 320 },
        { name: "Paneer Taka Tak", price: 300 },
      ],
    },
    {
      name: "Kaju Specialities",
      description: "Vegetarian cashew-based mains from the Punjabi menu.",
      items: [
        { name: "Kaju Butter Masala", price: 350, bestseller: true, featured: true },
        { name: "Kaju Cheese Masala", price: 360 },
        { name: "Kaju Curry", price: 340 },
        { name: "Kaju Paneer Masala", price: 350 },
        { name: "Kaju Kofta", price: 330 },
        { name: "Kaju Kadai", price: 330 },
        { name: "Kaju Khoya (Sweet)", price: 330 },
        { name: "Kaju Masala", price: 340 },
      ],
    },
    {
      name: "Vegetable Sabji",
      description: "Vegetarian vegetable mains from the Punjabi section.",
      items: [
        { name: "Chana Masala", price: 260 },
        { name: "Methi Mutter Masala", price: 270 },
        { name: "Punjabi Dum Aloo", price: 280 },
        { name: "Rajwadi Handi", price: 280 },
        { name: "Veg Angara", price: 290 },
        { name: "Veg Handi", price: 280 },
        { name: "Veg Jaipuri", price: 290 },
        { name: "Veg Toofani", price: 300 },
        { name: "Aloo Mutter", price: 260 },
        { name: "Jeera Aloo", price: 250 },
        { name: "Mushroom Mutter Masala", price: 290 },
        { name: "Mix Veg", price: 260 },
        { name: "Sev Masala", price: 230 },
        { name: "Sev Tamatar", price: 210 },
        { name: "Veg Kadai", price: 290 },
        { name: "Veg Kailash Special", price: 300 },
        { name: "Veg Keema", price: 290 },
        { name: "Veg Kolhapuri", price: 290 },
        { name: "Veg Tawa Masala", price: 290 },
      ],
    },
  ] satisfies MenuCategory[],
} as const;

export const featuredItems = restaurant.menu.flatMap((category) =>
  category.items
    .filter((item) => item.featured)
    .map((item) => ({ ...item, category: category.name, description: category.description })),
);

export const publicEmail = restaurant.business.email.startsWith("PLACEHOLDER")
  ? null
  : restaurant.business.email;

export type RestaurantData = typeof restaurant;
