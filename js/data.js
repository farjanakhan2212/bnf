// Data layer for the portfolio demo.
// Product catalog is loaded from a frontend-local source (js/products.js) migrated from the original project.
// Orders/admin demo state persist in localStorage. No production backend is contacted.
import { DEMO_KEYS } from "./config.js";
import { PRODUCTS } from "./products.js";
import { SEED_ORDERS } from "./demo-data.js";
import { orderProblems } from "./shared.js";

function clone(v) { return JSON.parse(JSON.stringify(v)); }
function read(key, fallback) { try { const raw = localStorage.getItem(key); if (!raw) return clone(fallback); const val = JSON.parse(raw); return val ?? clone(fallback); } catch { return clone(fallback); } }
function write(key, value) { localStorage.setItem(key, JSON.stringify(value)); window.dispatchEvent(new CustomEvent("demo-data-changed", { detail: { key } })); }

function normalizeProduct(p) {
  const dealQty = Number.isFinite(Number(p.deal_qty)) ? Math.round(Number(p.deal_qty)) : 0;
  const dealPrice = Number.isFinite(Number(p.deal_price)) ? Math.round(Number(p.deal_price)) : 0;
  return {
    id: String(p.id || "").trim(), name: String(p.name || "").trim(), brand: String(p.brand || "").trim(),
    category: String(p.category || "Other").trim(), origin: String(p.origin || "").trim(), size: String(p.size || "").trim(),
    price: Math.max(0, Math.round(Number(p.price) || 0)), deal_qty: dealQty > 0 ? dealQty : 0, deal_price: dealPrice > 0 ? dealPrice : 0,
    stock: typeof p.stock === "number" && Number.isFinite(p.stock) ? Math.max(0, Math.round(p.stock)) : null,
    expiry: String(p.expiry || "").trim(), description: String(p.description || "").trim(), image: String(p.image || "").trim(),
    active: p.active !== false, sort: Number.isFinite(Number(p.sort)) ? Number(p.sort) : 999,
  };
}
const ORIGINAL_FIELDS = ["id", "name", "brand", "category", "origin", "size", "price", "deal_qty", "deal_price", "expiry", "image", "description", "sort"];
function matchesOriginals(list) {
  return Array.isArray(list) && list.length >= PRODUCTS.length && PRODUCTS.every((orig) => {
    const cur = list.find((p) => p?.id === orig.id);
    return cur && ORIGINAL_FIELDS.every((k) => JSON.stringify(cur[k]) === JSON.stringify(orig[k]));
  });
}
function seedProducts() { return PRODUCTS.map((p) => ({ ...p })); }
function ensureProducts() {
  const existing = read(DEMO_KEYS.products, null);
  if (matchesOriginals(existing)) return existing.map((p) => ({ ...p }));
  const seeded = seedProducts();
  const hasAll = Array.isArray(existing) && PRODUCTS.every((orig) => existing.some((p) => p?.id === orig.id));
  if (hasAll) {
    const byId = new Map(existing.map((p) => [p.id, p]));
    for (const p of seeded) {
      const prev = byId.get(p.id);
      if (prev && typeof prev.stock === "number") p.stock = prev.stock;
    }
  }
  write(DEMO_KEYS.products, seeded);
  return seeded;
}
function ensureOrders() { const existing = read(DEMO_KEYS.orders, null); if (Array.isArray(existing)) return existing; const seeded = clone(SEED_ORDERS); write(DEMO_KEYS.orders, seeded); return seeded; }
export function friendlyError(err) { return err?.message || "Something went wrong in demo mode. Please try again."; }

// Products come from local frontend data (persisted copy for demo inventory edits).
export async function fetchProducts() { return ensureProducts().map((p) => ({ ...p })); }
export function listProducts() { return ensureProducts(); }
export function saveProduct(product, id) {
  const products = ensureProducts(); const next = normalizeProduct(product);
  if (id) { next.id = id; const i = products.findIndex((p) => p.id === id); if (i >= 0) products[i] = { ...products[i], ...next }; else products.push(next); }
  else { const base = (next.name || "product").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || "product"; let nid = base, n = 2; while (products.some((p) => p.id === nid)) nid = `${base}-${n++}`; next.id = nid; products.push(next); }
  write(DEMO_KEYS.products, products); return next;
}
export function deleteProductById(id) { write(DEMO_KEYS.products, ensureProducts().filter((p) => p.id !== id)); }
export function resetDemoData() { write(DEMO_KEYS.products, seedProducts()); write(DEMO_KEYS.orders, clone(SEED_ORDERS)); localStorage.removeItem(DEMO_KEYS.cart); localStorage.removeItem(DEMO_KEYS.admin); }

export async function createOrder(order, { keepNo = false } = {}) {
  const problems = orderProblems(order);
  if (problems.length) { const err = new Error("Order data is not valid: " + problems.join(", ")); err.code = "invalid-order"; err.problems = problems; throw err; }
  const all = ensureOrders(); const existing = all.find((o) => o.orderNo === order.orderNo); if (existing) return existing;
  const products = ensureProducts();
  for (const it of order.items || []) { const p = products.find((x) => x.id === it.id); if (p && typeof p.stock === "number") p.stock = Math.max(0, p.stock - (Number(it.qty) || 0)); }
  write(DEMO_KEYS.products, products);
  const saved = { ...order, id: order.orderNo, createdAt: new Date().toISOString(), stockAdjusted: true };
  all.unshift(saved); write(DEMO_KEYS.orders, all); return saved;
}
export function listOrders() { return ensureOrders(); }
export function updateOrderById(id, patch) {
  const all = ensureOrders(); const i = all.findIndex((o) => o.id === id || o.orderNo === id); if (i < 0) throw new Error("missing-order");
  const prev = all[i]; const next = { ...prev, ...patch, updatedAt: new Date().toISOString() };
  const STOCK_OUT = ["confirmed", "shipped", "delivered"];
  const wasStocked = prev.stockAdjusted === true || (!("stockAdjusted" in prev) && STOCK_OUT.includes(prev.status));
  const willStock = STOCK_OUT.includes(next.status);
  if (wasStocked !== willStock) {
    const products = ensureProducts();
    for (const it of prev.items || []) { const qty = Number(it.qty) || 0; const p = products.find((x) => x.id === it.id); if (!p || typeof p.stock !== "number" || qty <= 0) continue; const delta = willStock ? -qty : qty; const newStock = p.stock + delta; if (willStock && newStock < 0) { const err = new Error(`${it.name}: only ${p.stock} left in stock, this order needs ${qty}.`); err.code = "stock"; throw err; } p.stock = newStock; }
    write(DEMO_KEYS.products, products); next.stockAdjusted = willStock;
  } else { next.stockAdjusted = willStock; }
  all[i] = next; write(DEMO_KEYS.orders, all); return next;
}
export function subscribeDemoData(handler) { const fn = () => handler(); window.addEventListener("demo-data-changed", fn); window.addEventListener("storage", fn); return () => { window.removeEventListener("demo-data-changed", fn); window.removeEventListener("storage", fn); }; }
