export const categories = [
  {
    id: "cat-1",
    name: "Mirrorless Cameras",
    slug: "mirrorless-cameras",
    description: "Compact bodies packed with full-frame power and cutting-edge autofocus systems.",
    image_url: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "cat-2",
    name: "Professional Lenses",
    slug: "professional-lenses",
    description: "Prime and zoom optics designed to capture ultra-sharp details with dreamy bokeh.",
    image_url: "https://images.unsplash.com/photo-1617005082133-548c4dd27f35?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "cat-3",
    name: "Cinema & Video",
    slug: "cinema-and-video",
    description: "High-dynamic range tools tailored for filmmakers and dynamic content creators.",
    image_url: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "cat-4",
    name: "Gimbals & Support",
    slug: "gimbals-and-support",
    description: "Advanced stabilization rigs and carbon tripods for cinematic fluidity.",
    image_url: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?q=80&w=600&auto=format&fit=crop"
  }
];

export const brands = [
  {
    id: "brand-1",
    name: "Sony",
    slug: "sony",
    description: "Industry leaders in mirrorless autofocus technology and stacked sensors.",
    logo_url: "Sony"
  },
  {
    id: "brand-2",
    name: "Canon",
    slug: "canon",
    description: "Renowned for legendary color science and ultra-fast RF glass.",
    logo_url: "Canon"
  },
  {
    id: "brand-3",
    name: "Fujifilm",
    slug: "fujifilm",
    description: "Tactile retro dials combined with exquisite film simulation profiles.",
    logo_url: "Fujifilm"
  },
  {
    id: "brand-4",
    name: "Leica",
    slug: "leica",
    description: "Pure craftsmanship and signature aesthetics for fine-art photography.",
    logo_url: "Leica"
  },
  {
    id: "brand-5",
    name: "DJI",
    slug: "dji",
    description: "Pioneering aerial drone footage and smart three-axis camera stabilizers.",
    logo_url: "DJI"
  }
];

export const products = [
  {
    id: "prod-1",
    name: "Sony Alpha 7R V Mirrorless Camera",
    slug: "sony-a7r-v",
    description: "The Alpha 7R V features a ground-breaking AI processing unit dedicated to subject recognition, an ultra-high resolution 61.0 MP back-illuminated Exmor R CMOS sensor, and next-generation 8K video capture capabilities. Built for absolute resolution and smart workflow integration.",
    price: 3898.00,
    discount_price: 3598.00,
    stock: 8,
    images: [
      "https://images.unsplash.com/photo-1510127034890-ba27508e9f1c?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1607462109225-6b64ae2dd3cb?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1495707902641-75cac588d2e9?q=80&w=800&auto=format&fit=crop"
    ],
    specifications: {
      "Sensor": "61.0MP Full-Frame Exmor R BSI CMOS Sensor",
      "Processor": "BIONZ XR Image Processor & AI Processing Unit",
      "Autofocus": "693-Point Phase-Detection AF System",
      "Video": "8K 24p, 4K 60p, 10-Bit Video Depth",
      "Stabilization": "5-Axis In-Body Image Stabilization (8 Stops)",
      "ISO Range": "100-32000 (Expands to 50-102400)",
      "Battery Life": "Approx. 530 shots per charge"
    },
    category_id: "cat-1",
    brand_id: "brand-1",
    is_featured: true,
    is_flash_sale: false,
    is_new_arrival: false,
    rating: 4.85,
    sales_count: 42,
    created_at: "2026-06-01T00:00:00Z"
  },
  {
    id: "prod-2",
    name: "Canon EOS R5 C Cinema Camera",
    slug: "canon-eos-r5c",
    description: "For the hybrid shooter who refuses to compromise. The EOS R5 C features a dedicated switch to boot either into standard high-resolution Canon photography, or the standard Cinema EOS operating system. Features an internal cooling fan for unlimited 8K60p video recording.",
    price: 4299.00,
    discount_price: 3999.00,
    stock: 5,
    images: [
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?q=80&w=800&auto=format&fit=crop"
    ],
    specifications: {
      "Sensor": "45.0MP Full-Frame CMOS Sensor",
      "Processor": "DIGIC X Image Processor",
      "Video": "8K 60p Cinema RAW Light Recording",
      "Cooling": "Internal Active Cooling Fan",
      "Autofocus": "Dual Pixel CMOS AF II with Eye Detection",
      "Lens Mount": "Canon RF Mount",
      "Card Slots": "1x CFexpress Type B, 1x SD UHS-II"
    },
    category_id: "cat-3",
    brand_id: "brand-2",
    is_featured: false,
    is_flash_sale: true,
    is_new_arrival: false,
    rating: 4.90,
    sales_count: 28,
    created_at: "2026-06-15T00:00:00Z"
  },
  {
    id: "prod-3",
    name: "Leica M11 Rangefinder Camera",
    slug: "leica-m11",
    description: "The Leica M11 redefines digital rangefinder photography. Combining iconic design aesthetics with a new triple-resolution sensor (60/36/18 MP), an internal 64GB storage, and a signature high-transparency viewfinder for a direct connection to your subject.",
    price: 8995.00,
    discount_price: null,
    stock: 2,
    images: [
      "https://images.unsplash.com/photo-1564466809058-bf4114d55352?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=800&auto=format&fit=crop"
    ],
    specifications: {
      "Sensor": "60MP Full-Frame BSI CMOS Sensor with Triple Resolution",
      "Viewfinder": "Large, Bright Line Rangefinder with Automatic Parallax Compensation",
      "Storage": "64GB Internal Memory + SDXC UHS-II Slot",
      "Connectivity": "Made for iPhone and iPad certified",
      "Weight": "530g (with battery)",
      "Body Material": "All-metal die-cast magnesium/aluminum"
    },
    category_id: "cat-1",
    brand_id: "brand-4",
    is_featured: true,
    is_flash_sale: false,
    is_new_arrival: true,
    rating: 4.95,
    sales_count: 12,
    created_at: "2026-07-01T00:00:00Z"
  },
  {
    id: "prod-4",
    name: "Fujifilm X-T5 Mirrorless Camera",
    slug: "fujifilm-x-t5",
    description: "Designed for classic photography enthusiasts. The X-T5 features tactile physical dials for shutter speed, ISO, and exposure compensation. Anchored by the state-of-the-art 40.2MP X-Trans 5 HR APS-C sensor in a compact, weather-sealed body.",
    price: 1699.00,
    discount_price: 1599.00,
    stock: 12,
    images: [
      "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1607462109225-6b64ae2dd3cb?q=80&w=800&auto=format&fit=crop"
    ],
    specifications: {
      "Sensor": "40.2MP X-Trans CMOS 5 HR Sensor",
      "Processor": "X-Processor 5 Engine",
      "Stabilization": "7-Stop In-Body Image Stabilization (IBIS)",
      "Autofocus": "AI-based Deep Learning Subject Detection AF",
      "Film Simulations": "19 Film Simulation modes, including Nostalgic Neg.",
      "Shutter Speed": "Up to 1/180,000s electronic shutter"
    },
    category_id: "cat-1",
    brand_id: "brand-3",
    is_featured: false,
    is_flash_sale: false,
    is_new_arrival: true,
    rating: 4.78,
    sales_count: 55,
    created_at: "2026-06-28T00:00:00Z"
  },
  {
    id: "prod-5",
    name: "Sony FE 24-70mm f/2.8 GM II Lens",
    slug: "sony-2470-gm2",
    description: "The ultimate standard zoom lens. Redesigned from the ground up, the FE 24-70mm f/2.8 GM II is smaller, lighter, and sharper than its predecessor. Four XD Linear Motors provide silent, high-speed autofocus ideal for both videographers and photojournalists.",
    price: 2298.00,
    discount_price: null,
    stock: 15,
    images: [
      "https://images.unsplash.com/photo-1617005082133-548c4dd27f35?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=800&auto=format&fit=crop"
    ],
    specifications: {
      "Aperture Range": "f/2.8 to f/22",
      "Optical Design": "22 Elements in 15 Groups (2 XA Elements)",
      "Aperture Blades": "11-Blade Circular Aperture",
      "Min Focus Distance": "8.3 inches (0.21m)",
      "Filter Size": "82mm",
      "Weight": "695g (22% lighter than v1)"
    },
    category_id: "cat-2",
    brand_id: "brand-1",
    is_featured: true,
    is_flash_sale: false,
    is_new_arrival: false,
    rating: 4.89,
    sales_count: 89,
    created_at: "2026-05-10T00:00:00Z"
  },
  {
    id: "prod-6",
    name: "Canon RF 85mm f/1.2 L USM",
    slug: "canon-rf-85-12",
    description: "The portrait photographer's dream. Combining a classic portrait focal length with a bright f/1.2 maximum aperture, this L-series lens features Blue Spectrum Refractive Optics to completely eliminate chromatic aberrations, yielding breathtaking contrast and edge-to-edge sharpness.",
    price: 2799.00,
    discount_price: 2599.00,
    stock: 4,
    images: [
      "https://images.unsplash.com/photo-1607462109225-6b64ae2dd3cb?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1617005082133-548c4dd27f35?q=80&w=800&auto=format&fit=crop"
    ],
    specifications: {
      "Aperture Range": "f/1.2 to f/16",
      "Optics": "Blue Spectrum Refractive (BR) Optics, UD Element",
      "Coating": "Air Sphere Coating (ASC) to reduce flare",
      "Motor": "Ring-Type Ultrasonic Motor (USM) AF system",
      "Lens Ring": "Customizable Control Ring on lens barrel",
      "Filter Size": "82mm"
    },
    category_id: "cat-2",
    brand_id: "brand-2",
    is_featured: false,
    is_flash_sale: false,
    is_new_arrival: true,
    rating: 4.97,
    sales_count: 19,
    created_at: "2026-07-02T00:00:00Z"
  },
  {
    id: "prod-7",
    name: "DJI RS 4 Pro Gimbal Stabilizer",
    slug: "dji-rs-4-pro",
    description: "The DJI RS 4 Pro single-handed stabilizer integrates seamlessly with DJI Focus Pro motors and transmission systems. Engineered with carbon fiber axis arms, a 4.5kg payload capacity, and 4th-gen stabilization algorithms for next-level dynamic filming.",
    price: 869.00,
    discount_price: 799.00,
    stock: 9,
    images: [
      "https://images.unsplash.com/photo-1473968512647-3e447244af8f?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1504222490345-c075b6008014?q=80&w=800&auto=format&fit=crop"
    ],
    specifications: {
      "Tested Payload": "10 lbs (4.5 kg)",
      "Battery": "BG30 Grip - Up to 13 Hours runtime",
      "Screen": "1.8 inch OLED Color Touchscreen",
      "Connections": "Bluetooth 5.1 & USB-C ports",
      "Weight": "Approx. 2.7 lbs (1.24 kg)",
      "Material": "Carbon Fiber axis arms"
    },
    category_id: "cat-4",
    brand_id: "brand-5",
    is_featured: false,
    is_flash_sale: true,
    is_new_arrival: false,
    rating: 4.70,
    sales_count: 67,
    created_at: "2026-05-20T00:00:00Z"
  }
];

export const reviews = [
  {
    id: "rev-1",
    product_id: "prod-1",
    user_id: "usr-mock-1",
    user_name: "Alexander K.",
    rating: 5,
    comment: "This camera is an absolute beast for commercial fashion shots. The autofocus tracks eyes with uncanny precision, even in high-contrast backlight scenarios. The 61MP files are crisp and offer massive cropping flexibility.",
    created_at: "2026-06-10T14:30:00Z"
  },
  {
    id: "rev-2",
    product_id: "prod-1",
    user_id: "usr-mock-2",
    user_name: "Sarah Jenkins",
    rating: 4,
    comment: "Stunning resolution! The file sizes are huge so make sure you have fast cards and a capable workstation. Battery life is solid. Highly recommended for studio and landscape photography.",
    created_at: "2026-06-18T09:15:00Z"
  },
  {
    id: "rev-3",
    product_id: "prod-3",
    user_id: "usr-mock-3",
    user_name: "Jean-Pierre",
    rating: 5,
    comment: "Unmatched craftsmanship. The dynamic range at ISO 64 is exceptional. It captures the true soul of street scenes. Truly an heirloom item.",
    created_at: "2026-07-03T18:45:00Z"
  }
];

export const blogs = [
  {
    id: "blog-1",
    title: "5 Essential Composition Techniques for Cinematic Street Photography",
    slug: "composition-techniques-street-photography",
    summary: "Elevate your street snaps into cinema stills. Explore how to master shadows, sub-framing, lead lines, and the golden hour.",
    content: `Street photography is about capturing raw, unposed human stories in public settings. But to elevate a simple snapshot into a cinematic still, you must intentionally apply geometric structure and dramatic lighting. Here are 5 essential composition techniques that will transform your frames:

### 1. Frame Within a Frame (Sub-Framing)
Look for doorways, archways, vehicle windows, or tree branches to frame your main subject. This guides the viewer's eyes directly to the point of interest and adds layered depth to your scene.

### 2. Leverage Strong Chiaroscuro (Light & Shadows)
Cinematic photos rely heavily on contrast. Position yourself where harsh light meets deep shadows (such as alleyways during mid-afternoon). Wait for a subject to step into the sliver of light—this creates an instant spotlight effect.

### 3. Lead the Eye with Vanishing Lines
Use train tracks, building facades, or street curbings as leading lines. Align them so they converge towards a central figure walking in the background.

### 4. Shooters Low, Angles High
Vary your perspective. Bending down low near puddles or shooting down from pedestrian bridges creates a grander, cinematic perspective of the urban landscape.

### 5. Color Grading (The Teal & Orange Contrast)
In post-production, dial in a cohesive palette. Shift shadows slightly towards cool greens/teals and warm highlights towards orange. This mimics classic celluloid movie stocks.`,
    image_url: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=800&auto=format&fit=crop",
    author: "Elena Rostova",
    date: "June 24, 2026",
    read_time: "5 min read"
  },
  {
    id: "blog-2",
    title: "Mirrorless vs. Cinema Cameras: Choosing Your Next Filmmaking Workhorse",
    slug: "mirrorless-vs-cinema-cameras-filmmaking",
    summary: "Struggling to choose between a hybrid mirrorless camera and a dedicated cinema camera? We break down cooling, codecs, and inputs.",
    content: `For decades, the line between photographic tools and motion picture rigs was crystal clear. Today, that boundary has dissolved. Hybrid mirrorless cameras like the Sony a7R V or Fujifilm X-T5 shoot breathtaking video, while modular cinema cameras like the Canon EOS R5 C enter similar budget categories.

Here is how to determine which workflow suits your production needs:

### Internal Cooling & Reliability
Mirrorless bodies are sealed for weather protection, meaning they trap heat. If you shoot long-form live events, interviews, or continuous 4K/8K segments, thermal throttling will shut your camera down. Cinema cameras feature internal active fans that pump heat out, ensuring continuous operation in extreme climates.

### Audio & Input Ports
Professional sound is 50% of the cinema experience. Cinema rigs come standard with dual XLR audio jacks, BNC Timecode sync, and full-size HDMI/SDI outputs. Hybrid mirrorless systems rely on fragile 3.5mm microphone inputs, often requiring bulky external pre-amp adapters.

### Compression Codecs & RAW Recording
Cinema cameras record RAW files natively (e.g. Cinema RAW Light, ProRes RAW) directly to fast CFexpress cards, retaining maximum color grade headroom. Mirrorless cameras often compress video to H.264 or H.265 profiles, which are harder on computer processors during editing.

### The Verdict
- **Choose Hybrid Mirrorless** if you run solo, travel light, and shoot an equal split of high-resolution stills and promotional short clips.
- **Choose Cinema Rigs** if you shoot feature content, operate on multi-camera sound stages, and need absolute reliability without overheat shutdowns.`,
    image_url: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=800&auto=format&fit=crop",
    author: "Marcus Vance",
    date: "July 01, 2026",
    read_time: "8 min read"
  }
];

export const faqs = [
  {
    question: "Do you ship worldwide?",
    answer: "LensLux is a simulated university project, but in a real-world scenario, we would provide secured and fully insured shipping globally via DHL and FedEx. For simulation purposes, checkout supports JNE, TIKI, and POS courier services within Indonesia."
  },
  {
    question: "Can I pay using a real credit card?",
    answer: "No. This website is a simulation dashboard. All checkout purchases are mock-processed immediately using QRIS, Virtual Accounts, or Cash On Delivery simulators. No real money will ever leave your account."
  },
  {
    question: "What is your warranty policy?",
    answer: "All items listed represent professional gear. In standard operations, products come with a 2-Year International Manufacturer Warranty + 1 Year LensLux Care protection plan cover."
  },
  {
    question: "How do I access the Admin Dashboard?",
    answer: "You can easily access the Admin Dashboard by clicking the 'Admin Panel' button in the navigation bar. You can manage products, categories, brands, orders, and view mock sales analytics."
  }
];
