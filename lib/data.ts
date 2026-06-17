export const APP_NAME = "Luminary Shop";
export const APP_TAGLINE = "Premium products, curated for you.";
export const APP_EMAIL = "hello@luminaryshop.com";
export const APP_PHONE = "+1 (800) 555-0192";

export interface NavLink {
  label: string;
  href: string;
}

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Cart", href: "/cart" },
];

export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  image: string;
  badge?: string;
  isNew?: boolean;
}

export const CATEGORIES = [
  "All",
  "Electronics",
  "Fashion",
  "Home & Living",
  "Beauty",
  "Sports",
];

export const footerLinks = {
  Shop: [
    { label: "New Arrivals", href: "/" },
    { label: "Best Sellers", href: "/" },
    { label: "Sale", href: "/" },
    { label: "Gift Cards", href: "/" },
  ],
  Support: [
    { label: "FAQ", href: "/" },
    { label: "Shipping Policy", href: "/" },
    { label: "Returns", href: "/" },
    { label: "Track Order", href: "/" },
  ],
  Company: [
    { label: "About Us", href: "/" },
    { label: "Careers", href: "/" },
    { label: "Press", href: "/" },
    { label: "Contact", href: "/" },
  ],
};