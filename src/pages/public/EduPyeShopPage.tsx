import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Cpu,
  Eye,
  Headphones,
  MessageCircle,
  Minus,
  Package,
  Plus,
  Search,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  Star,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { LandingNavbar } from '../landing/LandingNavbar';
import { FinalCtaAndFooter } from '../landing/FinalCtaAndFooter';
import { DemoModal } from '../landing/DemoModal';
import { publicLinksConfig } from '../../config/publicLinks';
import { useSiteContent, resolveCmsAssetUrl } from '../../context/SiteContentContext';

type ShopCategory =
  | 'All Products'
  | 'SmartBoard & Tutor Gear'
  | 'Printed Study Kits'
  | 'STEM & Robotics'
  | 'Merch & Printables';

interface ShopProduct {
  id: string;
  name: string;
  category: Exclude<ShopCategory, 'All Products'>;
  price: number;
  originalPrice?: number;
  badge?: string;
  rating: number;
  reviews: number;
  image: string;
  shortDesc: string;
  whoIsItFor: string;
  specs: string[];
  deliveryNote: string;
}

interface CartItem {
  product: ShopProduct;
  quantity: number;
}

const CATEGORIES: ShopCategory[] = [
  'All Products',
  'SmartBoard & Tutor Gear',
  'Printed Study Kits',
  'STEM & Robotics',
  'Merch & Printables',
];

const SHOP_PRODUCTS: ShopProduct[] = [
  {
    id: 'xppen-deco-01-v2',
    name: 'XP-Pen Deco 01 V2 Digital Writing Tablet',
    category: 'SmartBoard & Tutor Gear',
    price: 4999,
    originalPrice: 6499,
    badge: 'Tutor Pick',
    rating: 4.9,
    reviews: 312,
    image: 'https://images.unsplash.com/photo-1587614382346-4ec70e388b28?auto=format&fit=crop&w=800&q=80',
    shortDesc:
      '10 × 6.25 inch battery-free stylus pen tablet tuned for EduPye Dual-Dock SmartBoard live classes.',
    whoIsItFor:
      'Online tutors, Maths/Physics educators, and students solving live equations on SmartBoard.',
    specs: [
      '8,192 levels of pressure sensitivity & 60° tilt support',
      '8 customizable shortcut express keys',
      'USB-C plug-and-play for Windows, macOS & Android',
      'Includes 8 replacement nibs & protective film',
    ],
    deliveryNote: 'Ships in 24 hrs across India & GCC',
  },
  {
    id: 'logitech-class-headset',
    name: 'Logitech Noise-Canceling Class Headset',
    category: 'SmartBoard & Tutor Gear',
    price: 2690,
    originalPrice: 3295,
    rating: 4.8,
    reviews: 194,
    image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=800&q=80',
    shortDesc:
      'Crystal-clear bidirectional noise-canceling boom mic headset built for distraction-free 1-on-1 tuition.',
    whoIsItFor:
      'Tutors teaching back-to-back sessions and students attending live classes in shared rooms.',
    specs: [
      'Noise-canceling rotating boom microphone',
      'Lightweight padded headband & memory-foam earcups',
      'USB-A / 3.5mm universal compatibility',
      'In-line mute & volume control pod',
    ],
    deliveryNote: '1-Year Manufacturer Warranty included',
  },
  {
    id: 'autofocus-study-webcam',
    name: '1080p Autofocus Study Webcam',
    category: 'SmartBoard & Tutor Gear',
    price: 2199,
    originalPrice: 2899,
    rating: 4.7,
    reviews: 148,
    image: 'https://images.unsplash.com/photo-1587826080692-f439cd0b70da?auto=format&fit=crop&w=800&q=80',
    shortDesc:
      'Full HD 1080p low-light auto-correction webcam with dual stereo mics and monitor clip.',
    whoIsItFor:
      'Desktop & laptop learners needing sharp video presence during live doubt-clearing classes.',
    specs: [
      'Full HD 1080p at 30fps with fast autofocus',
      'Automatic low-light exposure balance',
      'Built-in privacy shutter & dual omnidirectional mics',
      '90° wide-angle lens with tripod thread',
    ],
    deliveryNote: 'Ships within 24–48 hrs',
  },
  {
    id: 'aluminum-laptop-stand',
    name: 'Aluminum Ergonomic Laptop & Tablet Stand',
    category: 'SmartBoard & Tutor Gear',
    price: 1299,
    originalPrice: 1799,
    rating: 4.8,
    reviews: 226,
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=800&q=80',
    shortDesc:
      '6-level height-adjustable CNC anodized aluminum stand for comfortable posture during long study blocks.',
    whoIsItFor:
      'Students and tutors spending 2+ hours daily on laptops, tablets, or digital pen displays.',
    specs: [
      'Supports 10" to 16" laptops & writing tablets up to 20 kg',
      'Open-frame heat dissipation design',
      'Anti-slip silicone pads & foldable travel pouch',
      '6 ergonomic tilt angles (15° to 45°)',
    ],
    deliveryNote: 'In Stock — Ready to Dispatch',
  },
  {
    id: 'class-10-exam-cracker-set',
    name: 'Class 10 Exam Cracker Maths & Science Workbook Set',
    category: 'Printed Study Kits',
    price: 899,
    originalPrice: 1199,
    badge: 'Best Seller',
    rating: 4.9,
    reviews: 418,
    image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=800&q=80',
    shortDesc:
      '4-book printed bundle covering CBSE & SCERT Class 10 Maths, Physics, Chemistry & Biology with PYQs.',
    whoIsItFor:
      'Class 10 students preparing for board exams with step-by-step solved papers and topic drills.',
    specs: [
      '2,200+ chapter-wise MCQs, case-based & assertion questions',
      'Last 10 years board question bank with marking scheme',
      'QR codes linked to EduPye video solution walkthroughs',
      'High-contrast 90 GSM cream paper for strain-free reading',
    ],
    deliveryNote: 'Free delivery across Kerala & India',
  },
  {
    id: 'plus-two-flashcard-box',
    name: '+2 Entrance & Board Revision Flashcard Box',
    category: 'Printed Study Kits',
    price: 749,
    originalPrice: 999,
    rating: 4.8,
    reviews: 175,
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80',
    shortDesc:
      '360 color-coded pocket revision cards for Class 11–12 Physics, Organic Chemistry & Calculus.',
    whoIsItFor:
      'NEET, JEE, KEAM, and Class 12 Board aspirants needing rapid active-recall revision.',
    specs: [
      '360 thick 350 GSM matte-laminated flashcards',
      'Includes key formulas, named reactions & exceptions',
      'Color-tabbed by chapter with magnetic storage box',
      'Pocket-sized for commute & last-week exam prep',
    ],
    deliveryNote: 'Ships in 24 hrs',
  },
  {
    id: 'commerce-pocket-handbook',
    name: 'CA / ACCA / CMA Pocket Formula & Accounting Handbook',
    category: 'Printed Study Kits',
    price: 649,
    originalPrice: 849,
    rating: 4.9,
    reviews: 134,
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=80',
    shortDesc:
      'Compact reference guide for Ind AS, IFRS ratios, Costing formulas, and Tax slab summaries.',
    whoIsItFor:
      'CA Foundation/Inter, ACCA, CMA India & CMA USA learners looking for instant concept recall.',
    specs: [
      'Covers Financial Reporting, Costing, FM & Direct Tax highlights',
      'Quick comparison tables for Ind AS vs IFRS',
      'Lay-flat spiral-bound durable cover',
      'Updated for 2026–27 assessment syllabi',
    ],
    deliveryNote: 'Popular with Commerce cohorts',
  },
  {
    id: 'techno-kid-arduino-kit',
    name: 'Techno Kid Arduino & Sensor Robotics Starter Kit',
    category: 'STEM & Robotics',
    price: 2499,
    originalPrice: 3199,
    badge: 'New',
    rating: 4.9,
    reviews: 96,
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80',
    shortDesc:
      'Hands-on robotics hardware kit with Uno R3 board, ultrasonic sensor, servo motors & 15 guided builds.',
    whoIsItFor:
      'Techno Kid learners (Ages 9–16) building real-world robotics & coding projects in live labs.',
    specs: [
      'Arduino-compatible Uno R3 board + USB cable + breadboard',
      'Ultrasonic, IR obstacle, DHT11 temp & LDR sensors',
      '2× DC gear motors, SG90 servo, buzzer & LED matrix',
      'Includes printed 15-project mission booklet',
    ],
    deliveryNote: 'GCC & Pan-India courier available',
  },
  {
    id: 'genius-kid-puzzle-box',
    name: 'Genius Kid Mental Maths & Logic Puzzle Box',
    category: 'STEM & Robotics',
    price: 799,
    originalPrice: 1099,
    rating: 4.8,
    reviews: 210,
    image: 'https://images.unsplash.com/photo-1596495577886-d920f1fb7238?auto=format&fit=crop&w=800&q=80',
    shortDesc:
      'Screen-free wooden tangram, abacus dice, and pattern-recognition activity cards for ages 3 to 7.',
    whoIsItFor:
      'Genius Kid early learners developing number sense, spatial memory, and focus.',
    specs: [
      'Non-toxic beechwood geometric blocks & pattern boards',
      '40 progressive logic & counting challenge cards',
      'Parent activity guide included',
      'Child-safe rounded edges',
    ],
    deliveryNote: 'Gift-ready sturdy box',
  },
  {
    id: 'edupye-smart-study-planner',
    name: 'EduPye A4 Hardcover Smart Study Planner & Notebook',
    category: 'Merch & Printables',
    price: 449,
    originalPrice: 599,
    rating: 4.7,
    reviews: 162,
    image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=800&q=80',
    shortDesc:
      '180-page structured Cornell-method notebook with weekly timetable spreads and exam goal trackers.',
    whoIsItFor:
      'School, college, and competitive exam students organizing daily revision and mock scores.',
    specs: [
      '100 GSM bleed-proof ivory paper (180 pages)',
      'Dedicated weekly goal, streak & weak-topic logs',
      'Elastic closure band & ribbon bookmark',
      'Royal Blue vegan leatherette hardcover',
    ],
    deliveryNote: 'Ships within 24 hrs',
  },
  {
    id: 'edupye-faculty-desk-combo',
    name: 'EduPye Verified Faculty Desk Mat & Bottle Combo',
    category: 'Merch & Printables',
    price: 999,
    originalPrice: 1399,
    rating: 4.9,
    reviews: 84,
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80',
    shortDesc:
      'Extended anti-slip stitched desk mat paired with an insulated 750ml matte-navy EduPye bottle.',
    whoIsItFor:
      'Verified EduPye tutors (`TCH-XXXXXX`) and serious learners upgrading their study desk.',
    specs: [
      '800 × 400 mm water-resistant vegan leather/micro-weave mat',
      '750ml double-wall stainless steel insulated bottle (12h hot / 24h cold)',
      'Laser-etched EduPye emblem',
      'Gift-boxed faculty welcome packaging',
    ],
    deliveryNote: 'Ships across India & UAE',
  },
  {
    id: 'printable-revision-wallcharts',
    name: 'Printable Exam Revision Wall-Charts & Mind-Maps Pack',
    category: 'Merch & Printables',
    price: 299,
    originalPrice: 499,
    badge: 'Instant Digital',
    rating: 4.9,
    reviews: 289,
    image: 'https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=800&q=80',
    shortDesc:
      '45+ high-resolution A3/A4 printable PDF mind-maps for Maths, Physics, Chemistry & Biology.',
    whoIsItFor:
      'Classes 8–12, NEET, and JEE students who want visual wall-charts above their study desk.',
    specs: [
      '45+ print-ready 300 DPI PDF posters (A3 & A4 sizes)',
      'Covers Trigonometry, Organic Conversions, Human Physiology & Optics',
      'Instant digital download link via email & WhatsApp',
      'Includes dark-ink & printer-friendly light editions',
    ],
    deliveryNote: 'Instant Digital Delivery',
  },
];

function getCategoryIcon(category: ShopProduct['category']) {
  switch (category) {
    case 'SmartBoard & Tutor Gear':
      return Headphones;
    case 'Printed Study Kits':
      return BookOpen;
    case 'STEM & Robotics':
      return Cpu;
    case 'Merch & Printables':
    default:
      return Package;
  }
}

export const EduPyeShopPage: React.FC = () => {
  const cmsShop = useSiteContent('shop_products', {
    bannerTitle: 'SmartBoard Gear, Study Kits & STEM Essentials',
    bannerSubtitle:
      'Tutor-tested pen tablets, board-aligned workbooks, robotics kits, and printable mind-maps shipped across India and GCC.',
    products: SHOP_PRODUCTS,
  });
  const globalCms = useSiteContent('global_settings', {
    whatsappNumber: publicLinksConfig.whatsappNumber,
  });
  const activeProducts: ShopProduct[] = (cmsShop.products || SHOP_PRODUCTS)
    .filter((p: any) => p && p.inStock !== false)
    .map((p: any) => ({
      ...p,
      image: resolveCmsAssetUrl(p.image) || p.image,
      specs: Array.isArray(p.specs) ? p.specs : [],
    }));

  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ShopCategory>('All Products');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<ShopProduct | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  // Checkout form state
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryCity, setDeliveryCity] = useState('');
  const [paymentPref, setPaymentPref] = useState<'UPI' | 'Card' | 'Cash on Delivery'>('UPI');
  const [orderConfirmedId, setOrderConfirmedId] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    return activeProducts.filter((p) => {
      const matchesCat =
        selectedCategory === 'All Products' || p.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [activeProducts, searchQuery, selectedCategory]);

  const totalItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [cart]
  );

  const shippingFee = subtotal === 0 || subtotal >= 1999 ? 0 : 99;
  const grandTotal = subtotal + shippingFee;

  const addToCart = (product: ShopProduct) => {
    setOrderConfirmedId(null);
    setCart((prev) => {
      const existing = prev.find((c) => c.product.id === product.id);
      if (existing) {
        return prev.map((c) =>
          c.product.id === product.id ? { ...c, quantity: c.quantity + 1 } : c
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setCartOpen(true);
  };

  const updateQty = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) =>
          c.product.id === productId ? { ...c, quantity: c.quantity + delta } : c
        )
        .filter((c) => c.quantity > 0)
    );
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((c) => c.product.id !== productId));
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim() || !deliveryCity.trim()) return;
    const orderId = `EDP-SHOP-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderConfirmedId(orderId);
    setCart([]);
  };

  const buildWhatsAppOrderUrl = () => {
    const itemsText = cart
      .map(
        (c, i) =>
          `${i + 1}. ${c.product.name} × ${c.quantity} (₹${(
            c.product.price * c.quantity
          ).toLocaleString('en-IN')})`
      )
      .join('\n');
    const msg = `Hi EduPye Store! I would like to place an order:\n${itemsText}\n\nTotal: ₹${grandTotal.toLocaleString(
      'en-IN'
    )}\nName: ${customerName || 'Not provided'}\nPhone: ${
      customerPhone || 'Not provided'
    }\nCity/Pincode: ${deliveryCity || 'Not provided'}\nPayment: ${paymentPref}`;
    return `https://wa.me/${globalCms.whatsappNumber || publicLinksConfig.whatsappNumber}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 dark:bg-[#090D16] dark:text-slate-100">
      <LandingNavbar onOpenDemo={() => setDemoModalOpen(true)} />

      <main>
        {/* Store Header Banner */}
        <section className="relative overflow-hidden bg-gradient-to-b from-sky-50 via-white to-white pb-10 pt-10 dark:from-[#0B1426] dark:via-[#090D16] dark:to-[#090D16] sm:pt-14">
          <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-[780px] -translate-x-1/2 rounded-full bg-sky-200/35 blur-3xl dark:bg-sky-900/20" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-sky-700 dark:border-sky-800/60 dark:bg-sky-950/50 dark:text-sky-300">
                  <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                  EduPye Official Store
                </span>
                <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-5xl">
                  EduPye Store —{' '}
                  <span className="bg-gradient-to-r from-sky-600 via-blue-600 to-amber-500 bg-clip-text text-transparent">
                    SmartBoard Gear, Study Kits &amp; STEM Essentials
                  </span>
                </h1>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                  Tutor-tested pen tablets, board-aligned workbooks, robotics kits, and printable mind-maps shipped across India and GCC.
                </p>
              </div>

              {/* Search + Cart Trigger */}
              <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto lg:min-w-[420px]">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search tablets, workbooks, robotics..."
                    className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-900 shadow-sm outline-none transition-colors focus:border-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setCartOpen(true)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-orange-500/20 transition-all hover:brightness-105 cursor-pointer"
                >
                  <ShoppingCart className="h-4 w-4" />
                  <span>Cart</span>
                  <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-slate-950/80 px-1.5 text-xs font-extrabold text-white">
                    {totalItems}
                  </span>
                </button>
              </div>
            </div>

            {/* Category Filter Tabs */}
            <div className="mt-8 flex flex-wrap items-center gap-2.5">
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-full px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
                      active
                        ? 'bg-blue-600 text-white shadow-sm shadow-blue-600/25'
                        : 'border border-slate-200 bg-white text-slate-700 hover:border-sky-300 hover:text-sky-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-sky-700'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Trust Highlights Strip */}
        <section className="border-y border-slate-100 bg-slate-50/70 py-4 dark:border-slate-800/80 dark:bg-slate-900/40">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
            <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-700 dark:text-slate-200">
              <ShieldCheck className="h-4 w-4 shrink-0 text-sky-600" />
              <span>Tutor-Approved Hardware</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-700 dark:text-slate-200">
              <Truck className="h-4 w-4 shrink-0 text-amber-500" />
              <span>India &amp; GCC Shipping</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-700 dark:text-slate-200">
              <BookOpen className="h-4 w-4 shrink-0 text-blue-600" />
              <span>Exam-Aligned Workbooks</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-700 dark:text-slate-200">
              <MessageCircle className="h-4 w-4 shrink-0 text-emerald-600" />
              <span>WhatsApp Order Support</span>
            </div>
          </div>
        </section>

        {/* Product Catalog Grid */}
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          {filteredProducts.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-slate-200 bg-slate-50 p-12 text-center dark:border-slate-800 dark:bg-slate-900/40">
              <ShoppingBag className="mx-auto h-10 w-10 text-slate-400" />
              <h2 className="mt-3 text-lg font-bold text-slate-900 dark:text-white">
                No matching products found
              </h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Try clearing your search or switching back to All Products.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All Products');
                }}
                className="mt-4 rounded-xl bg-blue-600 px-5 py-2 text-xs font-bold text-white hover:bg-blue-700 cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredProducts.map((product) => {
                const FallbackIcon = getCategoryIcon(product.category);
                const imgFailed = Boolean(brokenImages[product.id]);
                return (
                  <div
                    key={product.id}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 dark:hover:border-sky-700"
                  >
                    {/* Visual Preview */}
                    <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-sky-50 to-blue-100/60 dark:from-slate-800 dark:to-slate-900">
                      {!imgFailed ? (
                        <img
                          src={product.image}
                          alt={product.name}
                          onError={() =>
                            setBrokenImages((prev) => ({ ...prev, [product.id]: true }))
                          }
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          loading="lazy"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-sky-700 dark:text-sky-300">
                          <FallbackIcon className="h-12 w-12" />
                          <span className="text-xs font-bold uppercase tracking-wider">
                            {product.category}
                          </span>
                        </div>
                      )}

                      {product.badge && (
                        <span className="absolute left-3 top-3 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-2.5 py-0.5 text-[11px] font-extrabold text-white shadow">
                          {product.badge}
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={() => setQuickViewProduct(product)}
                        className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-slate-800 shadow transition-colors hover:bg-blue-600 hover:text-white dark:bg-slate-900/90 dark:text-slate-100 cursor-pointer"
                      >
                        <Eye className="h-3 w-3" />
                        Quick View
                      </button>
                    </div>

                    {/* Content */}
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-md bg-sky-50 px-2 py-0.5 text-[11px] font-bold text-sky-700 dark:bg-sky-900/40 dark:text-sky-300">
                          {product.category}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-600 dark:text-amber-400">
                          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                          {product.rating}
                          <span className="text-[11px] font-normal text-slate-400">
                            ({product.reviews})
                          </span>
                        </span>
                      </div>

                      <h2 className="mt-2.5 line-clamp-2 text-base font-extrabold text-slate-900 dark:text-white">
                        {product.name}
                      </h2>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {product.shortDesc}
                      </p>

                      <div className="mt-auto pt-4">
                        <div className="flex items-baseline gap-2">
                          <span className="text-xl font-black text-slate-900 dark:text-white">
                            ₹{product.price.toLocaleString('en-IN')}
                          </span>
                          {product.originalPrice && (
                            <span className="text-xs font-medium text-slate-400 line-through">
                              ₹{product.originalPrice.toLocaleString('en-IN')}
                            </span>
                          )}
                        </div>

                        <div className="mt-3 grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => setQuickViewProduct(product)}
                            className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700 transition-colors hover:border-sky-300 hover:bg-sky-50/60 dark:border-slate-700 dark:text-slate-200 dark:hover:border-sky-700 cursor-pointer"
                          >
                            Quick View
                          </button>
                          <button
                            type="button"
                            onClick={() => addToCart(product)}
                            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-blue-600 px-3 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-blue-700 cursor-pointer"
                          >
                            <ShoppingCart className="h-3.5 w-3.5" />
                            Add to Cart
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </main>

      {/* Quick View Modal */}
      {quickViewProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs"
          onClick={() => setQuickViewProduct(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setQuickViewProduct(null)}
              className="absolute right-4 top-4 rounded-xl p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-white cursor-pointer"
              aria-label="Close quick view"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-12">
              <div className="overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-800 sm:col-span-5">
                {!brokenImages[quickViewProduct.id] ? (
                  <img
                    src={quickViewProduct.image}
                    alt={quickViewProduct.name}
                    className="h-full min-h-[200px] w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full min-h-[200px] items-center justify-center text-sky-600">
                    <Package className="h-12 w-12" />
                  </div>
                )}
              </div>

              <div className="sm:col-span-7">
                <span className="rounded-md bg-sky-50 px-2.5 py-0.5 text-xs font-bold text-sky-700 dark:bg-sky-900/40 dark:text-sky-300">
                  {quickViewProduct.category}
                </span>
                <h2 className="mt-2 text-xl font-extrabold text-slate-900 dark:text-white">
                  {quickViewProduct.name}
                </h2>
                <div className="mt-2 flex items-baseline gap-2.5">
                  <span className="text-2xl font-black text-slate-900 dark:text-white">
                    ₹{quickViewProduct.price.toLocaleString('en-IN')}
                  </span>
                  {quickViewProduct.originalPrice && (
                    <span className="text-sm text-slate-400 line-through">
                      ₹{quickViewProduct.originalPrice.toLocaleString('en-IN')}
                    </span>
                  )}
                  <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    {quickViewProduct.deliveryNote}
                  </span>
                </div>

                <div className="mt-4 rounded-xl border border-amber-200/80 bg-amber-50/70 p-3 dark:border-amber-800/50 dark:bg-amber-950/30">
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                    Who is this for?
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    {quickViewProduct.whoIsItFor}
                  </p>
                </div>

                <div className="mt-4">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Key Specifications
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {quickViewProduct.specs.map((spec) => (
                      <li
                        key={spec}
                        className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-600" />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const item = quickViewProduct;
                      setQuickViewProduct(null);
                      addToCart(item);
                    }}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-orange-500/20 hover:brightness-105 cursor-pointer"
                  >
                    <ShoppingCart className="h-4 w-4" />
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Slide-Over Cart & Checkout Drawer */}
      {cartOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-slate-950/60 backdrop-blur-xs"
          onClick={() => setCartOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Shopping Cart"
        >
          <aside
            className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl dark:bg-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 dark:border-slate-800">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-blue-600" />
                <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                  Your Cart ({totalItems})
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 cursor-pointer"
                aria-label="Close cart"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {orderConfirmedId ? (
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 text-center dark:border-emerald-800/60 dark:bg-emerald-950/30">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
                  <h3 className="mt-3 text-lg font-extrabold text-slate-900 dark:text-white">
                    Order Request Received!
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                    Reference: {orderConfirmedId}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    Thank you, {customerName}! Our EduPye Store dispatch desk will confirm your{' '}
                    {paymentPref} order on WhatsApp ({customerPhone}) shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setOrderConfirmedId(null);
                      setCartOpen(false);
                    }}
                    className="mt-5 rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-blue-700 cursor-pointer"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : cart.length === 0 ? (
                <div className="py-16 text-center">
                  <ShoppingCart className="mx-auto h-10 w-10 text-slate-300 dark:text-slate-600" />
                  <p className="mt-3 text-sm font-bold text-slate-700 dark:text-slate-300">
                    Your cart is empty
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Add SmartBoard gear, study kits, or robotics kits to get started.
                  </p>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Cart Items */}
                  <div className="space-y-3">
                    {cart.map(({ product, quantity }) => (
                      <div
                        key={product.id}
                        className="flex gap-3 rounded-2xl border border-slate-200 p-3 dark:border-slate-800"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-16 w-16 shrink-0 rounded-xl object-cover bg-slate-100"
                        />
                        <div className="min-w-0 flex-1">
                          <h3 className="truncate text-xs font-bold text-slate-900 dark:text-white">
                            {product.name}
                          </h3>
                          <p className="mt-0.5 text-xs font-extrabold text-blue-600 dark:text-blue-400">
                            ₹{(product.price * quantity).toLocaleString('en-IN')}
                          </p>
                          <div className="mt-2 flex items-center justify-between">
                            <div className="inline-flex items-center rounded-lg border border-slate-200 dark:border-slate-700">
                              <button
                                type="button"
                                onClick={() => updateQty(product.id, -1)}
                                className="p-1 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer"
                                aria-label="Decrease quantity"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="px-2.5 text-xs font-bold">{quantity}</span>
                              <button
                                type="button"
                                onClick={() => updateQty(product.id, 1)}
                                className="p-1 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer"
                                aria-label="Increase quantity"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeFromCart(product.id)}
                              className="rounded-lg p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/30 cursor-pointer"
                              aria-label="Remove item"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Subtotal Summary */}
                  <div className="rounded-2xl bg-slate-50 p-4 text-xs dark:bg-slate-800/60">
                    <div className="flex justify-between text-slate-600 dark:text-slate-300">
                      <span>Subtotal</span>
                      <span className="font-bold">₹{subtotal.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="mt-1.5 flex justify-between text-slate-600 dark:text-slate-300">
                      <span>Delivery (Free above ₹1,999)</span>
                      <span className="font-bold text-emerald-600">
                        {shippingFee === 0 ? 'FREE' : `₹${shippingFee}`}
                      </span>
                    </div>
                    <div className="mt-2.5 flex justify-between border-t border-slate-200 pt-2.5 text-sm font-black text-slate-900 dark:border-slate-700 dark:text-white">
                      <span>Total</span>
                      <span>₹{grandTotal.toLocaleString('en-IN')}</span>
                    </div>
                  </div>

                  {/* Checkout Form */}
                  <form onSubmit={handlePlaceOrder} className="space-y-3">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                      Delivery &amp; Order Details
                    </p>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Full Name"
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-slate-900 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                    />
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="Phone / WhatsApp Number"
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-slate-900 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                    />
                    <input
                      type="text"
                      required
                      value={deliveryCity}
                      onChange={(e) => setDeliveryCity(e.target.value)}
                      placeholder="Delivery City & Pincode"
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-slate-900 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                    />
                    <select
                      value={paymentPref}
                      onChange={(e) =>
                        setPaymentPref(e.target.value as 'UPI' | 'Card' | 'Cash on Delivery')
                      }
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-900 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                    >
                      <option value="UPI">Payment: UPI / GPay / PhonePe</option>
                      <option value="Card">Payment: Debit / Credit Card</option>
                      <option value="Cash on Delivery">Payment: Cash on Delivery</option>
                    </select>

                    <button
                      type="submit"
                      className="w-full rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 py-3 text-xs font-extrabold text-white shadow-lg shadow-orange-500/20 hover:brightness-105 cursor-pointer"
                    >
                      Place Order Request (₹{grandTotal.toLocaleString('en-IN')})
                    </button>

                    <a
                      href={buildWhatsAppOrderUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-500/50 bg-emerald-50 py-2.5 text-xs font-bold text-emerald-700 transition-colors hover:bg-emerald-100 dark:bg-emerald-950/40 dark:text-emerald-300"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Order via WhatsApp
                    </a>
                  </form>
                </div>
              )}
            </div>
          </aside>
        </div>
      )}

      <FinalCtaAndFooter onOpenDemo={() => setDemoModalOpen(true)} />
      <DemoModal
        isOpen={demoModalOpen}
        onClose={() => setDemoModalOpen(false)}
        defaultProgram="EduPye Store & Study Kits"
      />
    </div>
  );
};

export default EduPyeShopPage;
