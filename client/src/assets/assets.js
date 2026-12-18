import heroBg from "./images/hero-section-background.png";
import logoImg from "./images/logo.svg";
import userProfile from "./profile.jpg";
import authCubesImg from "./images/auth-bg.png";


// Category Images
import accessories from "./images/accessories.png";
import electronics from "./images/electronics.png";
import fashion from "./images/fashion.png";
import fitness from "./images/fitness.png";
import home from "./images/home-living.png";

// category bannerImage
import accessoriesBg from "./images/home-living.png";
import electronicsBg from "./images/home-living.png";
import fashionBg from "./images/home-living.png";
import homeBg from "./images/home-living.png";
import fitnessBg from "./images/home-living.png";


// Featured Products Images
import prod1 from "./images/product-1.png";
import prod2 from "./images/product-2.png";
import prod3 from "./images/product-3.png";
import prod4 from "./images/product-4.png";
import prod5 from "./images/product-5.png";
import prod6 from "./images/product-6.png";
import prod7 from "./images/product-7.png";
import prod8 from "./images/product-8.png";




export const authData = {
  image: authCubesImg,
  quote:
    "“Premium quality, unbeatable prices - everything you love, all in one place.”",
  authorName: "PrebuiltUI Team",
  authorEmail: "contact@prebuiltui.com",
};


export const brandInfo = {
  logo: logoImg,
  name: "design",
  badgeText: "dn",
  tagline:
    "Discover premium products at unbeatable prices curated for quality, comfort and style.",
  copyright: "© 2026 PrebuiltUI. All rights reserved.",
};

export const promoBanner = {
  text: "Claim 10% off on orders with code SAVE10 - Limited time only!",
  promoCode: "SAVE10",
  buttonText: "Claim Deal",
  isActive: true,
};

export const navLinks = [
  { id: "home", label: "Home", path: "/" },
  { id: "shop", label: "Shop", path: "/shop" },
  { id: "categories", label: "Categories", path: "/categories" },
  { id: "deals", label: "Deals", path: "/deals" },
];

export const heroData = {
  title: "Big Deals.\nBigger Savings.",
  subtitle:
    "Discover premium products at unbeatable prices curated for quality, comfort and style.",
  primaryBtn: "Get Started",
  secondaryBtn: "See Demo",
  image: heroBg,
};

export const categories = [
  {
    id: "electronics",
    name: "Electronics",
    description: "Latest tech essentials",
    image: electronics,
    bannerImage: electronicsBg,
  },
  {
    id: "fashion",
    name: "Fashion",
    description: "Style that defines you",
    image: fashion,
    bannerImage: fashionBg,
  },
  {
    id: "home-living",
    name: "Home & Living",
    description: "Comfort meets design",
    image: home,
    bannerImage: homeBg,
  },
  {
    id: "fitness",
    name: "Fitness",
    description: "Gear for your best self",
    image: fitness,
    bannerImage: fitnessBg,
  },
  {
    id: "accessories",
    name: "Accessories",
    description: "Small things that matter",
    image: accessories,
    bannerImage: accessoriesBg,
  },
];

export const featuredProducts = [
  {
    id: "prod-1",
    name: "Smart Fitness Watch",
    category: "electronics",
    price: 149.0,
    originalPrice: 199.0,
    rating: 4.7,
    reviewsCount: 328,
    badge: "25% OFF",
    image: prod1,
  },
  {
    id: "prod-2",
    name: "Noise Cancelling Headphones",
    category: "electronics",
    price: 229.0,
    originalPrice: 299.0,
    rating: 4.9,
    reviewsCount: 512,
    badge: "Trending",
    image: prod2,
  },
  {
    id: "prod-3",
    name: "Wireless Game Controller",
    category: "electronics",
    price: 49.0,
    originalPrice: 69.0,
    rating: 4.5,
    reviewsCount: 214,
    badge: null,
    image: prod3,
  },
  {
    id: "prod-4",
    name: "Classic Cotton Crew T-Shirt",
    category: "fashion",
    price: 29.0,
    originalPrice: 39.0,
    rating: 4.6,
    reviewsCount: 184,
    badge: null,
    image: prod4,
  },
  {
    id: "prod-5",
    name: "Minimalist Running Sneakers",
    category: "fitness",
    price: 119.0,
    originalPrice: 159.0,
    rating: 4.8,
    reviewsCount: 276,
    badge: null,
    image: prod5,
  },
  {
    id: "prod-6",
    name: "Polarized Aviator Sunglasses",
    category: "accessories",
    price: 89.0,
    originalPrice: 120.0,
    rating: 4.7,
    reviewsCount: 145,
    badge: null,
    image: prod6,
  },
  {
    id: "prod-7",
    name: "Slim Laptop Messenger Bag",
    category: "accessories",
    price: 59.0,
    originalPrice: 79.0,
    rating: 4.4,
    reviewsCount: 189,
    badge: null,
    image: prod7,
  },
  {
    id: "prod-8",
    name: "Modern Upholstered Bed",
    category: "home-living",
    price: 749.0,
    originalPrice: 899.0,
    rating: 4.6,
    reviewsCount: 92,
    badge: null,
    image: prod8,
  },
];


export const features = [
  {
    id: "quality",
    title: "Premium Quality",
    description:
      "Only top-tier trusted brands ensuring durability and performance.",
    icon: "trophy",
  },
  {
    id: "delivery",
    title: "Fast Delivery",
    description: "All orders processed quickly and shipped within 24 hours.",
    icon: "truck",
  },
  {
    id: "payments",
    title: "Secure Payments",
    description: "Fully encrypted checkout transactions and accurate billing.",
    icon: "shield",
  },
  {
    id: "returns",
    title: "Easy Returns",
    description: "Simple seven-day return policy with no complications.",
    icon: "refresh",
  },
];

export const testimonials = [
  {
    id: "rev-1",
    name: "Briar Martin",
    handle: "@neilstellar",
    verified: true,
    avatar: userProfile,
    comment:
      "Super clean and easy to use. These components saved me hours of dev time.",
  },
  {
    id: "rev-2",
    name: "Briar Martin",
    handle: "@neilstellar",
    verified: true,
    avatar: userProfile,
    comment:
      "Super clean and easy to use. These components saved me hours of dev time.",
  },
  {
    id: "rev-3",
    name: "Briar Martin",
    handle: "@neilstellar",
    verified: true,
    avatar: userProfile,
    comment:
      "Super clean and easy to use. These components saved me hours of dev time.",
  },
  {
    id: "rev-4",
    name: "Briar Martin",
    handle: "@neilstellar",
    verified: true,
    avatar: userProfile,
    comment:
      "Super clean and easy to use. These components saved me hours of dev time.",
  },
  {
    id: "rev-5",
    name: "Briar Martin",
    handle: "@neilstellar",
    verified: true,
    avatar: userProfile,
    comment:
      "Super clean and easy to use. These components saved me hours of dev time.",
  },
  {
    id: "rev-6",
    name: "Briar Martin",
    handle: "@neilstellar",
    verified: true,
    avatar: userProfile,
    comment:
      "Super clean and easy to use. These components saved me hours of dev time.",
  },
];

export const impactStats = [
  {
    id: "customers",
    value: "50K+",
    label: "Customers worldwide",
    description: "Trusted by thousands of customers shopping every day.",
  },
  {
    id: "products",
    value: "10K+",
    label: "Products Sold",
    description: "Thousands of products we delivered successfully.",
  },
  {
    id: "rating",
    value: "4.9 ★",
    label: "Average Rating",
    description: "Top rated store with consistent customer reviews.",
  },
];

export const footerLinks = {
  company: [
    { label: "About Us", path: "/about" },
    { label: "Careers", path: "/careers" },
    { label: "Press", path: "/press" },
    { label: "Blog", path: "/blog" },
  ],
  support: [
    { label: "Contact Us", path: "/contact" },
    { label: "FAQs", path: "/faqs" },
    { label: "Returns", path: "/returns" },
  ],
  legal: [
    { label: "Terms of Service", path: "/terms" },
    { label: "Privacy Policy", path: "/privacy" },
    { label: "Cookie Policy", path: "/cookies" },
  ],
};
