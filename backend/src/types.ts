export type Product = {
  id: string; sku: string; name: string; description: string; category: string;
  imageUrl: string; supplierCostCents: number; sellingPriceCents: number;
  currency: 'ZAR'; active: boolean;
};
