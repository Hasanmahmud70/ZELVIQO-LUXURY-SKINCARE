// ============================================================================
// ZELVIQO LUXURY SKIN CARE - PRODUCTION STOREFRONT & SUPABASE ARCHITECTURE
// ============================================================================
// SECURITY NOTICE: Only the public Supabase URL and public ANON key belong here.
// NEVER place service_role keys, database passwords, or payment secrets in JS.
// ============================================================================

const SUPABASE_CONFIG = {
  url: "https://YOUR_PROJECT_ID.supabase.co",
  anonKey: "YOUR_SUPABASE_PUBLIC_ANON_KEY"
};

const STORE_CONFIG = {
  whatsappNumber: "8801860821074",
  currency: "৳",
  dhakaDeliveryFee: 70,
  outsideDeliveryFee: 130,
  freeShippingThreshold: 2000,
  merchantNumber: "01860-821074"
};

// Initialize Supabase Client safely if configured
let supabaseClient = null;
if (
  window.supabase &&
  SUPABASE_CONFIG.url.startsWith("https://") &&
  !SUPABASE_CONFIG.url.includes("YOUR_PROJECT_ID")
) {
  supabaseClient = window.supabase.createClient(SUPABASE_CONFIG.url, SUPABASE_CONFIG.anonKey);
}

// ============================================================================
// SECURITY UTILITIES (XSS Prevention & Bangladesh Input Validation)
// ============================================================================
function escapeHTML(str) {
  if (str === null || str === undefined) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function isValidBDPhone(phone) {
  return /^01[3-9]\d{8}$/.test(String(phone || "").trim());
}

function generatePlaceholderSVG(title, subtitle = "ZELVIQO Luxury Skin Care") {
  const safeTitle = escapeHTML(title).slice(0, 34);
  const safeSub = escapeHTML(subtitle).slice(0, 40);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#0c2b21"/>
        <stop offset="100%" stop-color="#194d3c"/>
      </linearGradient>
    </defs>
    <rect width="600" height="600" fill="url(#bg)"/>
    <rect x="28" y="28" width="544" height="544" rx="16" fill="none" stroke="#c59b6d" stroke-width="2" stroke-opacity="0.65"/>
    <text x="300" y="255" fill="#c59b6d" font-family="Georgia, serif" font-size="34" font-weight="bold" letter-spacing="4" text-anchor="middle">ZELVIQO</text>
    <text x="300" y="305" fill="#ffffff" font-family="sans-serif" font-size="18" font-weight="600" text-anchor="middle">${safeTitle}</text>
    <text x="300" y="340" fill="#d9e4df" font-family="sans-serif" font-size="13" text-anchor="middle">${safeSub}</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

// ============================================================================
// BANGLADESH 64 DISTRICTS & LOCALIZATION DICTIONARY
// ============================================================================
const BD_DISTRICTS = [
  "Dhaka", "Gazipur", "Narayanganj", "Savar", "Keraniganj",
  "Bagerhat", "Bandarban", "Barguna", "Barishal", "Bhola", "Bogura",
  "Brahmanbaria", "Chandpur", "Chapainawabganj", "Chattogram", "Chuadanga",
  "Cox's Bazar", "Cumilla", "Dinajpur", "Faridpur", "Feni", "Gaibandha",
  "Gopalganj", "Habiganj", "Jamalpur", "Jashore", "Jhalokati", "Jhenaidah",
  "Joypurhat", "Khagrachhari", "Khulna", "Kishoreganj", "Kurigram", "Kushtia",
  "Lakshmipur", "Lalmonirhat", "Madaripur", "Magura", "Manikganj", "Meherpur",
  "Moulvibazar", "Munshiganj", "Mymensingh", "Naogaon", "Narail", "Narsingdi",
  "Natore", "Netrokona", "Nilphamari", "Noakhali", "Pabna", "Panchagarh",
  "Patuakhali", "Pirojpur", "Rajbari", "Rajshahi", "Rangamati", "Rangpur",
  "Satkhira", "Shariatpur", "Sherpur", "Sirajganj", "Sunamganj", "Sylhet",
  "Tangail", "Thakurgaon"
];

const translations = {
  en: {
    topNotice: "100% Authentic Imported Skincare &bull; Free Delivery on Orders ৳2,000+ &bull; Code: <strong>GLOW10</strong>",
    searchBtn: "Search",
    myCart: "My Bag",
    menuMain: "EXPLORE STORE",
    menuCats: "SKINCARE CATEGORIES",
    menuSupport: "CLIENT SERVICES",
    navHome: "Home",
    navAll: "Complete Catalogue",
    navBuilder: "Build Your Combo (15% Off)",
    navQuiz: "Skin Consultation Quiz",
    navGuide: "Skincare Education & Guide",
    navProfile: "Customer Account & Orders",
    navTrack: "Track Your Parcel",
    navAbout: "Our Brand Story",
    navPolicy: "Delivery & Return Policy",
    navContact: "Contact Concierge",
    shopByCat: "Shop by Skincare Category",
    viewAll: "Browse Full Catalogue &rarr;",
    popularTitle: "Best-Selling Formulations"
  },
  bn: {
    topNotice: "১০০% অরিজিনাল ইমপোর্টেড স্কিনকেয়ার &bull; ৳২,০০০+ অর্ডারে ফ্রি ডেলিভারি &bull; কোড: <strong>GLOW10</strong>",
    searchBtn: "খুঁজুন",
    myCart: "ব্যাগ",
    menuMain: "মেনু",
    menuCats: "স্কিনকেয়ার ক্যাটাগরি",
    menuSupport: "কাস্টমার সার্ভিস",
    navHome: "হোম পেজ",
    navAll: "সব স্কিনকেয়ার প্রোডাক্ট",
    navBuilder: "নিজের কম্বো বানান (১৫% ছাড়)",
    navQuiz: "স্কিন কনসালটেশন কুইজ",
    navGuide: "দৈনিক স্কিনকেয়ার গাইড",
    navProfile: "আমার অ্যাকাউন্ট ও অর্ডার",
    navTrack: "অর্ডার ট্র্যাক করুন",
    navAbout: "আমাদের সম্পর্কে",
    navPolicy: "ডেলিভারি ও রিটার্ন পলিসি",
    navContact: "যোগাযোগ করুন",
    shopByCat: "ক্যাটাগরি অনুযায়ী কিনুন",
    viewAll: "সব প্রোডাক্ট দেখুন &rarr;",
    popularTitle: "সেরা বিক্রি হওয়া প্রোডাক্টসমূহ"
  }
};

let currentLang = "en";

const categoryMeta = {
  all: { title: "All Skincare Products", desc: "Complete collection of 100% authentic imported skincare across all categories." },
  cleanser: { title: "Face Wash & Gentle Cleansers", desc: "Soap-free, pH-balanced face washes to purify pores without drying skin." },
  toner: { title: "Hydrating Toners & Essences", desc: "Soothing pH-balancing toners & essences for deep hydration and barrier prep." },
  serum: { title: "Targeted Face Serums", desc: "Concentrated Vitamin C, Niacinamide & Alpha Arbutin serums for visible radiance." },
  moisturizer: { title: "Moisturizers & Night Gels", desc: "Deep barrier-repair hydration for soft, plump, healthy-looking skin." },
  sunscreen: { title: "Sunscreen SPF 50+ PA+++", desc: "Lightweight, zero-white-cast sun protection tailored for Bangladeshi weather." },
  combo: { title: "Curated Value Combo Sets", desc: "Complete multi-step skincare bundles with extra savings." }
};

// ============================================================================
// PRESERVED CATALOGUE DATA (All 16 Products & Pricing Preserved)
// ============================================================================
const SEED_PRODUCTS = [
  {
    id: 1,
    isHit: true,
    isNew: false,
    name: "Dr. Rashel Vitamin C Brightening & Anti-Aging Face Serum",
    category: "serum",
    categoryLabel: "Face Serum",
    concern: "brightening",
    volume: "50ml",
    skinType: "All Skin Types",
    regularPrice: 820,
    salePrice: 620,
    stockQty: 30,
    inStock: true,
    image: "product-1.jpg",
    gallery: ["product-1.jpg", "product-1-2.jpg"],
    description: "Lightweight antioxidant Vitamin C serum that fades dullness, evens skin tone, and boosts natural radiance.",
    ingredients: ["3-O-Ethyl Ascorbic Acid (Vitamin C)", "Sodium Hyaluronate (Hyaluronic Acid)", "Glycerin & Glycereth-26", "Hydrolyzed Collagen"],
    benefits: ["Brightens dull, fatigued, and uneven-looking skin", "Visibly reduces dark spots and sun tan", "Delivers lightweight daily moisture", "Provides antioxidant defense against urban pollution"],
    howToUse: ["Cleanse face and pat dry.", "Apply 3–4 drops evenly onto face and neck.", "Massage gently until absorbed, then apply moisturizer and morning SPF 50+."],
    reviews: [{ user: "Nusrat Jahan (Uttara)", rating: 5, text: "100% original product! Within 2 weeks my skin looks noticeably brighter." }]
  },
  {
    id: 2,
    isHit: true,
    isNew: false,
    name: "Care & Repair UV Defense Matte Sunscreen SPF 50+ PA+++",
    category: "sunscreen",
    categoryLabel: "Sunscreen",
    concern: "darkspot",
    volume: "60ml",
    skinType: "Oily, Combination & Normal",
    regularPrice: 890,
    salePrice: 680,
    stockQty: 28,
    inStock: true,
    image: "product-2.jpg",
    gallery: ["product-2.jpg", "product-2-2.jpg"],
    description: "Broad-spectrum SPF 50+ PA+++ daily sunscreen with zero white cast and oil-free comfort for humid weather.",
    ingredients: ["Broad-Spectrum UV Filters (Zinc Oxide & Titanium Dioxide)", "Centella Asiatica Extract", "Panthenol (Pro-Vitamin B5)", "Tocopheryl Acetate (Vitamin E)"],
    benefits: ["High broad-spectrum SPF 50+ PA+++ protection", "Zero white cast on South Asian skin tones", "Sweat-resistant, non-greasy finish for humid weather", "Helps prevent sun tan and UV-induced pigmentation"],
    howToUse: ["Apply two fingers' length evenly across face and neck 15 minutes before sun exposure.", "Reapply every 2–3 hours outdoors."],
    reviews: [{ user: "Tania Rahman (Dhanmondi)", rating: 5, text: "Zero white cast and never feels oily even in Dhaka heat." }]
  },
  {
    id: 3,
    isHit: true,
    isNew: false,
    name: "Simple Kind to Skin Refreshing Facial Wash",
    category: "cleanser",
    categoryLabel: "Face Wash & Cleanser",
    concern: "hydration",
    volume: "150ml",
    skinType: "Sensitive & All Skin Types",
    regularPrice: 690,
    salePrice: 540,
    stockQty: 40,
    inStock: true,
    image: "product-3.jpg",
    gallery: ["product-3.jpg", "product-3-2.jpg"],
    description: "100% soap-free, fragrance-free gentle daily gel face wash enriched with Pro-Vitamin B5 and Vitamin E.",
    ingredients: ["Panthenol (Pro-Vitamin B5)", "Tocopheryl Acetate (Vitamin E)", "Triple Purified Water", "Cocamidopropyl Betaine"],
    benefits: ["Gently removes dirt and oil without stripping moisture", "100% soap-free, alcohol-free, and fragrance-free", "Maintains natural skin barrier balance"],
    howToUse: ["Wet face with lukewarm water, lather a pea-sized amount in palms, massage for 30 seconds, and rinse thoroughly."],
    reviews: [{ user: "Maliha Chowdhury (Mirpur)", rating: 5, text: "Best daily face wash! Leaves skin clean and never feels tight." }]
  },
  {
    id: 4,
    isHit: true,
    isNew: false,
    name: "The Ordinary Niacinamide 10% + Zinc 1% Oil Control Serum",
    category: "serum",
    categoryLabel: "Face Serum",
    concern: "acne",
    volume: "30ml",
    skinType: "Oily, Combination & Acne-Prone",
    regularPrice: 1380,
    salePrice: 1180,
    stockQty: 22,
    inStock: true,
    image: "product-4.jpg",
    gallery: ["product-4.jpg", "product-4-2.jpg"],
    description: "High-strength 10% Niacinamide and 1% Zinc PCA formula to balance excess sebum, minimize pores, and calm blemishes.",
    ingredients: ["Niacinamide (10% Vitamin B3)", "Zinc PCA (1%)", "Tamarindus Indica Seed Gum"],
    benefits: ["Controls excess sebum and midday shine", "Visibly refines enlarged pores", "Calms active blemishes and fades post-acne marks"],
    howToUse: ["Apply 2–3 drops across face morning and evening before heavier creams. Avoid direct layering with pure L-Ascorbic Acid."],
    reviews: [{ user: "Sadia Islam (Banani)", rating: 5, text: "Controlled my excess oil and minimized pores noticeably." }]
  },
  {
    id: 5,
    isHit: true,
    isNew: false,
    name: "CeraVe Hydrating Facial Cleanser with Ceramides & Hyaluronic Acid",
    category: "cleanser",
    categoryLabel: "Face Wash & Cleanser",
    concern: "hydration",
    volume: "150ml",
    skinType: "Normal, Dry & Sensitive",
    regularPrice: 1150,
    salePrice: 960,
    stockQty: 18,
    inStock: true,
    image: "product-5.jpg",
    gallery: ["product-5.jpg", "product-5-2.jpg"],
    description: "Dermatologist-developed creamy non-foaming cleanser with 3 essential Ceramides and Hyaluronic Acid to restore skin moisture.",
    ingredients: ["Ceramides NP, AP & EOP", "Sodium Hyaluronate (Hyaluronic Acid)", "Glycerin"],
    benefits: ["Cleanses without disrupting the protective lipid barrier", "Hydrates dry, flaky skin during washing", "Fragrance-free and non-comedogenic"],
    howToUse: ["Massage onto wet skin in gentle circular motions and rinse clean with lukewarm water."],
    reviews: []
  },
  {
    id: 6,
    isHit: true,
    isNew: false,
    name: "Pixi – Rose Tonic",
    category: "toner",
    categoryLabel: "Toner & Essence",
    concern: "brightening",
    volume: "100ml",
    skinType: "All Skin Types",
    regularPrice: 1990,
    salePrice: 1899,
    stockQty: 15,
    inStock: true,
    image: "product-6.jpg",
    gallery: ["product-6.jpg", "product-6-2.jpg"],
    description: "Gentle, alcohol-free hydrating toner infused with pure Rose Flower Water and botanical extracts to calm redness and balance skin pH.",
    ingredients: ["Rosa Damascena Flower Water", "Niacinamide", "Sodium Hyaluronate & Panthenol"],
    benefits: ["Instantly calms skin redness and post-wash tightness", "Balances skin pH for better serum absorption", "100% alcohol-free and paraben-free"],
    howToUse: ["Sweep across cleansed face and neck with a cotton pad or pat directly with palms morning and night."],
    reviews: []
  },
  {
    id: 7,
    isHit: true,
    isNew: false,
    name: "Bioaqua 24K Gold & Rosewater Barrier Repair Gel Moisturizer",
    category: "moisturizer",
    categoryLabel: "Moisturizer & Night Gel",
    concern: "hydration",
    volume: "100g",
    skinType: "All Skin Types",
    regularPrice: 680,
    salePrice: 520,
    stockQty: 35,
    inStock: true,
    image: "product-7.jpg",
    gallery: ["product-7.jpg", "product-7-2.jpg"],
    description: "Cooling water-gel daily & overnight moisturizer enriched with 24K Gold essence, Rosewater, and Hyaluronic Acid.",
    ingredients: ["24K Colloidal Gold Essence", "Rosa Damascena Flower Water", "Sodium Hyaluronate & Betaine", "Allantoin"],
    benefits: ["Weightless, non-sticky hydration for humid climates", "Repairs overnight skin fatigue", "Doubles as an overnight sleeping gel"],
    howToUse: ["Apply evenly over face and neck after serum morning and evening."],
    reviews: []
  },
  {
    id: 8,
    isHit: true,
    isNew: false,
    name: "MISSHA All Around Safe Block Aqua Sun Gel SPF 50+ PA++++",
    category: "sunscreen",
    categoryLabel: "Sunscreen",
    concern: "acne",
    volume: "50ml",
    skinType: "Oily, Combination & Sensitive",
    regularPrice: 1350,
    salePrice: 1120,
    stockQty: 20,
    inStock: true,
    image: "product-8.jpg",
    gallery: ["product-8.jpg", "product-8-2.jpg"],
    description: "Korean water-light aqua sun gel with cooling hydration, matte finish, and zero white cast for oily and acne-prone skin.",
    ingredients: ["Photostable UV Filters", "Camellia Sinensis (Green Tea) Leaf Extract", "Niacinamide & Madecassoside"],
    benefits: ["High SPF 50+ PA++++ UV defense", "Watery gel absorbs instantly with zero white cast", "Controls excess sebum on oily skin"],
    howToUse: ["Apply generously as the final step of your morning routine 15 minutes before sun exposure."],
    reviews: []
  },
  {
    id: 9,
    isHit: true,
    isNew: false,
    name: "The Ordinary Alpha Arbutin 2% + HA Dark Spot Corrector Serum",
    category: "serum",
    categoryLabel: "Face Serum",
    concern: "darkspot",
    volume: "30ml",
    skinType: "All Skin Types",
    regularPrice: 1580,
    salePrice: 1360,
    stockQty: 19,
    inStock: true,
    image: "product-9.jpg",
    gallery: ["product-9.jpg", "product-9-2.jpg"],
    description: "Concentrated 2% purified Alpha Arbutin supported with Hyaluronic Acid to fade stubborn dark spots, acne marks, and sun tan.",
    ingredients: ["Alpha-Arbutin (2%)", "Hydrolyzed Sodium Hyaluronate", "Lactic Acid"],
    benefits: ["Visibly fades stubborn dark spots and post-acne marks", "Promotes even, clear complexion", "Deeply hydrates with Hyaluronic Acid"],
    howToUse: ["Apply 2–3 drops morning and evening before moisturizer. Always pair with SPF 50+ during the day."],
    reviews: []
  },
  {
    id: 10,
    isHit: true,
    isNew: false,
    name: "COSRX Salicylic Acid Daily Gentle Anti-Acne Cleanser",
    category: "cleanser",
    categoryLabel: "Face Wash & Cleanser",
    concern: "acne",
    volume: "120ml",
    skinType: "Oily, Combination & Acne-Prone",
    regularPrice: 1150,
    salePrice: 950,
    stockQty: 26,
    inStock: true,
    image: "product-10.jpg",
    gallery: ["product-10.jpg", "product-10-2.jpg"],
    description: "BHA-infused foaming cleanser with Salicylic Acid and Tea Tree Oil to unclog pores, clear blackheads, and prevent breakouts.",
    ingredients: ["Salicylic Acid (BHA)", "Melaleuca Alternifolia (Tea Tree) Leaf Oil", "Willow Bark Water & Glycerin"],
    benefits: ["Unclogs congested pores and clears blackheads", "Controls excess sebum without over-drying", "Soothes acne-prone skin with Tea Tree Oil"],
    howToUse: ["Work a small amount into rich foam with water, massage gently onto damp face, and rinse thoroughly."],
    reviews: []
  },
  {
    id: 11,
    isHit: true,
    isNew: false,
    name: "ZELVIQO Complete Day-Glow Duo (Vitamin C Serum + SPF 50+ Sunscreen)",
    category: "combo",
    categoryLabel: "Combo Set",
    concern: "brightening",
    volume: "50ml + 60ml Full Set",
    skinType: "All Skin Types",
    regularPrice: 1680,
    salePrice: 1190,
    stockQty: 16,
    inStock: true,
    image: "product-11.jpg",
    gallery: ["product-11.jpg", "product-1.jpg", "product-2.jpg"],
    description: "Morning glow & sun shield bundle pairing Dr. Rashel Vitamin C Serum with Care & Repair SPF 50+ Sunscreen.",
    ingredients: ["Dr. Rashel Vitamin C Serum (50ml)", "Care & Repair UV Defense Sunscreen SPF 50+ (60ml)"],
    benefits: ["Dual antioxidant + UV shield protection", "Targets dullness and prevents sun tan", "Save ৳490 compared to individual purchase"],
    howToUse: ["Apply Vitamin C Serum on cleansed morning skin, then seal with SPF 50+ Sunscreen 15 minutes before sun exposure."],
    reviews: []
  },
  {
    id: 12,
    isHit: true,
    isNew: false,
    name: "ZELVIQO Glass-Skin 3-Step Morning Routine Kit",
    category: "combo",
    categoryLabel: "Combo Set",
    concern: "brightening",
    volume: "3 Full-Size Products",
    skinType: "All Skin Types",
    regularPrice: 2370,
    salePrice: 1690,
    stockQty: 14,
    inStock: true,
    image: "product-12.jpg",
    gallery: ["product-12.jpg", "product-3.jpg", "product-1.jpg"],
    description: "Complete 3-step daily routine: Simple Refreshing Facial Wash + Dr. Rashel Vitamin C Serum + Care & Repair SPF 50+ Sunscreen.",
    ingredients: ["Simple Refreshing Facial Wash (150ml)", "Dr. Rashel Vitamin C Serum (50ml)", "Care & Repair SPF 50+ Sunscreen (60ml)"],
    benefits: ["Complete Cleanse, Treat & Protect daily regimen", "Gentle enough for sensitive skin", "Save ৳680 on full-size bundle"],
    howToUse: ["1. Cleanse with Simple Facial Wash. 2. Treat with Vitamin C Serum. 3. Protect with SPF 50+ Sunscreen."],
    reviews: []
  },
  {
    id: 13,
    isHit: false,
    isNew: true,
    name: "SKIN1004 Madagascar Centella Toning & Calming Toner",
    category: "toner",
    categoryLabel: "Toner & Essence",
    concern: "acne",
    volume: "120ml",
    skinType: "Sensitive, Oily & Acne-Prone",
    regularPrice: 1490,
    salePrice: 1240,
    stockQty: 21,
    inStock: true,
    image: "product-13.jpg",
    gallery: ["product-13.jpg", "product-13-2.jpg"],
    description: "Soothing Korean Centella Asiatica and PHA daily toner that calms acne redness, gently exfoliates, and repairs sensitive skin.",
    ingredients: ["Madagascar Centella Asiatica Extract (84%)", "Gluconolactone (PHA)", "Niacinamide & Hyaluronic Acid"],
    benefits: ["Calms active acne redness and sensitivity", "Mild PHA gently smooths rough skin texture", "Fragrance-free and alcohol-free"],
    howToUse: ["After cleansing, sweep gently across face with a cotton pad or pat in with fingertips."],
    reviews: []
  },
  {
    id: 14,
    isHit: false,
    isNew: true,
    name: "Neutrogena Hydro Boost Hyaluronic Acid Night Cream",
    category: "moisturizer",
    categoryLabel: "Moisturizer & Night Gel",
    concern: "hydration",
    volume: "50g",
    skinType: "Dry, Dehydrated & Normal",
    regularPrice: 1690,
    salePrice: 1420,
    stockQty: 17,
    inStock: true,
    image: "product-14.jpg",
    gallery: ["product-14.jpg", "product-14-2.jpg"],
    description: "Deep overnight moisture-locking cream with Purified Hyaluronic Acid, Ceramides, and Squalane for supple morning skin.",
    ingredients: ["Purified Hyaluronic Acid", "Ceramide NP & Squalane", "Shea Butter"],
    benefits: ["Replenishes overnight hydration for dry skin", "Strengthens skin moisture barrier", "Non-comedogenic and dermatologist-tested"],
    howToUse: ["Massage evenly over face and neck each evening after serum."],
    reviews: []
  },
  {
    id: 15,
    isHit: false,
    isNew: true,
    name: "COSRX Advanced Snail 96 Mucin Power Repair Essence",
    category: "toner",
    categoryLabel: "Toner & Essence",
    concern: "darkspot",
    volume: "100ml",
    skinType: "All Skin Types",
    regularPrice: 1650,
    salePrice: 1390,
    stockQty: 24,
    inStock: true,
    image: "product-15.jpg",
    gallery: ["product-15.jpg", "product-15-2.jpg"],
    description: "Korean essence formulated with 96.3% Snail Secretion Filtrate to repair damaged skin, fade acne scars, and boost hydration.",
    ingredients: ["Snail Secretion Filtrate (96.3%)", "Sodium Hyaluronate & Betaine", "Panthenol & Allantoin"],
    benefits: ["Accelerates skin barrier repair", "Helps fade post-acne marks and uneven texture", "100% fragrance-free and hypoallergenic"],
    howToUse: ["After cleansing and toning, pat 1–2 pumps gently across face and neck before moisturizer."],
    reviews: []
  },
  {
    id: 16,
    isHit: false,
    isNew: true,
    name: "ZELVIQO Acne & Oil Control 3-Step Clear Skin Kit",
    category: "combo",
    categoryLabel: "Combo Set",
    concern: "acne",
    volume: "3 Full-Size Products",
    skinType: "Oily, Combination & Acne-Prone",
    regularPrice: 3880,
    salePrice: 2950,
    stockQty: 12,
    inStock: true,
    image: "product-16.jpg",
    gallery: ["product-16.jpg", "product-10.jpg", "product-4.jpg"],
    description: "Complete anti-acne & pore-refining kit: COSRX Salicylic Acid Cleanser + The Ordinary Niacinamide 10% Serum + MISSHA Aqua Sun Gel SPF 50+.",
    ingredients: ["COSRX Salicylic Acid Cleanser (120ml)", "The Ordinary Niacinamide 10% + Zinc 1% (30ml)", "MISSHA Aqua Sun Gel SPF 50+ (50ml)"],
    benefits: ["Targeted 3-step regimen for oily & blemish-prone skin", "Clears congested pores and controls midday shine", "Save ৳930 compared to individual items"],
    howToUse: ["1. Wash with COSRX Cleanser. 2. Apply Niacinamide 10% Serum. 3. Finish with MISSHA Aqua Sun Gel SPF 50+ every morning."],
    reviews: []
  }
];

// ============================================================================
// APPLICATION STATE (Backed by Supabase with Graceful Local Fallback)
// ============================================================================
let catalogProducts = [...SEED_PRODUCTS];
let activeCoupons = [
  { code: "GLOW10", discount_percent: 10, min_order: 0, is_active: true },
  { code: "ZELVIQO10", discount_percent: 10, min_order: 0, is_active: true }
];
let currentSessionUser = null;
let currentUserProfile = null;

// Non-sensitive temporary UI/cart state in localStorage
let cart = JSON.parse(localStorage.getItem("zelviqo_cart_v5") || "[]");
let wishlist = JSON.parse(localStorage.getItem("zelviqo_wishlist_v5") || "[]");
let recentlyViewed = JSON.parse(localStorage.getItem("zelviqo_recent_v5") || "[]");
let currentCategory = "all";
let catalogueVisibleLimit = 8;
let cartDeliveryZone = "dhaka";
let appliedCoupon = null;
let selectedPaymentMethod = "COD";
let pdpSelectedQty = 1;

function persistCart() {
  localStorage.setItem("zelviqo_cart_v5", JSON.stringify(cart));
}

// ============================================================================
// SUPABASE DATA LAYER
// ============================================================================
async function syncFromSupabase() {
  if (!supabaseClient) return;

  try {
    const { data: prodRows, error: prodErr } = await supabaseClient
      .from("products")
      .select("*")
      .order("id", { ascending: true });

    if (!prodErr && Array.isArray(prodRows) && prodRows.length > 0) {
      catalogProducts = prodRows.map(mapDbProductToUi);
    }

    const { data: revRows } = await supabaseClient
      .from("reviews")
      .select("*")
      .eq("is_approved", true)
      .order("created_at", { ascending: false });

    if (Array.isArray(revRows)) {
      catalogProducts.forEach((p) => {
        const dbRevs = revRows
          .filter((r) => Number(r.product_id) === Number(p.id))
          .map((r) => ({ user: r.reviewer_name, rating: r.rating || 5, text: r.comment }));
        if (dbRevs.length > 0) {
          p.reviews = [...dbRevs, ...(p.reviews || [])];
        }
      });
    }

    const { data: settingsRow } = await supabaseClient
      .from("store_settings")
      .select("*")
      .eq("id", 1)
      .maybeSingle();

    if (settingsRow) {
      STORE_CONFIG.dhakaDeliveryFee = Number(settingsRow.dhaka_fee) || 70;
      STORE_CONFIG.outsideDeliveryFee = Number(settingsRow.outside_fee) || 130;
      STORE_CONFIG.freeShippingThreshold = Number(settingsRow.free_shipping_threshold) || 2000;
      if (settingsRow.merchant_number) STORE_CONFIG.merchantNumber = settingsRow.merchant_number;
    }

    const { data: couponRows } = await supabaseClient
      .from("coupons")
      .select("*")
      .eq("is_active", true);

    if (Array.isArray(couponRows) && couponRows.length > 0) {
      activeCoupons = couponRows;
    }
  } catch (err) {
    console.warn("Running with local catalog fallback:", err.message);
  }
}

function mapDbProductToUi(row) {
  return {
    id: Number(row.id),
    isHit: row.is_hit !== false,
    isNew: Boolean(row.is_new),
    name: row.name,
    category: row.category,
    categoryLabel: row.category_label || row.category.toUpperCase(),
    concern: row.concern || "brightening",
    volume: row.volume || "50ml",
    skinType: row.skin_type || "All Skin Types",
    regularPrice: Number(row.regular_price),
    salePrice: Number(row.sale_price),
    stockQty: Number(row.stock_qty ?? 20),
    inStock: row.in_stock !== false && Number(row.stock_qty ?? 20) > 0,
    image: row.image_url || `product-${row.id}.jpg`,
    gallery: Array.isArray(row.gallery) && row.gallery.length ? row.gallery : [row.image_url || `product-${row.id}.jpg`],
    description: row.description || "",
    ingredients: Array.isArray(row.ingredients) ? row.ingredients : [],
    benefits: Array.isArray(row.benefits) ? row.benefits : [],
    howToUse: Array.isArray(row.how_to_use) ? row.how_to_use : [],
    reviews: []
  };
}

// ============================================================================
// AUTHENTICATION & ROLE-BASED ACCESS (SUPABASE AUTH)
// ============================================================================
async function initAuthListener() {
  if (!supabaseClient) {
    updateHeaderAuthUI();
    return;
  }

  const { data } = await supabaseClient.auth.getSession();
  await handleAuthStateChange(data?.session || null);

  supabaseClient.auth.onAuthStateChange(async (_event, session) => {
    await handleAuthStateChange(session);
  });
}

async function handleAuthStateChange(session) {
  currentSessionUser = session?.user || null;
  currentUserProfile = null;

  if (currentSessionUser && supabaseClient) {
    const { data: profile } = await supabaseClient
      .from("profiles")
      .select("*")
      .eq("id", currentSessionUser.id)
      .maybeSingle();

    currentUserProfile = profile || {
      id: currentSessionUser.id,
      full_name: currentSessionUser.user_metadata?.full_name || "ZELVIQO Client",
      email: currentSessionUser.email,
      phone: currentSessionUser.user_metadata?.phone || "",
      district: "Dhaka",
      address: "",
      role: "customer",
      loyalty_points: 0
    };
  }

  updateHeaderAuthUI();
  if (document.getElementById("page-profile").classList.contains("active")) {
    renderProfilePage();
  }
  if (document.getElementById("page-admin").classList.contains("active")) {
    renderAdminDashboard();
  }
}

function updateHeaderAuthUI() {
  const nameEl = document.getElementById("headerUserName");
  const avatarEl = document.getElementById("headerUserAvatar");
  if (currentSessionUser && currentUserProfile) {
    const first = (currentUserProfile.full_name || "Member").split(" ")[0];
    nameEl.textContent = first;
    avatarEl.textContent = first.charAt(0).toUpperCase();
  } else {
    nameEl.textContent = "Account";
    avatarEl.innerHTML = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`;
  }
}

// ============================================================================
// LANGUAGE & NAVIGATION ROUTER
// ============================================================================
function toggleLanguage() {
  currentLang = currentLang === "en" ? "bn" : "en";
  const dict = translations[currentLang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.innerHTML = dict[key];
  });
}

function navigateTo(pageName, param = null, pushState = true) {
  closeMenuDrawer();
  document.querySelectorAll(".page-view").forEach((v) => v.classList.remove("active"));
  const target = document.getElementById(`page-${pageName}`);
  if (target) target.classList.add("active");

  document.querySelectorAll(".drawer-link, .d-nav-link").forEach((btn) => {
    const navKey = btn.dataset.nav;
    const isMatch =
      (pageName === "home" && navKey === "home") ||
      (pageName === "category" && param === "all" && navKey === "all-products") ||
      (pageName === "category" && navKey === param) ||
      navKey === pageName;
    btn.classList.toggle("active", isMatch);
  });

  document.querySelectorAll(".b-nav-item").forEach((btn) => {
    const bKey = btn.dataset.bnav;
    const isMatch =
      (pageName === "home" && bKey === "home") ||
      (pageName === "category" && bKey === "shop") ||
      (pageName === "profile" && bKey === "profile");
    btn.classList.toggle("active", isMatch);
  });

  if (pageName === "home") {
    renderHomeSections();
  } else if (pageName === "category") {
    currentCategory = param || "all";
    resetCataloguePagination();
    const meta = categoryMeta[currentCategory] || categoryMeta.all;
    document.getElementById("catBreadcrumbName").textContent = meta.title;
    document.getElementById("catPageTitle").textContent = meta.title;
    document.getElementById("catPageDesc").textContent = meta.desc;
    document.querySelectorAll(".c-tab").forEach((t) => t.classList.toggle("active", t.dataset.cat === currentCategory));
    renderCategoryPageProducts();
  } else if (pageName === "product") {
    pdpSelectedQty = 1;
    renderFullProductPage(Number(param) || 1);
  } else if (pageName === "builder") {
    initCustomComboBuilder();
  } else if (pageName === "profile") {
    renderProfilePage();
  } else if (pageName === "admin") {
    renderAdminDashboard();
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
  if (pushState) {
    history.pushState({ pageName, param }, "", param ? `#${pageName}/${param}` : `#${pageName}`);
  }
}

window.addEventListener("popstate", (e) => {
  if (e.state && e.state.pageName) navigateTo(e.state.pageName, e.state.param, false);
  else navigateTo("home", null, false);
});

const navDrawer = document.getElementById("navDrawer");
const menuBackdrop = document.getElementById("menuBackdrop");

function openMenuDrawer() {
  navDrawer.classList.add("open");
  menuBackdrop.classList.add("open");
  document.getElementById("openMenuBtn").setAttribute("aria-expanded", "true");
}

function closeMenuDrawer() {
  navDrawer.classList.remove("open");
  menuBackdrop.classList.remove("open");
  document.getElementById("openMenuBtn").setAttribute("aria-expanded", "false");
}

document.getElementById("openMenuBtn").addEventListener("click", openMenuDrawer);
document.getElementById("closeMenuBtn").addEventListener("click", closeMenuDrawer);
menuBackdrop.addEventListener("click", closeMenuDrawer);

// ============================================================================
// HOMEPAGE & CATALOGUE RENDERING (XSS-Safe)
// ============================================================================
function renderHomeSections() {
  const hits = catalogProducts.filter((p) => p.isHit).slice(0, 8);
  renderProductCards("homeProductGrid", hits);

  const newArrivals = catalogProducts.filter((p) => p.isNew).slice(0, 4);
  renderProductCards("newArrivalsGrid", newArrivals.length ? newArrivals : catalogProducts.slice(-4));

  renderRecentlyViewed();
  renderHomeGenuineReviews();
}

function filterHomeByConcern(concern, btnEl) {
  document.querySelectorAll(".cf-pill").forEach((b) => b.classList.remove("active"));
  btnEl.classList.add("active");
  const hits = catalogProducts.filter((p) => p.isHit);
  const filtered = concern === "all" ? hits.slice(0, 8) : hits.filter((p) => p.concern === concern);
  renderProductCards("homeProductGrid", filtered);
}

function renderHomeGenuineReviews() {
  const container = document.getElementById("homeTestimonialsGrid");
  if (!container) return;

  const genuineReviews = [];
  catalogProducts.forEach((p) => {
    (p.reviews || []).forEach((r) => {
      genuineReviews.push({
        user: r.user,
        rating: r.rating || 5,
        text: r.text,
        productName: p.name
      });
    });
  });

  if (genuineReviews.length === 0) {
    container.innerHTML = `<p style="font-size:13.5px; color:var(--text-muted);">Verified client reviews appear here once submitted on product pages.</p>`;
    return;
  }

  container.innerHTML = genuineReviews
    .slice(0, 3)
    .map(
      (r) => `
      <article class="testimonial-card">
        <div class="t-stars" aria-label="${r.rating} out of 5 stars">${"&#9733;".repeat(r.rating)}</div>
        <p>&ldquo;${escapeHTML(r.text)}&rdquo;</p>
        <strong>${escapeHTML(r.user)}</strong>
        <small>Verified Purchase: ${escapeHTML(r.productName)}</small>
      </article>
    `
    )
    .join("");
}

function renderProductCards(containerId, list) {
  const container = document.getElementById(containerId);
  if (!container) return;

  if (!list || list.length === 0) {
    container.innerHTML = `<p style="grid-column:1/-1; text-align:center; padding:24px; color:var(--text-muted);">No products matched this selection.</p>`;
    return;
  }

  container.innerHTML = list
    .map((product) => {
      const discount = Math.round(((product.regularPrice - product.salePrice) / product.regularPrice) * 100);
      const isWished = wishlist.includes(product.id);
      const revCount = (product.reviews || []).length;
      const inStock = product.inStock && product.stockQty > 0;
      const fallbackSrc = generatePlaceholderSVG(product.name, product.categoryLabel);

      return `
        <article class="product-card">
          <div class="card-media">
            ${!inStock ? `<span class="stock-tag">OUT OF STOCK</span>` : discount > 0 ? `<span class="discount-tag">${discount}% OFF</span>` : ""}
            <button type="button" class="wish-heart-btn ${isWished ? "active" : ""}" onclick="toggleWishlist(${product.id})" aria-label="Save to Wishlist">
              <svg viewBox="0 0 24 24" width="15" height="15" fill="${isWished ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
            </button>
            <button type="button" class="quick-eye-btn" onclick="openQuickView(${product.id})">Quick View</button>
            <img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}" loading="lazy" onclick="navigateTo('product', ${product.id})" onerror="this.onerror=null; this.src='${fallbackSrc}';" />
          </div>
          <div class="card-body">
            <span class="card-cat">${escapeHTML(product.categoryLabel)}</span>
            <h3 class="card-title" onclick="navigateTo('product', ${product.id})">${escapeHTML(product.name)}</h3>
            <div class="card-meta-line">
              <span>Vol: ${escapeHTML(product.volume)}</span>
              ${revCount > 0 ? `<span class="card-rating-badge">&#9733; 5.0 (${revCount})</span>` : `<span>${inStock ? "In Stock" : "Restocking"}</span>`}
            </div>
            <div class="price-row">
              <span class="price-now">৳${product.salePrice}</span>
              ${product.regularPrice > product.salePrice ? `<span class="price-old">৳${product.regularPrice}</span>` : ""}
            </div>
            <div class="card-btn-pair">
              <button type="button" class="btn-card-cart" ${!inStock ? "disabled" : ""} onclick="addToCart(${product.id}, 1, false)">Add to Bag</button>
              <button type="button" class="btn-card-order" ${!inStock ? "disabled" : ""} onclick="addToCart(${product.id}, 1, true)">Buy Now</button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function resetCataloguePagination() {
  catalogueVisibleLimit = 8;
}

function loadMoreCatalogueProducts() {
  catalogueVisibleLimit += 8;
  renderCategoryPageProducts();
}

function renderCategoryPageProducts() {
  let list = currentCategory === "all" ? [...catalogProducts] : catalogProducts.filter((p) => p.category === currentCategory);
  const skinVal = document.getElementById("catSkinFilter").value;
  if (skinVal !== "all") {
    list = list.filter((p) => (p.skinType || "").toLowerCase().includes(skinVal.toLowerCase()) || (p.skinType || "").includes("All"));
  }
  const sortVal = document.getElementById("catSortSelect").value;
  if (sortVal === "low-high") list.sort((a, b) => a.salePrice - b.salePrice);
  if (sortVal === "high-low") list.sort((a, b) => b.salePrice - a.salePrice);

  const visibleSlice = list.slice(0, catalogueVisibleLimit);
  document.getElementById("catalogueCountLabel").textContent = `Showing ${visibleSlice.length} of ${list.length} authentic formulations`;
  renderProductCards("categoryProductGrid", visibleSlice);

  const loadMoreWrap = document.getElementById("catalogueLoadMoreWrap");
  loadMoreWrap.style.display = list.length > catalogueVisibleLimit ? "block" : "none";
}

// ============================================================================
// QUICK VIEW & PRODUCT DETAILS PAGE
// ============================================================================
function openQuickView(productId) {
  const product = catalogProducts.find((p) => p.id === productId);
  if (!product) return;
  const fallbackSrc = generatePlaceholderSVG(product.name, product.categoryLabel);
  const inStock = product.inStock && product.stockQty > 0;

  document.getElementById("quickViewBody").innerHTML = `
    <div style="display:grid; grid-template-columns:1fr 1.2fr; gap:18px; align-items:center;">
      <img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}" style="width:100%; border-radius:8px; border:1px solid var(--border-color);" onerror="this.onerror=null; this.src='${fallbackSrc}';" />
      <div>
        <span class="card-cat">${escapeHTML(product.categoryLabel)}</span>
        <h3 style="font-family:'Cormorant Garamond', serif; font-size:24px; color:var(--emerald-dark); margin:4px 0;">${escapeHTML(product.name)}</h3>
        <p style="font-size:12.5px; color:var(--text-muted); margin-bottom:8px;">${escapeHTML(product.description)}</p>
        <div style="font-size:12px; margin-bottom:10px;">
          <strong>Skin Type:</strong> ${escapeHTML(product.skinType)} &bull; <strong>Vol:</strong> ${escapeHTML(product.volume)}
        </div>
        <div class="price-row">
          <span class="price-now">৳${product.salePrice}</span>
          ${product.regularPrice > product.salePrice ? `<span class="price-old">৳${product.regularPrice}</span>` : ""}
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:10px;">
          <button type="button" class="btn-add" ${!inStock ? "disabled" : ""} onclick="addToCart(${product.id}, 1, false); document.getElementById('quickViewModal').classList.remove('open');">Add to Bag</button>
          <button type="button" class="btn-primary" ${!inStock ? "disabled" : ""} onclick="addToCart(${product.id}, 1, true); document.getElementById('quickViewModal').classList.remove('open');">Buy Now</button>
        </div>
        <button type="button" class="text-link-btn" onclick="document.getElementById('quickViewModal').classList.remove('open'); navigateTo('product', ${product.id});">View Full Details &amp; Ingredients &rarr;</button>
      </div>
    </div>
  `;
  document.getElementById("quickViewModal").classList.add("open");
}

function adjustPdpQty(delta) {
  pdpSelectedQty = Math.max(1, Math.min(10, pdpSelectedQty + delta));
  const el = document.getElementById("pdpQtyDisplay");
  if (el) el.textContent = pdpSelectedQty;
}

function renderFullProductPage(productId) {
  const product = catalogProducts.find((p) => p.id === productId) || catalogProducts[0];
  if (!product) return;

  recordRecentlyViewed(product.id);
  const discount = Math.round(((product.regularPrice - product.salePrice) / product.regularPrice) * 100);
  const inStock = product.inStock && product.stockQty > 0;
  const fallbackSrc = generatePlaceholderSVG(product.name, product.categoryLabel);

  document.getElementById("prodBreadcrumbCat").textContent = product.categoryLabel;
  document.getElementById("prodBreadcrumbCat").onclick = () => navigateTo("category", product.category);
  document.getElementById("prodBreadcrumbTitle").textContent = product.name;

  const gallery = product.gallery && product.gallery.length ? product.gallery : [product.image];
  const allReviews = product.reviews || [];
  const relatedProducts = catalogProducts.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 4);

  document.getElementById("fullProductDetailContainer").innerHTML = `
    <div class="full-product-card">
      <div class="full-product-grid">
        <div>
          <div class="zoom-gallery-wrap">
            <img id="mainZoomProductImg" src="${escapeHTML(gallery[0])}" alt="${escapeHTML(product.name)}" onerror="this.onerror=null; this.src='${fallbackSrc}';" />
          </div>
          <div class="thumb-strip">
            ${gallery
              .map(
                (src) =>
                  `<img src="${escapeHTML(src)}" alt="Gallery view" onclick="document.getElementById('mainZoomProductImg').src=this.src" onerror="this.onerror=null; this.src='${fallbackSrc}';" />`
              )
              .join("")}
          </div>
        </div>

        <div class="full-prod-info">
          <span class="card-cat">${escapeHTML(product.categoryLabel)}</span>
          <h1>${escapeHTML(product.name)}</h1>

          <div class="detail-meta">
            <span>Volume: <strong>${escapeHTML(product.volume)}</strong></span>
            <span>Suitable Skin: <strong>${escapeHTML(product.skinType)}</strong></span>
            <span>Availability: <strong style="color:${inStock ? "#157347" : "#b93829"};">${inStock ? `In Stock (${product.stockQty} units)` : "Out of Stock"}</strong></span>
          </div>

          <div class="detail-price-box">
            <span class="detail-price-now">৳${product.salePrice}</span>
            ${product.regularPrice > product.salePrice ? `<span class="price-old">৳${product.regularPrice}</span>` : ""}
            ${discount > 0 ? `<span style="background:#b93829; color:#fff; font-size:11px; padding:3px 8px; border-radius:4px; font-weight:700;">SAVE ${discount}%</span>` : ""}
          </div>

          <p style="font-size:14px; color:var(--text-muted); margin-bottom:16px;">${escapeHTML(product.description)}</p>

          <div class="pdp-qty-row">
            <span style="font-size:13px; font-weight:600;">Quantity:</span>
            <div class="pdp-qty-box">
              <button type="button" onclick="adjustPdpQty(-1)" aria-label="Decrease Quantity">-</button>
              <span id="pdpQtyDisplay">${pdpSelectedQty}</span>
              <button type="button" onclick="adjustPdpQty(1)" aria-label="Increase Quantity">+</button>
            </div>
          </div>

          <div style="display:flex; gap:12px; flex-wrap:wrap;">
            <button type="button" class="btn-add" style="padding:12px 22px;" ${!inStock ? "disabled" : ""} onclick="addToCart(${product.id}, pdpSelectedQty, false)">Add to Shopping Bag</button>
            <button type="button" class="btn-primary" style="padding:12px 26px;" ${!inStock ? "disabled" : ""} onclick="addToCart(${product.id}, pdpSelectedQty, true)">Buy Now</button>
          </div>
        </div>
      </div>

      <div class="unified-product-details">
        <h3>Key Benefits</h3>
        <ul>
          ${(product.benefits || []).map((b) => `<li>${escapeHTML(b)}</li>`).join("")}
        </ul>

        <h3>Key Active Ingredients</h3>
        <ul>
          ${(product.ingredients || []).map((ing) => `<li>${escapeHTML(ing)}</li>`).join("")}
        </ul>

        <h3>How to Use</h3>
        <ol>
          ${(product.howToUse || []).map((step) => `<li>${escapeHTML(step)}</li>`).join("")}
        </ol>

        <div class="unified-note-box">
          <strong>Suitable Skin Types:</strong> ${escapeHTML(product.skinType)}<br>
          <strong>Usage Safety:</strong> Perform a patch test on the inner forearm 24 hours before first use. Avoid direct eye contact. For external use only.
        </div>
      </div>

      <div class="reviews-box">
        <h3 style="color:var(--emerald-dark); margin-bottom:12px;">Client Reviews (${allReviews.length})</h3>
        <div>
          ${
            allReviews.length === 0
              ? `<p style="font-size:13px; color:var(--text-muted); margin-bottom:12px;">No reviews yet for this formulation. Share your experience below.</p>`
              : allReviews
                  .map(
                    (r) =>
                      `<div class="review-item"><strong>${escapeHTML(r.user)}</strong> <span style="color:var(--gold-accent);">${"&#9733;".repeat(r.rating || 5)}</span><p style="margin-top:4px; color:var(--text-muted);">${escapeHTML(r.text)}</p></div>`
                  )
                  .join("")
          }
        </div>
        <form onsubmit="submitProductReview(event, ${product.id})" style="margin-top:14px; display:flex; gap:8px; flex-wrap:wrap;">
          <input type="text" id="revReviewerName" required maxlength="60" placeholder="Your Name & Area (e.g. Ayesha, Uttara)" style="padding:9px; border:1px solid var(--border-color); border-radius:6px; flex:1;" />
          <input type="text" id="revReviewerText" required maxlength="400" placeholder="Write your authentic product feedback..." style="padding:9px; border:1px solid var(--border-color); border-radius:6px; flex:2;" />
          <button type="submit" class="btn-primary">Submit Review</button>
        </form>
      </div>
    </div>

    ${
      relatedProducts.length > 0
        ? `<div style="margin-top:34px;">
            <h2 class="serif-page-title" style="margin-bottom:16px;">Related Formulations</h2>
            <div class="product-grid" id="pdpRelatedGrid"></div>
          </div>`
        : ""
    }
  `;

  if (relatedProducts.length > 0) {
    renderProductCards("pdpRelatedGrid", relatedProducts);
  }
}

async function submitProductReview(e, productId) {
  e.preventDefault();
  const user = document.getElementById("revReviewerName").value.trim();
  const text = document.getElementById("revReviewerText").value.trim();
  if (!user || !text) return;

  if (supabaseClient) {
    const { error } = await supabaseClient.from("reviews").insert({
      product_id: productId,
      user_id: currentSessionUser?.id || null,
      reviewer_name: user,
      rating: 5,
      comment: text,
      is_approved: false
    });
    if (!error) {
      alert("Thank you! Your review has been submitted for moderation and will appear once approved.");
      e.target.reset();
      return;
    }
  }

  const product = catalogProducts.find((p) => p.id === productId);
  if (product) {
    product.reviews = product.reviews || [];
    product.reviews.unshift({ user, rating: 5, text });
    renderFullProductPage(productId);
  }
}

// ============================================================================
// WISHLIST & RECENTLY VIEWED
// ============================================================================
function toggleWishlist(productId) {
  const idx = wishlist.indexOf(productId);
  if (idx === -1) wishlist.push(productId);
  else wishlist.splice(idx, 1);
  localStorage.setItem("zelviqo_wishlist_v5", JSON.stringify(wishlist));
  updateWishlistUI();
  renderHomeSections();
  renderCategoryPageProducts();
}

function updateWishlistUI() {
  document.getElementById("wishlistCount").textContent = wishlist.length;
  const container = document.getElementById("wishlistItemsContainer");
  const saved = catalogProducts.filter((p) => wishlist.includes(p.id));
  container.innerHTML =
    saved.length === 0
      ? `<p style="font-size:13.5px; color:var(--text-muted); text-align:center; padding:24px 0;">Your wishlist is empty. Tap the heart icon on any product to save it.</p>`
      : saved
          .map((p) => {
            const fallbackSrc = generatePlaceholderSVG(p.name, p.categoryLabel);
            return `
              <div class="cart-item">
                <img src="${escapeHTML(p.image)}" alt="${escapeHTML(p.name)}" onerror="this.onerror=null; this.src='${fallbackSrc}';" />
                <div style="flex:1;">
                  <div style="font-size:13px; font-weight:600;">${escapeHTML(p.name)}</div>
                  <div style="font-size:13px; font-weight:700; color:#0c2b21;">৳${p.salePrice}</div>
                  <div style="margin-top:6px; display:flex; gap:6px;">
                    <button type="button" class="btn-gold-sm" onclick="addToCart(${p.id}, 1, false); closeWishlistDrawer();">Add to Bag</button>
                    <button type="button" class="qty-btn" onclick="toggleWishlist(${p.id})" aria-label="Remove from wishlist">&times;</button>
                  </div>
                </div>
              </div>
            `;
          })
          .join("");
}

function openWishlistDrawer() {
  updateWishlistUI();
  document.getElementById("wishlistDrawer").classList.add("open");
  document.getElementById("wishBackdrop").classList.add("open");
}

function closeWishlistDrawer() {
  document.getElementById("wishlistDrawer").classList.remove("open");
  document.getElementById("wishBackdrop").classList.remove("open");
}
document.getElementById("wishBackdrop").addEventListener("click", closeWishlistDrawer);

function recordRecentlyViewed(productId) {
  recentlyViewed = [productId, ...recentlyViewed.filter((id) => id !== productId)].slice(0, 4);
  localStorage.setItem("zelviqo_recent_v5", JSON.stringify(recentlyViewed));
}

function renderRecentlyViewed() {
  const sec = document.getElementById("recentlyViewedSection");
  if (!sec || recentlyViewed.length === 0) return;
  const list = recentlyViewed.map((id) => catalogProducts.find((p) => p.id === id)).filter(Boolean);
  if (list.length === 0) return;
  sec.style.display = "block";
  renderProductCards("recentlyViewedGrid", list);
}

// ============================================================================
// BUNDLE BUILDER & SKIN CONSULTATION QUIZ
// ============================================================================
function initCustomComboBuilder() {
  document.getElementById("buildStep1").innerHTML = catalogProducts
    .filter((p) => p.category === "cleanser")
    .map((p) => `<option value="${p.id}">${escapeHTML(p.name)} (৳${p.salePrice})</option>`)
    .join("");
  document.getElementById("buildStep2").innerHTML = catalogProducts
    .filter((p) => p.category === "serum")
    .map((p) => `<option value="${p.id}">${escapeHTML(p.name)} (৳${p.salePrice})</option>`)
    .join("");
  document.getElementById("buildStep3").innerHTML = catalogProducts
    .filter((p) => p.category === "sunscreen")
    .map((p) => `<option value="${p.id}">${escapeHTML(p.name)} (৳${p.salePrice})</option>`)
    .join("");
  calculateCustomCombo();
}

function calculateCustomCombo() {
  const p1 = catalogProducts.find((p) => p.id === Number(document.getElementById("buildStep1").value));
  const p2 = catalogProducts.find((p) => p.id === Number(document.getElementById("buildStep2").value));
  const p3 = catalogProducts.find((p) => p.id === Number(document.getElementById("buildStep3").value));
  if (!p1 || !p2 || !p3) return;
  const regSum = p1.salePrice + p2.salePrice + p3.salePrice;
  document.getElementById("comboRegPrice").textContent = `৳${regSum}`;
  document.getElementById("comboOfferPrice").textContent = `৳${Math.round(regSum * 0.85)}`;
}

function addCustomComboToCart() {
  [
    Number(document.getElementById("buildStep1").value),
    Number(document.getElementById("buildStep2").value),
    Number(document.getElementById("buildStep3").value)
  ].forEach((id) => addToCart(id, 1, false));
  appliedCoupon = { code: "BUNDLE15", discount_percent: 15, min_order: 0 };
  openCartDrawer();
}

function generateQuizResult() {
  const concern = document.getElementById("quizConcern").value;
  const matched = catalogProducts.filter((p) => p.concern === concern || p.category === "sunscreen").slice(0, 3);
  document.getElementById("quizResultsArea").innerHTML = `
    <h3 style="color:var(--emerald-dark); margin-bottom:12px;">Your Recommended Regimen:</h3>
    <div class="product-grid" id="quizResultGrid" style="grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));"></div>
  `;
  renderProductCards("quizResultGrid", matched);
}

// ============================================================================
// SHOPPING CART & UPSELL
// ============================================================================
function addToCart(productId, qty = 1, openCheckoutImmediately = false) {
  const product = catalogProducts.find((p) => p.id === productId);
  if (!product || !product.inStock || product.stockQty <= 0) return;

  const existing = cart.find((c) => c.id === productId);
  if (existing) {
    existing.qty = Math.min(product.stockQty, existing.qty + qty);
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      salePrice: product.salePrice,
      image: product.image,
      categoryLabel: product.categoryLabel,
      qty: Math.min(product.stockQty, qty)
    });
  }

  persistCart();
  updateCartUI();
  if (openCheckoutImmediately) openCheckoutModal();
  else openCartDrawer();
}

function changeQty(productId, delta) {
  const idx = cart.findIndex((c) => c.id === productId);
  if (idx === -1) return;
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  persistCart();
  updateCartUI();
}

function setCartDeliveryZone(zone) {
  cartDeliveryZone = zone;
  document.getElementById("zoneDhakaBtn").classList.toggle("active", zone === "dhaka");
  document.getElementById("zoneOutsideBtn").classList.toggle("active", zone === "outside");
  updateCartUI();
}

function getSubtotal() {
  return cart.reduce((sum, item) => sum + item.salePrice * item.qty, 0);
}

function getShippingCharge(subtotalAfterDiscount) {
  if (subtotalAfterDiscount <= 0) return 0;
  if (subtotalAfterDiscount >= STORE_CONFIG.freeShippingThreshold) return 0;
  return cartDeliveryZone === "dhaka" ? STORE_CONFIG.dhakaDeliveryFee : STORE_CONFIG.outsideDeliveryFee;
}

function updateCartUI() {
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = getSubtotal();
  const actualDelivery = getShippingCharge(subtotal);
  const grandTotal = subtotal + actualDelivery;

  document.getElementById("cartCount").textContent = totalItems;
  document.getElementById("bottomCartCount").textContent = totalItems;
  document.getElementById("headerBagTotal").textContent = `৳${grandTotal}`;
  document.getElementById("cartSubtotal").textContent = `৳${subtotal}`;
  document.getElementById("cartDeliveryFee").textContent =
    subtotal >= STORE_CONFIG.freeShippingThreshold && subtotal > 0 ? "FREE (৳0)" : `৳${actualDelivery}`;
  document.getElementById("cartGrandTotal").textContent = `৳${grandTotal}`;

  document.getElementById("zoneDhakaBtn").textContent = `Inside Dhaka (৳${STORE_CONFIG.dhakaDeliveryFee})`;
  document.getElementById("zoneOutsideBtn").textContent = `Outside Dhaka (৳${STORE_CONFIG.outsideDeliveryFee})`;

  const target = STORE_CONFIG.freeShippingThreshold;
  document.getElementById("freeShipProgress").style.width = `${Math.min(100, Math.round((subtotal / target) * 100))}%`;
  document.getElementById("freeShipText").innerHTML =
    subtotal >= target
      ? `You unlocked <strong>Complimentary Free Delivery</strong>!`
      : `Add <strong>৳${target - subtotal}</strong> more for <strong>FREE Delivery</strong>`;

  const container = document.getElementById("cartItemsContainer");
  const upsellBox = document.getElementById("cartUpsellBox");

  if (cart.length === 0) {
    container.innerHTML = `<p style="font-size:13.5px; color:var(--text-muted); text-align:center; padding:24px 0;">Your shopping bag is currently empty.</p>`;
    upsellBox.style.display = "none";
    return;
  }

  container.innerHTML = cart
    .map((item) => {
      const fallbackSrc = generatePlaceholderSVG(item.name, item.categoryLabel);
      return `
        <div class="cart-item">
          <img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.name)}" onerror="this.onerror=null; this.src='${fallbackSrc}';" />
          <div style="flex:1;">
            <div style="font-size:13px; font-weight:600;">${escapeHTML(item.name)}</div>
            <div style="font-size:13px; font-weight:700; color:#0c2b21;">৳${item.salePrice} &times; ${item.qty}</div>
            <div class="qty-controls">
              <button type="button" class="qty-btn" onclick="changeQty(${item.id}, -1)" aria-label="Decrease quantity">-</button>
              <span>${item.qty}</span>
              <button type="button" class="qty-btn" onclick="changeQty(${item.id}, 1)" aria-label="Increase quantity">+</button>
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  const upsellItem = catalogProducts.find((p) => p.inStock && p.stockQty > 0 && !cart.some((c) => c.id === p.id));
  if (upsellItem) {
    const fallbackSrc = generatePlaceholderSVG(upsellItem.name, upsellItem.categoryLabel);
    upsellBox.style.display = "block";
    upsellBox.innerHTML = `
      <div style="font-size:10.5px; font-weight:800; letter-spacing:0.6px; color:var(--emerald-dark); margin-bottom:6px;">COMPLETE YOUR ROUTINE</div>
      <div style="display:flex; align-items:center; gap:8px;">
        <img src="${escapeHTML(upsellItem.image)}" alt="${escapeHTML(upsellItem.name)}" style="width:42px; height:42px; border-radius:6px; object-fit:cover;" onerror="this.onerror=null; this.src='${fallbackSrc}';" />
        <div style="flex:1; font-size:12px;">
          <strong>${escapeHTML(upsellItem.name.split(" ").slice(0, 4).join(" "))}</strong>
          <div>৳${upsellItem.salePrice}</div>
        </div>
        <button type="button" class="btn-gold-sm" onclick="addToCart(${upsellItem.id}, 1, false)">+ Add</button>
      </div>
    `;
  } else {
    upsellBox.style.display = "none";
  }
}

const cartDrawer = document.getElementById("cartDrawer");
const drawerBackdrop = document.getElementById("drawerBackdrop");

function openCartDrawer() {
  cartDrawer.classList.add("open");
  drawerBackdrop.classList.add("open");
}

function closeCartDrawer() {
  cartDrawer.classList.remove("open");
  drawerBackdrop.classList.remove("open");
}

document.getElementById("openCartBtn").addEventListener("click", openCartDrawer);
document.getElementById("closeCartBtn").addEventListener("click", closeCartDrawer);
drawerBackdrop.addEventListener("click", closeCartDrawer);

// ============================================================================
// CHECKOUT, BANGLADESH DISTRICTS, COUPONS & SERVER-SIDE ORDER CREATION
// ============================================================================
function populateDistrictSelects() {
  const optionsHtml = BD_DISTRICTS.map((d) => `<option value="${escapeHTML(d)}">${escapeHTML(d)}</option>`).join("");
  ["custDistrict", "regDistrict", "profileEditDistrict"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = optionsHtml;
  });
}

function onCheckoutDistrictChange() {
  const district = document.getElementById("custDistrict").value;
  const dhakaMetro = ["Dhaka", "Gazipur", "Narayanganj", "Savar", "Keraniganj"];
  setCartDeliveryZone(dhakaMetro.includes(district) ? "dhaka" : "outside");
  updateModalTotals();
}

function selectPaymentMethod(method, btnEl) {
  selectedPaymentMethod = method;
  document.querySelectorAll(".pay-tab").forEach((b) => b.classList.remove("active"));
  btnEl.classList.add("active");
  const mobileBox = document.getElementById("mobilePayBox");
  const trxInput = document.getElementById("paymentTrxId");
  document.getElementById("checkoutMerchantDisplay").textContent = STORE_CONFIG.merchantNumber;

  if (method === "COD") {
    mobileBox.style.display = "none";
    trxInput.required = false;
  } else {
    mobileBox.style.display = "block";
    trxInput.required = true;
  }
}

function copyMerchantNumber() {
  const num = STORE_CONFIG.merchantNumber.replace(/[^0-9]/g, "");
  navigator.clipboard.writeText(num);
  alert(`Number ${STORE_CONFIG.merchantNumber} copied to clipboard.`);
}

function openCheckoutModal() {
  if (cart.length === 0) {
    alert("Please add at least one product to your shopping bag first.");
    return;
  }
  closeCartDrawer();

  if (currentUserProfile) {
    document.getElementById("custName").value = currentUserProfile.full_name || "";
    document.getElementById("custPhone").value = currentUserProfile.phone || "";
    if (currentUserProfile.district) {
      document.getElementById("custDistrict").value = currentUserProfile.district;
    }
    document.getElementById("custAddress").value = currentUserProfile.address || "";
  }

  onCheckoutDistrictChange();
  updateModalTotals();
  document.getElementById("checkoutModal").classList.add("open");
}

function applyCoupon() {
  const code = document.getElementById("couponInput").value.trim().toUpperCase();
  const msgEl = document.getElementById("couponStatusMsg");
  const subtotal = getSubtotal();

  const found = activeCoupons.find((c) => c.code.toUpperCase() === code && c.is_active);
  if (!found) {
    appliedCoupon = null;
    msgEl.textContent = "Invalid or expired promo code.";
    msgEl.style.color = "#b93829";
  } else if (subtotal < Number(found.min_order || 0)) {
    appliedCoupon = null;
    msgEl.textContent = `Minimum order of ৳${found.min_order} required for ${found.code}.`;
    msgEl.style.color = "#b93829";
  } else {
    appliedCoupon = found;
    msgEl.textContent = `${found.discount_percent}% Privilege Discount (${found.code}) Applied`;
    msgEl.style.color = "#157347";
  }
  updateModalTotals();
}

function updateModalTotals() {
  const subtotal = getSubtotal();
  const discountPercent = appliedCoupon ? Number(appliedCoupon.discount_percent) : 0;
  const discountAmount = Math.round((subtotal * discountPercent) / 100);
  const afterDiscount = subtotal - discountAmount;
  const shipping = getShippingCharge(afterDiscount);

  document.getElementById("modalSubtotal").textContent = `৳${subtotal}`;
  const discountRow = document.getElementById("discountSummaryRow");
  if (discountAmount > 0) {
    discountRow.style.display = "flex";
    document.getElementById("modalDiscount").textContent = `-৳${discountAmount}`;
  } else {
    discountRow.style.display = "none";
  }
  document.getElementById("modalShipping").textContent = shipping === 0 ? "FREE (৳0)" : `৳${shipping}`;
  document.getElementById("modalGrandTotal").textContent = `৳${afterDiscount + shipping}`;
}

document.getElementById("proceedCheckoutBtn").addEventListener("click", openCheckoutModal);
document.getElementById("closeModalBtn").addEventListener("click", () => document.getElementById("checkoutModal").classList.remove("open"));

document.getElementById("codOrderForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const submitBtn = document.getElementById("placeOrderSubmitBtn");
  const name = document.getElementById("custName").value.trim();
  const phone = document.getElementById("custPhone").value.trim();
  const district = document.getElementById("custDistrict").value;
  const address = document.getElementById("custAddress").value.trim();
  const trxId = document.getElementById("paymentTrxId").value.trim();

  if (!isValidBDPhone(phone)) {
    alert("Please enter a valid 11-digit Bangladesh mobile number (e.g., 01860821074).");
    return;
  }

  if (selectedPaymentMethod !== "COD" && trxId.length < 5) {
    alert(`Please enter a valid ${selectedPaymentMethod} Transaction ID (TrxID).`);
    return;
  }

  const subtotal = getSubtotal();
  const discountPercent = appliedCoupon ? Number(appliedCoupon.discount_percent) : 0;
  const discountAmount = Math.round((subtotal * discountPercent) / 100);
  const afterDiscount = subtotal - discountAmount;
  const shipping = getShippingCharge(afterDiscount);
  const total = afterDiscount + shipping;

  const orderNumber = `ZLV-${Math.floor(100000 + Math.random() * 900000)}`;
  const itemsPayload = cart.map((i) => ({
    product_id: i.id,
    name: i.name,
    qty: i.qty,
    unit_price: i.salePrice
  }));
  const itemsSummary = cart.map((i) => `${i.name} (x${i.qty})`).join(", ");
  const paymentNote =
    selectedPaymentMethod === "COD"
      ? "Cash on Delivery"
      : `${selectedPaymentMethod} (Pending TrxID Verification: ${trxId})`;

  submitBtn.disabled = true;
  submitBtn.textContent = "Submitting Order...";

  try {
    if (!supabaseClient) {
      throw new Error(
        "Supabase backend is not yet configured in script.js. Please add your Supabase URL and Anon Key."
      );
    }

    const { error } = await supabaseClient.from("orders").insert({
      order_number: orderNumber,
      user_id: currentSessionUser?.id || null,
      customer_name: name,
      customer_phone: phone,
      district,
      delivery_address: address,
      items: itemsPayload,
      subtotal,
      discount_amount: discountAmount,
      coupon_code: appliedCoupon?.code || null,
      delivery_charge: shipping,
      total_amount: total,
      payment_method: selectedPaymentMethod,
      payment_trx_id: selectedPaymentMethod === "COD" ? null : trxId,
      payment_status: selectedPaymentMethod === "COD" ? "cod_pending" : "verification_pending",
      order_status: "Confirmed & Processing"
    });

    if (error) throw error;

    const waMsg = encodeURIComponent(
      `*NEW ORDER - ZELVIQO LUXURY SKIN CARE*\nOrder ID: ${orderNumber}\nName: ${name}\nPhone: ${phone}\nDistrict: ${district}\nAddress: ${address}\nPayment: ${paymentNote}\n\n*Items:*\n${itemsSummary}\n\nDelivery: ৳${shipping}\n*Total Payable: ৳${total}*`
    );
    const waLink = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${waMsg}`;

    document.getElementById("invoiceReceiptBody").innerHTML = `
      <div style="border:1px dashed var(--emerald-main); padding:14px; border-radius:8px; background:var(--ivory-bg); margin-bottom:14px;">
        <div style="display:flex; justify-content:space-between; margin-bottom:8px;">
          <strong>Order ${escapeHTML(orderNumber)}</strong>
          <span>${new Date().toLocaleDateString("en-GB")}</span>
        </div>
        <p style="font-size:13px;"><strong>Client:</strong> ${escapeHTML(name)} (${escapeHTML(phone)})</p>
        <p style="font-size:13px;"><strong>Payment:</strong> ${escapeHTML(paymentNote)}</p>
        <p style="font-size:13px; margin-bottom:8px;"><strong>Delivery:</strong> ${escapeHTML(address)}, ${escapeHTML(district)}</p>
        <div style="font-size:12.5px; border-top:1px solid var(--border-color); padding-top:8px;">${escapeHTML(itemsSummary)}</div>
        <div style="font-size:15px; font-weight:700; color:var(--emerald-dark); margin-top:10px; border-top:1px solid var(--border-color); padding-top:8px;">
          Total Payable: ৳${total}
        </div>
      </div>
      <a href="${waLink}" target="_blank" rel="noopener" class="btn-primary full-width" style="background:#1ea952; text-decoration:none; display:block; margin-bottom:8px;">Confirm via WhatsApp</a>
      <button type="button" class="btn-add full-width" onclick="window.print()">Print / Save Receipt</button>
    `;

    cart = [];
    appliedCoupon = null;
    persistCart();
    updateCartUI();
    e.target.reset();
    document.getElementById("checkoutModal").classList.remove("open");
    document.getElementById("invoiceModal").classList.add("open");
  } catch (err) {
    alert(`Order submission failed: ${err.message}`);
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Place Order";
  }
});

// ============================================================================
// ORDER TRACKING (SUPABASE RPC / VALIDATED QUERY)
// ============================================================================
async function handleHomeTrackSubmit() {
  const val = document.getElementById("homeTrackInput").value.trim();
  if (!val) return;
  navigateTo("track");
  if (val.toUpperCase().startsWith("ZLV-")) {
    document.getElementById("trackOrderIdInput").value = val.toUpperCase();
  } else {
    document.getElementById("trackPhoneInput").value = val;
  }
}

async function searchOrderTracking() {
  const orderId = document.getElementById("trackOrderIdInput").value.trim().toUpperCase();
  const phone = document.getElementById("trackPhoneInput").value.trim();
  const box = document.getElementById("trackResultBox");

  if (!orderId || !isValidBDPhone(phone)) {
    box.innerHTML = `<div style="padding:12px; background:#fbeaea; color:#a62c2c; border-radius:8px; font-size:13px;">Please enter both your Order Reference ID (e.g., ZLV-482910) and valid 11-digit mobile number.</div>`;
    return;
  }

  if (!supabaseClient) {
    box.innerHTML = `<div style="padding:12px; background:#fbeaea; color:#a62c2c; border-radius:8px; font-size:13px;">Backend connection pending. Configure Supabase credentials to enable live order tracking.</div>`;
    return;
  }

  box.innerHTML = `<p style="font-size:13px; color:var(--text-muted);">Checking order status...</p>`;

  const { data, error } = await supabaseClient.rpc("track_order_public", {
    p_order_number: orderId,
    p_phone: phone
  });

  if (error || !data || data.length === 0) {
    box.innerHTML = `<div style="padding:14px; background:#fbeaea; color:#a62c2c; border-radius:8px; font-size:13.5px;">No matching order found for ${escapeHTML(orderId)} and ${escapeHTML(phone)}.</div>`;
    return;
  }

  const o = data[0];
  box.innerHTML = `
    <div style="padding:16px; background:var(--emerald-soft); border:1px solid #bfd4cb; border-radius:8px;">
      <div style="display:flex; justify-content:space-between; font-weight:700; color:var(--emerald-dark); margin-bottom:6px;">
        <span>Order ${escapeHTML(o.order_number)}</span>
        <span>৳${o.total_amount}</span>
      </div>
      <div style="font-size:13px; margin-bottom:4px;"><strong>District:</strong> ${escapeHTML(o.district)}</div>
      <div style="font-size:13px; margin-bottom:4px;"><strong>Payment:</strong> ${escapeHTML(o.payment_method)} (${escapeHTML(o.payment_status)})</div>
      <div style="font-size:13px; color:var(--emerald-main); font-weight:700;">Status: ${escapeHTML(o.order_status)}</div>
    </div>
  `;
}

// ============================================================================
// CUSTOMER ACCOUNT & ORDER HISTORY (SUPABASE AUTH)
// ============================================================================
function switchAuthTab(mode) {
  const isLogin = mode === "login";
  document.getElementById("tabLoginBtn").classList.toggle("active", isLogin);
  document.getElementById("tabRegisterBtn").classList.toggle("active", !isLogin);
  document.getElementById("loginForm").style.display = isLogin ? "block" : "none";
  document.getElementById("registerForm").style.display = isLogin ? "none" : "block";
}

document.getElementById("registerForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!supabaseClient) {
    alert("Please configure Supabase credentials in script.js first.");
    return;
  }

  const fullName = document.getElementById("regName").value.trim();
  const email = document.getElementById("regEmail").value.trim();
  const phone = document.getElementById("regPhone").value.trim();
  const district = document.getElementById("regDistrict").value;
  const address = document.getElementById("regAddress").value.trim();
  const password = document.getElementById("regPassword").value;

  if (!isValidBDPhone(phone)) {
    alert("Please enter a valid 11-digit Bangladesh mobile number.");
    return;
  }

  const btn = document.getElementById("registerSubmitBtn");
  btn.disabled = true;
  btn.textContent = "Creating Account...";

  const { data, error } = await supabaseClient.auth.signUp({
    email,
    password,
    options: {
      data: { full_name: fullName, phone, district, address }
    }
  });

  if (error) {
    alert(error.message);
  } else {
    if (data?.user) {
      await supabaseClient.from("profiles").upsert({
        id: data.user.id,
        full_name: fullName,
        email,
        phone,
        district,
        address,
        role: "customer",
        loyalty_points: 50
      });
    }
    alert("Account created! Please check your email if verification is enabled, or sign in.");
    e.target.reset();
  }

  btn.disabled = false;
  btn.textContent = "Create Account";
});

document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!supabaseClient) {
    alert("Please configure Supabase credentials in script.js first.");
    return;
  }

  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value;
  const btn = document.getElementById("loginSubmitBtn");
  btn.disabled = true;
  btn.textContent = "Signing In...";

  const { error } = await supabaseClient.auth.signInWithPassword({ email, password });
  if (error) {
    alert(error.message);
  } else {
    e.target.reset();
  }

  btn.disabled = false;
  btn.textContent = "Sign In Securely";
});

async function renderProfilePage() {
  const authSec = document.getElementById("profileAuthSection");
  const dashSec = document.getElementById("profileDashboardSection");

  if (!currentSessionUser || !currentUserProfile) {
    authSec.style.display = "block";
    dashSec.style.display = "none";
    return;
  }

  authSec.style.display = "none";
  dashSec.style.display = "block";

  document.getElementById("profileDisplayName").textContent = currentUserProfile.full_name || "ZELVIQO Client";
  document.getElementById("profileDisplayEmail").textContent = currentSessionUser.email;
  document.getElementById("profileBigAvatar").textContent = (currentUserProfile.full_name || "Z").charAt(0).toUpperCase();
  document.getElementById("profilePointsVal").textContent = `${currentUserProfile.loyalty_points || 0} pts`;
  document.getElementById("profileRoleBadge").textContent =
    currentUserProfile.role === "admin" ? "ZELVIQO Administrator" : "ZELVIQO Privé Member";
  document.getElementById("profileEditPhone").value = currentUserProfile.phone || "";
  if (currentUserProfile.district) {
    document.getElementById("profileEditDistrict").value = currentUserProfile.district;
  }
  document.getElementById("profileEditAddress").value = currentUserProfile.address || "";

  const historyEl = document.getElementById("userOrderHistoryList");
  if (!supabaseClient) {
    historyEl.innerHTML = `<p style="font-size:13px; color:var(--text-muted);">Connect Supabase to load order history.</p>`;
    return;
  }

  const { data: orders } = await supabaseClient
    .from("orders")
    .select("*")
    .eq("user_id", currentSessionUser.id)
    .order("created_at", { ascending: false });

  historyEl.innerHTML =
    !orders || orders.length === 0
      ? `<p style="font-size:13px; color:var(--text-muted);">No orders placed from this account yet.</p>`
      : orders
          .map((o) => {
            const summary = Array.isArray(o.items) ? o.items.map((i) => `${i.name} (x${i.qty})`).join(", ") : "";
            return `
              <div class="history-item">
                <strong>Order ${escapeHTML(o.order_number)} &mdash; ৳${o.total_amount}</strong>
                <div>${escapeHTML(summary)}</div>
                <small style="color:var(--text-muted);">${new Date(o.created_at).toLocaleDateString("en-GB")} &bull; ${escapeHTML(o.order_status)}</small>
              </div>
            `;
          })
          .join("");
}

async function saveProfileDetails() {
  if (!currentSessionUser || !supabaseClient) return;
  const phone = document.getElementById("profileEditPhone").value.trim();
  const district = document.getElementById("profileEditDistrict").value;
  const address = document.getElementById("profileEditAddress").value.trim();

  if (phone && !isValidBDPhone(phone)) {
    alert("Please enter a valid 11-digit Bangladesh mobile number.");
    return;
  }

  const { error } = await supabaseClient
    .from("profiles")
    .update({ phone, district, address })
    .eq("id", currentSessionUser.id);

  if (error) {
    alert(error.message);
  } else {
    currentUserProfile.phone = phone;
    currentUserProfile.district = district;
    currentUserProfile.address = address;
    alert("Delivery profile saved.");
  }
}

async function logoutUser() {
  if (supabaseClient) {
    await supabaseClient.auth.signOut();
  }
  currentSessionUser = null;
  currentUserProfile = null;
  updateHeaderAuthUI();
  navigateTo("home");
}

// ============================================================================
// CORPORATE ADMIN DASHBOARD (ROLE-VERIFIED VIA SUPABASE RLS)
// ============================================================================
document.getElementById("adminAuthForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!supabaseClient) {
    alert("Supabase backend is required for secure administrator authentication.");
    return;
  }

  const email = document.getElementById("adminEmailInput").value.trim();
  const password = document.getElementById("adminPassInput").value;
  const btn = document.getElementById("adminLoginBtn");
  btn.disabled = true;
  btn.textContent = "Verifying Credentials...";

  const { error } = await supabaseClient.auth.signInWithPassword({ email, password });
  if (error) {
    alert(error.message);
  } else {
    e.target.reset();
  }

  btn.disabled = false;
  btn.textContent = "Authenticate & Open Portal";
});

function switchAdminTab(tabName, btnEl) {
  document.querySelectorAll(".adm-tab").forEach((b) => b.classList.remove("active"));
  btnEl.classList.add("active");
  document.querySelectorAll(".adm-panel").forEach((p) => (p.style.display = "none"));
  const target = document.getElementById(`admTab-${tabName}`);
  if (target) target.style.display = "block";
}

async function renderAdminDashboard() {
  const gate = document.getElementById("adminLoginGate");
  const area = document.getElementById("adminDashboardArea");

  const isAdmin = currentSessionUser && currentUserProfile?.role === "admin";
  if (!isAdmin || !supabaseClient) {
    gate.style.display = "block";
    area.style.display = "none";
    return;
  }

  gate.style.display = "none";
  area.style.display = "block";
  document.getElementById("adminSessionEmail").textContent = `Authenticated as: ${currentSessionUser.email}`;

  const [ordersRes, profilesRes, couponsRes, reviewsRes] = await Promise.all([
    supabaseClient.from("orders").select("*").order("created_at", { ascending: false }),
    supabaseClient.from("profiles").select("*").order("created_at", { ascending: false }),
    supabaseClient.from("coupons").select("*").order("created_at", { ascending: false }),
    supabaseClient.from("reviews").select("*").order("created_at", { ascending: false })
  ]);

  const orders = ordersRes.data || [];
  const customers = profilesRes.data || [];
  const coupons = couponsRes.data || [];
  const reviews = reviewsRes.data || [];

  const totalRevenue = orders
    .filter((o) => o.order_status !== "Cancelled")
    .reduce((sum, o) => sum + Number(o.total_amount || 0), 0);

  document.getElementById("admTotalOrders").textContent = orders.length;
  document.getElementById("admTotalRevenue").textContent = `৳${totalRevenue}`;
  document.getElementById("admTotalCustomers").textContent = customers.length;
  document.getElementById("admTotalProducts").textContent = catalogProducts.length;

  // Render Orders
  document.getElementById("adminOrderList").innerHTML =
    orders.length === 0
      ? `<p style="font-size:13px; color:var(--text-muted);">No orders recorded yet.</p>`
      : orders
          .map(
            (o) => `
          <div class="admin-row">
            <div>
              <strong>${escapeHTML(o.order_number)}</strong> &bull; ${escapeHTML(o.customer_name)} (${escapeHTML(o.customer_phone)}) &bull; ${escapeHTML(o.district)}<br>
              <small style="color:var(--text-muted);">${escapeHTML(o.payment_method)} ${o.payment_trx_id ? `(TrxID: ${escapeHTML(o.payment_trx_id)})` : ""} &bull; Total: <strong>৳${o.total_amount}</strong></small>
            </div>
            <div style="display:flex; gap:6px; align-items:center;">
              <select onchange="adminUpdateOrderStatus('${o.id}', this.value)" style="padding:6px; border-radius:6px; border:1px solid var(--border-color);">
                ${["Confirmed & Processing", "Packed & Ready", "Shipped with Courier", "Delivered", "Cancelled"]
                  .map((st) => `<option value="${st}" ${o.order_status === st ? "selected" : ""}>${st}</option>`)
                  .join("")}
              </select>
            </div>
          </div>
        `
          )
          .join("");

  // Render Products
  document.getElementById("adminProductList").innerHTML = catalogProducts
    .map(
      (p) => `
      <div class="admin-row">
        <div>
          <strong>${escapeHTML(p.name)}</strong> (${escapeHTML(p.categoryLabel)})<br>
          <small style="color:var(--text-muted);">Price: ৳${p.salePrice} (Reg: ৳${p.regularPrice}) &bull; Stock: <strong>${p.stockQty}</strong> &bull; ${p.isHit ? "Bestseller" : "Standard"}</small>
        </div>
        <div style="display:flex; gap:6px; flex-wrap:wrap;">
          <button type="button" class="btn-gold-sm" onclick="adminLoadProductForEdit(${p.id})">Edit</button>
          <button type="button" class="btn-add" onclick="adminAdjustStock(${p.id}, 10)">+10 Stock</button>
          <button type="button" class="btn-logout" onclick="adminDeleteProduct(${p.id})">Delete</button>
        </div>
      </div>
    `
    )
    .join("");

  // Render Coupons
  document.getElementById("adminCouponList").innerHTML = coupons
    .map(
      (c) => `
      <div class="admin-row">
        <div><strong>${escapeHTML(c.code)}</strong> &mdash; ${c.discount_percent}% OFF (Min Order: ৳${c.min_order || 0})</div>
        <button type="button" class="btn-logout" onclick="adminDeleteCoupon('${c.id}')">Remove</button>
      </div>
    `
    )
    .join("");

  // Render Reviews
  document.getElementById("adminReviewList").innerHTML =
    reviews.length === 0
      ? `<p style="font-size:13px; color:var(--text-muted);">No customer reviews awaiting moderation.</p>`
      : reviews
          .map(
            (r) => `
          <div class="admin-row">
            <div>
              <strong>${escapeHTML(r.reviewer_name)}</strong> (Product #${r.product_id}) &bull; <em>${r.is_approved ? "Approved" : "Pending Approval"}</em>
              <p style="font-size:12.5px; color:var(--text-muted);">${escapeHTML(r.comment)}</p>
            </div>
            <div style="display:flex; gap:6px;">
              ${!r.is_approved ? `<button type="button" class="btn-gold-sm" onclick="adminApproveReview('${r.id}')">Approve</button>` : ""}
              <button type="button" class="btn-logout" onclick="adminDeleteReview('${r.id}')">Delete</button>
            </div>
          </div>
        `
          )
          .join("");

  // Render Customers
  document.getElementById("adminCustomerList").innerHTML = customers
    .map(
      (c) => `
      <div class="admin-row">
        <div><strong>${escapeHTML(c.full_name || "Client")}</strong> &bull; ${escapeHTML(c.email || "")} &bull; ${escapeHTML(c.phone || "No phone")}</div>
        <span>${escapeHTML(c.district || "Dhaka")} &bull; Role: <strong>${escapeHTML(c.role)}</strong></span>
      </div>
    `
    )
    .join("");

  // Render Sales Report
  const codTotal = orders.filter((o) => o.payment_method === "COD").reduce((s, o) => s + Number(o.total_amount || 0), 0);
  const bkashTotal = orders.filter((o) => o.payment_method === "bKash").reduce((s, o) => s + Number(o.total_amount || 0), 0);
  const nagadTotal = orders.filter((o) => o.payment_method === "Nagad").reduce((s, o) => s + Number(o.total_amount || 0), 0);

  document.getElementById("adminSalesReportBox").innerHTML = `
    <div class="contact-info-grid">
      <div class="info-tile"><strong>Cash on Delivery (COD)</strong><p>৳${codTotal}</p></div>
      <div class="info-tile"><strong>bKash Payments</strong><p>৳${bkashTotal}</p></div>
      <div class="info-tile"><strong>Nagad Payments</strong><p>৳${nagadTotal}</p></div>
      <div class="info-tile"><strong>Average Order Value</strong><p>৳${orders.length ? Math.round(totalRevenue / orders.length) : 0}</p></div>
    </div>
  `;

  // Populate Store Settings inputs
  document.getElementById("setDhakaFee").value = STORE_CONFIG.dhakaDeliveryFee;
  document.getElementById("setOutsideFee").value = STORE_CONFIG.outsideDeliveryFee;
  document.getElementById("setFreeShipThreshold").value = STORE_CONFIG.freeShippingThreshold;
  document.getElementById("setMerchantNumber").value = STORE_CONFIG.merchantNumber;
}

// ============================================================================
// ADMIN CRUD MUTATIONS (SUPABASE RLS ENFORCED)
// ============================================================================
async function adminUpdateOrderStatus(orderId, newStatus) {
  if (!supabaseClient) return;
  const { error } = await supabaseClient
    .from("orders")
    .update({ order_status: newStatus })
    .eq("id", orderId);

  if (error) alert(error.message);
  else renderAdminDashboard();
}

function adminLoadProductForEdit(productId) {
  const p = catalogProducts.find((item) => item.id === productId);
  if (!p) return;

  document.getElementById("adminProdFormHeading").textContent = `Edit Product #${p.id}`;
  document.getElementById("admEditProdId").value = p.id;
  document.getElementById("admProdName").value = p.name;
  document.getElementById("admProdCat").value = p.category;
  document.getElementById("admProdConcern").value = p.concern;
  document.getElementById("admProdVol").value = p.volume;
  document.getElementById("admProdSkin").value = p.skinType;
  document.getElementById("admProdReg").value = p.regularPrice;
  document.getElementById("admProdSale").value = p.salePrice;
  document.getElementById("admProdStockQty").value = p.stockQty;
  document.getElementById("admProdImg").value = p.image;
  document.getElementById("admProdDesc").value = p.description;
  document.getElementById("admProdHit").checked = Boolean(p.isHit);
  document.getElementById("admProdSaveBtn").textContent = "Update Product";
  document.getElementById("adminProductForm").scrollIntoView({ behavior: "smooth" });
}

function resetAdminProductForm() {
  document.getElementById("adminProductForm").reset();
  document.getElementById("admEditProdId").value = "";
  document.getElementById("adminProdFormHeading").textContent = "Add New Product";
  document.getElementById("admProdSaveBtn").textContent = "Save Product";
}

document.getElementById("adminProductForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!supabaseClient) return;

  const editId = document.getElementById("admEditProdId").value;
  const cat = document.getElementById("admProdCat").value;
  const stockQty = Number(document.getElementById("admProdStockQty").value);

  const payload = {
    name: document.getElementById("admProdName").value.trim(),
    category: cat,
    category_label: categoryMeta[cat]?.title || cat.toUpperCase(),
    concern: document.getElementById("admProdConcern").value,
    volume: document.getElementById("admProdVol").value.trim(),
    skin_type: document.getElementById("admProdSkin").value.trim(),
    regular_price: Number(document.getElementById("admProdReg").value),
    sale_price: Number(document.getElementById("admProdSale").value),
    stock_qty: stockQty,
    in_stock: stockQty > 0,
    image_url: document.getElementById("admProdImg").value.trim(),
    description: document.getElementById("admProdDesc").value.trim(),
    is_hit: document.getElementById("admProdHit").checked
  };

  let error = null;
  if (editId) {
    const res = await supabaseClient.from("products").update(payload).eq("id", Number(editId));
    error = res.error;
  } else {
    const res = await supabaseClient.from("products").insert({ ...payload, is_new: true });
    error = res.error;
  }

  if (error) {
    alert(error.message);
    return;
  }

  resetAdminProductForm();
  await syncFromSupabase();
  renderHomeSections();
  renderAdminDashboard();
  alert("Product catalogue saved.");
});

async function adminAdjustStock(productId, delta) {
  if (!supabaseClient) return;
  const p = catalogProducts.find((item) => item.id === productId);
  if (!p) return;
  const nextQty = Math.max(0, p.stockQty + delta);

  const { error } = await supabaseClient
    .from("products")
    .update({ stock_qty: nextQty, in_stock: nextQty > 0 })
    .eq("id", productId);

  if (error) alert(error.message);
  else {
    await syncFromSupabase();
    renderAdminDashboard();
  }
}

async function adminDeleteProduct(productId) {
  if (!supabaseClient || !confirm("Delete this product permanently from the catalogue?")) return;
  const { error } = await supabaseClient.from("products").delete().eq("id", productId);
  if (error) alert(error.message);
  else {
    await syncFromSupabase();
    renderHomeSections();
    renderAdminDashboard();
  }
}

async function adminSaveCoupon(e) {
  e.preventDefault();
  if (!supabaseClient) return;
  const code = document.getElementById("admCouponCode").value.trim().toUpperCase();
  const discountPercent = Number(document.getElementById("admCouponPercent").value);
  const minOrder = Number(document.getElementById("admCouponMinOrder").value || 0);

  const { error } = await supabaseClient.from("coupons").insert({
    code,
    discount_percent: discountPercent,
    min_order: minOrder,
    is_active: true
  });

  if (error) alert(error.message);
  else {
    e.target.reset();
    await syncFromSupabase();
    renderAdminDashboard();
  }
}

async function adminDeleteCoupon(couponId) {
  if (!supabaseClient) return;
  const { error } = await supabaseClient.from("coupons").delete().eq("id", couponId);
  if (error) alert(error.message);
  else {
    await syncFromSupabase();
    renderAdminDashboard();
  }
}

async function adminApproveReview(reviewId) {
  if (!supabaseClient) return;
  const { error } = await supabaseClient.from("reviews").update({ is_approved: true }).eq("id", reviewId);
  if (error) alert(error.message);
  else {
    await syncFromSupabase();
    renderHomeSections();
    renderAdminDashboard();
  }
}

async function adminDeleteReview(reviewId) {
  if (!supabaseClient) return;
  const { error } = await supabaseClient.from("reviews").delete().eq("id", reviewId);
  if (error) alert(error.message);
  else {
    await syncFromSupabase();
    renderHomeSections();
    renderAdminDashboard();
  }
}

async function adminSaveSettings(e) {
  e.preventDefault();
  if (!supabaseClient) return;

  const payload = {
    id: 1,
    dhaka_fee: Number(document.getElementById("setDhakaFee").value),
    outside_fee: Number(document.getElementById("setOutsideFee").value),
    free_shipping_threshold: Number(document.getElementById("setFreeShipThreshold").value),
    merchant_number: document.getElementById("setMerchantNumber").value.trim()
  };

  const { error } = await supabaseClient.from("store_settings").upsert(payload);
  if (error) {
    alert(error.message);
  } else {
    await syncFromSupabase();
    updateCartUI();
    alert("Storefront delivery and payment settings updated.");
  }
}

// ============================================================================
// LIVE SEARCH, WHATSAPP WIDGET & NEWSLETTER
// ============================================================================
const searchInput = document.getElementById("searchInput");
const searchDropdown = document.getElementById("searchDropdown");

function handleLiveSearch() {
  const q = searchInput.value.trim().toLowerCase();
  if (!q) {
    searchDropdown.classList.remove("open");
    return;
  }

  const hits = catalogProducts.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.categoryLabel.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
  );

  if (hits.length === 0) {
    searchDropdown.innerHTML = `<div style="padding:12px; font-size:13px; color:var(--text-muted);">No matching products found.</div>`;
  } else {
    searchDropdown.innerHTML = hits
      .slice(0, 6)
      .map((p) => {
        const fallbackSrc = generatePlaceholderSVG(p.name, p.categoryLabel);
        return `
          <div class="search-hit" onclick="searchDropdown.classList.remove('open'); navigateTo('product', ${p.id});">
            <img src="${escapeHTML(p.image)}" alt="${escapeHTML(p.name)}" onerror="this.onerror=null; this.src='${fallbackSrc}';" />
            <div style="flex:1;">
              <div style="font-size:12.5px; font-weight:600;">${escapeHTML(p.name)}</div>
              <small style="color:var(--emerald-dark); font-weight:700;">৳${p.salePrice}</small>
            </div>
          </div>
        `;
      })
      .join("");
  }
  searchDropdown.classList.add("open");
}

searchInput.addEventListener("input", handleLiveSearch);
document.getElementById("searchBtn").addEventListener("click", handleLiveSearch);
document.addEventListener("click", (e) => {
  if (!e.target.closest(".search-wrapper")) {
    searchDropdown.classList.remove("open");
  }
});

function toggleWaBox() {
  document.getElementById("waChatBox").classList.toggle("open");
}

function sendPresetWa(msg) {
  window.open(`https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
}

function sendCustomWa() {
  const input = document.getElementById("waCustomMsg");
  const msg = input.value.trim();
  if (!msg) return;
  input.value = "";
  sendPresetWa(msg);
}

document.getElementById("newsletterForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = document.getElementById("newsletterEmail").value.trim();
  const msgEl = document.getElementById("newsletterMsg");
  if (!email) return;

  if (supabaseClient) {
    await supabaseClient.from("newsletter_subscribers").upsert({ email });
  }
  msgEl.textContent = "Subscribed to ZELVIQO Privé updates.";
  e.target.reset();
});

// ============================================================================
// APPLICATION BOOTSTRAP
// ============================================================================
document.addEventListener("DOMContentLoaded", async () => {
  populateDistrictSelects();
  updateCartUI();
  updateWishlistUI();
  renderHomeSections();

  await syncFromSupabase();
  await initAuthListener();

  renderHomeSections();
  updateCartUI();
  updateWishlistUI();
});
