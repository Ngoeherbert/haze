// client/src/assets/assets.js

// Local image imports (uncomment and add files to client/src/assets/images/ when ready)
// import heroImg from './images/hero-banner.jpg';
// import watchImg from './images/smart-watch.png';

export const brandInfo = {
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
  image: "https://unsplash.com",
};

export const categories = [
  {
    id: "electronics",
    name: "Electronics",
    description: "Latest tech essentials",
    image: "https://unsplash.com",
  },
  {
    id: "fashion",
    name: "Fashion",
    description: "Style that defines you",
    image: "https://unsplash.com",
  },
  {
    id: "home-living",
    name: "Home & Living",
    description: "Comfort meets design",
    image: "https://unsplash.com",
  },
  {
    id: "fitness",
    name: "Fitness",
    description: "Gear for your best self",
    image: "https://unsplash.com",
  },
  {
    id: "accessories",
    name: "Accessories",
    description: "Small things that matter",
    image: "https://unsplash.com",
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
    badgeColor: "red",
    image: "https://unsplash.com",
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
    badgeColor: "red",
    image: "https://unsplash.com",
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
    badgeColor: null,
    image: "https://unsplash.com",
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
    avatar: "https://unsplash.com",
    comment:
      "Super clean and easy to use. These components saved me hours of dev time.",
  },
  {
    id: "rev-2",
    name: "Briar Martin",
    handle: "@neilstellar",
    verified: true,
    avatar: "https://unsplash.com",
    comment:
      "Super clean and easy to use. These components saved me hours of dev time.",
  },
  {
    id: "rev-3",
    name: "Briar Martin",
    handle: "@neilstellar",
    verified: true,
    avatar: "https://unsplash.com",
    comment:
      "Super clean and easy to use. These components saved me hours of dev time.",
  },
  {
    id: "rev-4",
    name: "Briar Martin",
    handle: "@neilstellar",
    verified: true,
    avatar: "https://unsplash.com",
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
