export const products = [
  // Mobiles
  {
    id: "mob-1",
    name: "Apex Phone 15 Pro Max",
    category: "mobiles",
    brand: "Apex",
    price: 1199,
    originalPrice: 1299,
    rating: 4.9,
    reviewsCount: 328,
    isDeal: true,
    discountPercent: 8,
    description: "Forged in titanium with the ground-breaking A17 Bionic chip, customizable Action button, and the most powerful iPhone camera system ever.",
    specs: {
      Display: "6.7-inch Super Retina XDR OLED (120Hz)",
      Processor: "A17 Pro Bionic (3nm)",
      Camera: "48MP Main + 12MP Ultra Wide + 12MP 5x Telephoto",
      Battery: "4422 mAh with 30W Fast Charging",
      Storage: "256GB / 512GB / 1TB"
    },
    colors: ["Titanium Black", "Natural Titanium", "Deep Blue"],
    inStock: true,
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=800&q=80",
    featured: true
  },
  {
    id: "mob-2",
    name: "Galaxy Ultra S24 AI",
    category: "mobiles",
    brand: "Samsung",
    price: 1299,
    originalPrice: 1419,
    rating: 4.8,
    reviewsCount: 245,
    isDeal: true,
    discountPercent: 8,
    description: "Welcome to the era of mobile AI. With Galaxy S24 Ultra in your hands, unleash whole new levels of creativity, productivity and possibility.",
    specs: {
      Display: "6.8-inch Dynamic AMOLED 2X (120Hz, 2600 nits)",
      Processor: "Snapdragon 8 Gen 3 for Galaxy",
      Camera: "200MP Quad Camera System with 100x Space Zoom",
      Battery: "5000 mAh with 45W Charging & S-Pen Included",
      Storage: "512GB Titanium Frame"
    },
    colors: ["Titanium Gray", "Titanium Violet", "Titanium Yellow"],
    inStock: true,
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=800&q=80",
    featured: true
  },
  {
    id: "mob-3",
    name: "Pixel 8 Pro AI Edition",
    category: "mobiles",
    brand: "Google",
    price: 899,
    originalPrice: 999,
    rating: 4.7,
    reviewsCount: 189,
    isDeal: true,
    discountPercent: 10,
    description: "Meet Pixel 8 Pro, engineered by Google with Tensor G3 chip, pro-level camera tools, and AI-driven Magic Editor.",
    specs: {
      Display: "6.7-inch LTPO OLED (1-120Hz)",
      Processor: "Google Tensor G3",
      Camera: "50MP Wide + 48MP Ultra Wide + 48MP Telephoto",
      Battery: "5050 mAh with 30W Fast Charging",
      Storage: "128GB / 256GB"
    },
    colors: ["Bay Blue", "Obsidian Black", "Porcelain White"],
    inStock: true,
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=800&q=80",
    featured: false
  },
  {
    id: "mob-4",
    name: "OnePlus 12 Extreme 5G",
    category: "mobiles",
    brand: "OnePlus",
    price: 799,
    originalPrice: 899,
    rating: 4.6,
    reviewsCount: 142,
    isDeal: false,
    discountPercent: 11,
    description: "Smooth Beyond Belief. Powered by Snapdragon 8 Gen 3 and Trinity Engine with 4th Gen Hasselblad Camera System.",
    specs: {
      Display: "6.82-inch 2K 120Hz ProXDR Display",
      Processor: "Snapdragon 8 Gen 3",
      Camera: "50MP Sony LYT-808 + 64MP Periscope",
      Battery: "5400 mAh with 100W SUPERVOOC Charging",
      Storage: "256GB / 512GB"
    },
    colors: ["Emerald Green", "Silky Black"],
    inStock: true,
    image: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?auto=format&fit=crop&w=800&q=80",
    featured: false
  },

  // Laptops
  {
    id: "lap-1",
    name: "MacBook Pro 16 M3 Max",
    category: "laptops",
    brand: "Apple",
    price: 3499,
    originalPrice: 3899,
    rating: 4.95,
    reviewsCount: 512,
    isDeal: true,
    discountPercent: 10,
    description: "Mind-blowing M3 Max chip with 16-core CPU and 40-core GPU. Liquid Retina XDR display with up to 22 hours of battery life.",
    specs: {
      Display: "16.2-inch Liquid Retina XDR (120Hz ProMotion)",
      Processor: "Apple M3 Max (16-Core CPU, 40-Core GPU)",
      RAM: "48GB Unified Memory",
      Storage: "1TB Ultra-fast SSD",
      Battery: "Up to 22 Hours"
    },
    colors: ["Space Black", "Silver"],
    inStock: true,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80",
    featured: true
  },
  {
    id: "lap-2",
    name: "ROG Zephyrus G16 OLED",
    category: "laptops",
    brand: "ASUS",
    price: 2499,
    originalPrice: 2799,
    rating: 4.85,
    reviewsCount: 176,
    isDeal: true,
    discountPercent: 11,
    description: "Ultra-thin gaming powerhouse with 2.5K 240Hz ROG Nebula OLED display and Intel Core Ultra 9 with RTX 4080 graphics.",
    specs: {
      Display: "16-inch 2.5K 240Hz OLED 0.2ms",
      Processor: "Intel Core Ultra 9 185H",
      Graphics: "NVIDIA GeForce RTX 4080 12GB",
      RAM: "32GB LPDDR5X",
      Storage: "2TB PCIe 4.0 SSD"
    },
    colors: ["Eclipse Gray", "Platinum White"],
    inStock: true,
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=800&q=80",
    featured: true
  },
  {
    id: "lap-3",
    name: "Dell XPS 16 Touch AI",
    category: "laptops",
    brand: "Dell",
    price: 2199,
    originalPrice: 2399,
    rating: 4.75,
    reviewsCount: 118,
    isDeal: false,
    discountPercent: 8,
    description: "Crafted with machined aluminum and glass. Features 4K+ OLED touch screen and seamless glass touchpad with haptic feedback.",
    specs: {
      Display: "16.3-inch 4K+ OLED Touch 400 nits",
      Processor: "Intel Core Ultra 7 155H",
      Graphics: "NVIDIA GeForce RTX 4060 8GB",
      RAM: "32GB DDR5",
      Storage: "1TB NVMe SSD"
    },
    colors: ["Graphite", "Platinum"],
    inStock: true,
    image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=800&q=80",
    featured: false
  },

  // Gaming
  {
    id: "gam-1",
    name: "PlayStation 5 Pro Digital",
    category: "gaming",
    brand: "Sony",
    price: 699,
    originalPrice: 749,
    rating: 4.9,
    reviewsCount: 420,
    isDeal: true,
    discountPercent: 7,
    description: "PlayStation Spectral Super Resolution (PSSR), advanced ray tracing, and 60FPS high-fidelity graphics with 2TB high-speed SSD storage.",
    specs: {
      GPU: "Custom RDNA 3 16.7 TFLOPS",
      Storage: "2TB Custom High-Speed SSD",
      Audio: "Tempest 3D AudioTech",
      Output: "4K 120Hz & 8K Support"
    },
    colors: ["Matte White"],
    inStock: true,
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=800&q=80",
    featured: true
  },
  {
    id: "gam-2",
    name: "Steam Deck OLED 1TB",
    category: "gaming",
    brand: "Valve",
    price: 649,
    originalPrice: 699,
    rating: 4.92,
    reviewsCount: 310,
    isDeal: false,
    discountPercent: 7,
    description: "7.4-inch HDR OLED display, longer battery life, faster Wi-Fi 6E, and premium etched glass screen for gaming on the go.",
    specs: {
      Display: "7.4-inch 90Hz HDR OLED",
      APU: "6nm AMD APU",
      Storage: "1TB NVMe SSD",
      Battery: "50Wh (3-12 Hours Playtime)"
    },
    colors: ["Transparent Smoke", "Black"],
    inStock: true,
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80",
    featured: true
  },
  {
    id: "gam-3",
    name: "Xbox Series X Black Edition",
    category: "gaming",
    brand: "Microsoft",
    price: 499,
    originalPrice: 549,
    rating: 4.8,
    reviewsCount: 290,
    isDeal: true,
    discountPercent: 9,
    description: "The fastest, most powerful Xbox ever. Explore rich new worlds with 12 teraflops of raw graphic processing power.",
    specs: {
      GPU: "12 TFLOPS Custom RDNA 2",
      Storage: "1TB Custom NVMe SSD",
      Resolution: "True 4K Gaming up to 120 FPS"
    },
    colors: ["Carbon Black"],
    inStock: true,
    image: "https://images.unsplash.com/photo-1621259182978-fbf93132d53d?auto=format&fit=crop&w=800&q=80",
    featured: false
  },

  // Accessories
  {
    id: "acc-1",
    name: "Keychron Q1 Max Wireless Keyboard",
    category: "accessories",
    brand: "Keychron",
    price: 219,
    originalPrice: 249,
    rating: 4.88,
    reviewsCount: 94,
    isDeal: true,
    discountPercent: 12,
    description: "Full aluminum QMK/VIA wireless mechanical keyboard with double-gasket design and hot-swappable Jupiter Banana switches.",
    specs: {
      Body: "Full CNC Machined Aluminum",
      Connectivity: "2.4GHz / Bluetooth 5.1 / Type-C",
      Switches: "Gateron Jupiter Banana Hot-Swappable",
      Keycaps: "KSA Double-shot PBT"
    },
    colors: ["Carbon Black", "Shell White"],
    inStock: true,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80",
    featured: true
  },
  {
    id: "acc-2",
    name: "Logitech MX Master 3S Ergonomic",
    category: "accessories",
    brand: "Logitech",
    price: 99,
    originalPrice: 119,
    rating: 4.91,
    reviewsCount: 650,
    isDeal: true,
    discountPercent: 17,
    description: "An icon remastered. Quiet Clicks and 8K DPI tracking on glass, MagSpeed electromagnetic scrolling for ultimate precision.",
    specs: {
      Sensor: "8,000 DPI Darkfield Optical",
      Battery: "70 Days on Full Charge",
      Buttons: "7 Customizable Buttons",
      Scroll: "MagSpeed SmartShift Wheel"
    },
    colors: ["Graphite", "Pale Gray"],
    inStock: true,
    image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=800&q=80",
    featured: false
  },
  {
    id: "acc-3",
    name: "Anker MagGo 10,000mAh Power Bank",
    category: "accessories",
    brand: "Anker",
    price: 89,
    originalPrice: 99,
    rating: 4.79,
    reviewsCount: 160,
    isDeal: false,
    discountPercent: 10,
    description: "Qi2 certified 15W wireless fast charging with smart display kickstand and 27W bidirectional USB-C PD fast charge.",
    specs: {
      Capacity: "10,000 mAh",
      Wireless: "15W Qi2 Certified MagSafe Compatible",
      Display: "Smart LED Battery % Monitor",
      Ports: "USB-C In/Out 27W Max"
    },
    colors: ["Black", "Shell Blue"],
    inStock: true,
    image: "https://images.unsplash.com/photo-1609592424074-8c8ec3eb0b2f?auto=format&fit=crop&w=800&q=80",
    featured: false
  },

  // Audio
  {
    id: "aud-1",
    name: "Sony WH-1000XM5 ANC Headphones",
    category: "audio",
    brand: "Sony",
    price: 399,
    originalPrice: 449,
    rating: 4.93,
    reviewsCount: 880,
    isDeal: true,
    discountPercent: 11,
    description: "Industry-leading noise canceling with two processors and 8 microphones. Magnificent sound quality with 30-hour battery life.",
    specs: {
      NoiseCanceling: "Dual Processor Auto NC Optimizer",
      Driver: "30mm Precision Engine",
      Battery: "30 Hours with Quick Charge (3 min = 3 hrs)",
      Weight: "250g Ultra Lightweight"
    },
    colors: ["Silver", "Black", "Midnight Blue"],
    inStock: true,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
    featured: true
  },
  {
    id: "aud-2",
    name: "AirPods Max Spatial Audio",
    category: "audio",
    brand: "Apple",
    price: 549,
    originalPrice: 599,
    rating: 4.82,
    reviewsCount: 420,
    isDeal: false,
    discountPercent: 8,
    description: "The ultimate personal listening experience. High-fidelity audio with Active Noise Cancellation, Transparency mode, and Spatial Audio.",
    specs: {
      Driver: "Apple-designed dynamic driver",
      Audio: "Personalized Spatial Audio with dynamic head tracking",
      Chip: "Apple H1 headphone chip (each ear cup)",
      Battery: "20 hours listening time"
    },
    colors: ["Space Gray", "Silver", "Sky Blue"],
    inStock: true,
    image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=80",
    featured: false
  },
  {
    id: "aud-3",
    name: "Bose QuietComfort Ultra Earbuds",
    category: "audio",
    brand: "Bose",
    price: 299,
    originalPrice: 329,
    rating: 4.76,
    reviewsCount: 210,
    isDeal: true,
    discountPercent: 9,
    description: "World-class noise cancellation, breakthrough immersive spatial audio, and CustomTune technology for sound shaped to you.",
    specs: {
      NoiseCanceling: "CustomTune World-Class ANC",
      SpatialAudio: "Bose Immersive Audio Modes",
      Battery: "6 Hours + 18 Hours with Case",
      WaterResistance: "IPX4 Sweat Resistant"
    },
    colors: ["Black", "White Smoke"],
    inStock: true,
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80",
    featured: false
  }
];

export const categoryDetails = {
  mobiles: {
    title: "Smartphones & Mobiles",
    description: "Discover flagship smartphones powered by next-gen AI processors, stunning OLED displays, and pro-grade cameras.",
    icon: "Smartphone"
  },
  laptops: {
    title: "Laptops & Workstations",
    description: "Power your productivity and creative workflows with M3 Max, OLED 240Hz laptops, and ultrabooks.",
    icon: "Laptop"
  },
  gaming: {
    title: "Gaming Gear & Consoles",
    description: "Elevate your gameplay with PS5 Pro, OLED handhelds, 4K consoles, and enthusiast gaming rigs.",
    icon: "Gamepad2"
  },
  accessories: {
    title: "Tech Accessories",
    description: "Premium mechanical keyboards, 8K DPI ergonomic mice, Qi2 wireless chargers, and desk setup essentials.",
    icon: "Keyboard"
  },
  audio: {
    title: "Audio & Headphones",
    description: "Immerse yourself in audiophile acoustic quality, spatial 3D audio, and industry-leading noise cancellation.",
    icon: "Headphones"
  }
};
