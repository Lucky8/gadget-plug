import type { Product } from '../types.js';
import { calculateSellingPriceCents } from '../services/pricing.js';
const markup = Number(process.env.DEFAULT_MARKUP_PERCENT ?? 30);
const seed = [
  ['GP-001','Wireless Noise-Cancelling Headphones','Audio','Comfortable everyday audio with a clean, modern design.',129900],
  ['GP-002','Smart Watch','Wearables','A versatile companion for everyday activity and notifications.',89900],
  ['GP-003','Portable Bluetooth Speaker','Audio','Portable sound for your desk, home or weekend plans.',74900]
] as const;
export const products: Product[] = seed.map(([sku,name,category,description,cost],i) => ({
  id: String(i+1), sku, name, category, description, imageUrl: '', supplierCostCents: cost,
  sellingPriceCents: calculateSellingPriceCents(cost, markup), currency: 'ZAR', active: true
}));
