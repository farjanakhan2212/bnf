// ============================================================
//  PORTFOLIO DEMO CONFIG (no real business/Firebase data)
// ============================================================

// Firebase is intentionally disconnected in this portfolio demo.
// The app runs fully in local demo mode using browser storage.
export const firebaseConfig = {
  apiKey: "YOUR_DEMO_API_KEY",
  authDomain: "demo-project.firebaseapp.com",
  projectId: "demo-project",
  storageBucket: "demo-project.appspot.com",
  messagingSenderId: "000000000000",
  appId: "1:000000000000:web:demo"
};

// Demo-only admin identity (not a real account).
export const ADMIN_UID = "demo-admin";

export const SHOP = {
  name: "Luna Beauty & Essentials",
  tagline: "A polished demo storefront for curated skincare, beauty, and self-care essentials.",
  address: "123 Demo Avenue, Sample City, Bangladesh",

  // Demo contact links (no real business accounts)
  MESSENGER_PAGE_URL: "https://m.me/example-demo-shop",
  messengerLink: "https://m.me/example-demo-shop",

  // Demo payment number shown in UI only
  bkashNumber: "01000000000",
  bkashType: "Personal (Demo)",

  // Delivery charge in taka
  deliveryInsideDhaka: 80,
  deliveryOutsideDhaka: 150,
  courier: "SwiftLine Courier",

  // Origin stamps shown on the home page
  origins: ["Korea", "Japan", "Thailand", "France"],
};

// Portfolio demo always runs locally with no external backend.
export const DEMO_MODE = true;
export const DEMO_ADMIN_EMAIL = "admin@demo-shop.test";
export const DEMO_ADMIN_PASSWORD = "Demo123!";
export const DEMO_KEYS = {
  products: "luna_demo_products_v1",
  orders: "luna_demo_orders_v1",
  cart: "luna_demo_cart_v1",
  admin: "luna_demo_admin_v1",
};
export const FB_VERSION = "10.12.2";

// Hard limits. Kept to mirror the original app's validation behavior.
export const LIMITS = {
  maxCartItems: 10,
  maxQtyPerItem: 20,
  maxName: 100,
  maxPhone: 20,
  maxArea: 80,
  maxAddress: 400,
  maxNote: 300,
};
