export interface ServiceItem {
  id: string;
  name: string;
  category: "makeup" | "hair" | "skin" | "nails";
  description: string;
  image: string;
  price?: string;
  duration?: string;
}

export interface CourseModule {
  category: string;
  topics: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "bridal" | "party" | "makeup" | "hairstyle" | "academy" | "salon" | "before_after";
  image: string;
  subtitle?: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  serviceOrCourse: string;
  rating: number;
  comment: string;
  date: string;
}

export const SALON_INFO = {
  name: "TOUCH & GLOW SALON",
  shortName: "TOUCH & GLOW",
  tagline: "MAKEUP | HAIR | NAILS | SKIN",
  slogan: "Learn. Practice. Glow.",
  heroHeadline: "Become a Confident Makeup Artist.",
  heroSubheadline: "Professional Makeup, Hair, Beauty & Personal Grooming Services — All Under One Roof.",
  mission: "Make You Look Beautiful. Make You Feel Confident.",
  phone: "8149712174",
  formattedPhone: "+91 8149712174",
  whatsappNumber: "918149712174",
  whatsappDefaultMessage: "Hello Touch & Glow Salon, I would like to enquire about your services/course and would like to know the available slots.",
  email: "contact@touchandglowsalon.com",
  address: "D4, 1st Floor, Savitri Shopping Complex, Kale Colony, Sasane Nagar, Hadapsar, Pune, M.H. – 411028",
  city: "Pune",
  area: "Hadapsar, Sasane Nagar",
  pincode: "411028",
  googleMapsUrl: "https://maps.google.com/?q=Savitri+Shopping+Complex+Hadapsar+Pune+411028",
  mapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.829158330752!2d73.9281!3d18.4872!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2ea5379b32c69%3A0xb308d71239bf094!2sHadapsar%2C%20Pune%2C%20Maharashtra%20411028!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
  openingHours: "Mon - Sun: 10:00 AM - 8:00 PM",
  academyHours: "Class Timing: 11:00 AM - 2:00 PM",
  socialLinks: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    youtube: "https://youtube.com",
  }
};

export const MASTERCLASS_INFO = {
  title: "1 MONTH MAKEUP MASTERCLASS",
  subtitle: "Basic to Advance — Including Hairstyle",
  badge: "LIMITED SEATS - BOOK YOUR SEAT NOW!",
  duration: "1 Month",
  timing: "11 AM TO 2 PM",
  certificate: "Provided",
  whatYouWillLearn: [
    "Skin Knowledge & Pre-Makeup Skincare",
    "Product Knowledge & Tool Selection",
    "Corrective Makeup Techniques",
    "Base, Concealing & Highlighting",
    "Eye Makeup (Day, Evening & Party)",
    "Different Eyeliner Techniques",
    "Smokey Eye & Cut Crease Masterclass",
    "Blush, Contouring & Face Shaping",
    "Lip Colors & Perfect Lip Techniques",
    "HD Makeup, Airbrush & Water Makeup",
    "Bridal Makeup (Traditional & Modern)",
    "Saree Draping & Dupatta Setting",
    "Hairstyle — Basic to Advance",
    "Client Handling & Portfolio Building"
  ],
  hairstyleTraining: [
    "Open Hair Styles",
    "Braid Styles",
    "Bun Styles",
    "Puff Styles",
    "Bridal Hairstyles"
  ],
  whoCanJoin: [
    "Beginners who want to start from scratch",
    "Makeup Enthusiasts looking to refine their skills",
    "Aspiring Makeup Artists who want a certified career",
    "Anyone who wants to build a successful career in beauty & makeup"
  ],
  whyLearnFeatures: [
    {
      title: "PRACTICAL TRAINING",
      description: "Hands-on daily practical learning designed around real-world client requirements.",
      icon: "Sparkles"
    },
    {
      title: "PERSONAL GUIDANCE",
      description: "Individual attention, step-by-step correction, and expert mentorship.",
      icon: "UserCheck"
    },
    {
      title: "PRODUCT KNOWLEDGE",
      description: "In-depth understanding of high-end cosmetics, shade matching, and brush work.",
      icon: "PackageCheck"
    },
    {
      title: "LIFETIME SUPPORT",
      description: "Continue receiving guidance, career advice, and updates beyond course completion.",
      icon: "Award"
    }
  ],
  courseVisualCategories: [
    {
      title: "PARTY LOOK",
      tag: "Glamour & Night Makeup",
      image: "/images/party_look.jpg",
      description: "Sultry smokey eyes, winged liner, contouring & radiant night party looks."
    },
    {
      title: "HAIRSTYLE",
      tag: "Basic to Advance Styling",
      image: "/images/hairstyle_look.jpg",
      description: "Intricate bridal updos, braids, puffs, flowers & open hair extensions."
    },
    {
      title: "BRIDAL LOOK",
      tag: "Regal HD & Airbrush",
      image: "/images/bridal_look.jpg",
      description: "Traditional Indian bridal, engagement, reception & high-definition finish."
    },
    {
      title: "ADVANCED LOOK",
      tag: "Cut Crease & Editorial",
      image: "/images/advanced_look.jpg",
      description: "Advanced cut-crease, color correction, water makeup & editorial techniques."
    }
  ]
};

export const SALON_SERVICES: ServiceItem[] = [
  // Makeup Category
  {
    id: "bridal-makeup",
    name: "Bridal Makeup",
    category: "makeup",
    description: "Full traditional or contemporary HD Indian bridal look with saree/dupatta draping and hair styling.",
    image: "/images/bridal_look.jpg",
    price: "Custom Package"
  },
  {
    id: "party-makeup",
    name: "Party Makeup",
    category: "makeup",
    description: "Glamorous party & event makeup customized for evening functions, sangeet, and cocktails.",
    image: "/images/party_look.jpg",
    price: "Starting from ₹2,500"
  },
  {
    id: "engagement-makeup",
    name: "Engagement Makeup",
    category: "makeup",
    description: "Soft glam and elegant HD makeup tailored for engagement, roka, and ring ceremonies.",
    image: "/images/advanced_look.jpg",
    price: "Custom Package"
  },
  {
    id: "hd-makeup",
    name: "HD Makeup",
    category: "makeup",
    description: "High-definition camera-ready seamless makeup that hides imperfections under bright lights.",
    image: "/images/hero.jpg",
    price: "Starting from ₹3,500"
  },
  {
    id: "airbrush-makeup",
    name: "Airbrush Makeup",
    category: "makeup",
    description: "Ultra lightweight, smudge-proof airbrush base for long-lasting flawless radiant finish.",
    image: "/images/advanced_look.jpg",
    price: "Starting from ₹5,000"
  },
  {
    id: "corrective-makeup",
    name: "Corrective & Evening Makeup",
    category: "makeup",
    description: "Specialized color correction, pigmentation concealing, and night look sculpting.",
    image: "/images/party_look.jpg",
    price: "Starting from ₹2,000"
  },

  // Hair Category
  {
    id: "bridal-hairstyles",
    name: "Bridal Hairstyles",
    category: "hair",
    description: "Elaborate bridal buns, floral braids, crown braids, and traditional head accessory setting.",
    image: "/images/hairstyle_look.jpg",
    price: "Included in Bridal"
  },
  {
    id: "open-hair-styles",
    name: "Open Hair Styles",
    category: "hair",
    description: "Hollywood waves, soft curls, beach waves, and blow-dry volume styling.",
    image: "/images/hero.jpg",
    price: "Starting from ₹1,200"
  },
  {
    id: "bun-braid-styles",
    name: "Bun, Braid & Puff Styles",
    category: "hair",
    description: "Messy buns, sleek buns, French braids, fishtail braids, and dramatic puff elevations.",
    image: "/images/hairstyle_look.jpg",
    price: "Starting from ₹1,500"
  },

  // Skin Category
  {
    id: "pre-makeup-skincare",
    name: "Pre-Makeup Skincare & Preparation",
    category: "skin",
    description: "Hydrating skin prep, pore minimizing treatment, and primer lock for flawless makeup adherence.",
    image: "/images/skincare_nails.jpg",
    price: "Starting from ₹1,000"
  },
  {
    id: "facial-skin-care",
    name: "Facials & Deep Clean Beauty Treatments",
    category: "skin",
    description: "Gold glow facials, skin tightening, detan rituals, and deep moisturizing treatments.",
    image: "/images/skincare_nails.jpg",
    price: "Starting from ₹1,800"
  },

  // Nails Category
  {
    id: "nail-care-styling",
    name: "Nail Care & Extensions",
    category: "nails",
    description: "Gel polish, acrylic extensions, gold foil nail art, French tips, and bridal nail care.",
    image: "/images/skincare_nails.jpg",
    price: "Starting from ₹1,500"
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    title: "Regal Indian Bridal Makeup",
    category: "bridal",
    image: "/images/bridal_look.jpg",
    subtitle: "HD Bridal Makeup & Dupatta Setting"
  },
  {
    id: "g2",
    title: "Sultry Evening Party Look",
    category: "party",
    image: "/images/party_look.jpg",
    subtitle: "Smokey Eye & Radiant Highlight"
  },
  {
    id: "g3",
    title: "Intricate Bridal Hair Bun with Flowers",
    category: "hairstyle",
    image: "/images/hairstyle_look.jpg",
    subtitle: "Traditional Floral Braided Updo"
  },
  {
    id: "g4",
    title: "Advanced Cut-Crease Masterclass",
    category: "academy",
    image: "/images/advanced_look.jpg",
    subtitle: "Student Masterclass Demonstration"
  },
  {
    id: "g5",
    title: "Touch & Glow Luxury Studio",
    category: "salon",
    image: "/images/salon_interior.jpg",
    subtitle: "Hadapsar Pune Branch Vanity Setup"
  },
  {
    id: "g6",
    title: "Hands-on Student Practical Session",
    category: "academy",
    image: "/images/academy_training.jpg",
    subtitle: "1 Month Makeup Academy Practice"
  },
  {
    id: "g7",
    title: "Glowing Skin Prep & Nail Art",
    category: "makeup",
    image: "/images/skincare_nails.jpg",
    subtitle: "Hydration Ritual & Gold Foil Nails"
  },
  {
    id: "g8",
    title: "Professional Makeup Artist at Work",
    category: "salon",
    image: "/images/hero.jpg",
    subtitle: "Senior Artist Consultation"
  }
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t1",
    name: "Pooja Sharma",
    role: "Bridal Client",
    serviceOrCourse: "HD Bridal Makeup Package",
    rating: 5,
    comment: "Touch & Glow made me feel like an absolute queen on my wedding day! The HD makeup was lightweight, natural yet regal, and stayed intact throughout the evening. Highly recommended for brides in Pune!",
    date: "July 2026"
  },
  {
    id: "t2",
    name: "Sneha Kulkarni",
    role: "Academy Graduate",
    serviceOrCourse: "1 Month Makeup Masterclass",
    rating: 5,
    comment: "Joining the 1-Month Makeup Class was the best decision of my career! The trainer explained skin knowledge, product selection, cut crease, and hairstyle from basic to advance. I am now confidently taking freelance clients!",
    date: "August 2026"
  },
  {
    id: "t3",
    name: "Ananya Deshmukh",
    role: "Party Makeup Client",
    serviceOrCourse: "Evening Party & Hairstyling",
    rating: 5,
    comment: "Flawless party makeup and beautiful hairstyle for my sister's sangeet. Everyone complemented my eye makeup! The studio environment in Hadapsar is super clean and luxurious.",
    date: "June 2026"
  },
  {
    id: "t4",
    name: "Ritu Pawar",
    role: "Academy Graduate",
    serviceOrCourse: "1 Month Makeup Masterclass",
    rating: 5,
    comment: "The personal guidance during practice sessions gave me tremendous confidence. We were taught real practical techniques including saree draping and dupatta setting. Worth every rupee!",
    date: "May 2026"
  }
];

export const ACADEMY_CURRICULUM: CourseModule[] = [
  {
    category: "Foundation & Prep",
    topics: [
      "Skin type analysis & Pre-makeup skincare",
      "Sanitization, hygienic brush care & tool setup",
      "Cosmetic product science & shade matching",
      "Under-eye color correction, concealing & base work"
    ]
  },
  {
    category: "Eye Makeup Mastery",
    topics: [
      "Classic day eye makeup & soft blending",
      "Glamorous evening & party eye looks",
      "Winged, graphic & soft eyeliner techniques",
      "Intense Smokey eye masterclass",
      "Precision Cut-crease & halo eye techniques"
    ]
  },
  {
    category: "Face Sculpting & Lips",
    topics: [
      "Cream & powder contouring",
      "Highlighter placement for camera flash",
      "Blush application for different face shapes",
      "Lip lining, shaping & matte/glossy lipstick techniques"
    ]
  },
  {
    category: "Advanced Professional Techniques",
    topics: [
      "HD (High Definition) makeup setup",
      "Airbrush foundation application & maintenance",
      "Waterproof & sweatproof makeup sealing",
      "Traditional Indian Bridal & modern reception looks"
    ]
  },
  {
    category: "Hair Styling (Basic to Advance)",
    topics: [
      "Blow dry, tongs & straightener usage",
      "Open hair Hollywood waves & beach curls",
      "Front puff elevation & crown setting",
      "Intricate French & fishtail braid styles",
      "Classic & modern textured bridal buns",
      "Fresh flower & jewelry accessory placement"
    ]
  },
  {
    category: "Draping & Career Launch",
    topics: [
      "Saree draping (Nauvari, Gujarati, South Indian & Modern)",
      "Dupatta pinning & head veil setting",
      "Social media portfolio creation & pricing guidance",
      "Official Certification ceremony"
    ]
  }
];
