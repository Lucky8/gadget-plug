export function calculateSellingPriceCents(supplierCostCents: number, markupPercent: number): number {
  if (!Number.isFinite(supplierCostCents) || supplierCostCents < 0) throw new Error('Supplier cost must be a non-negative number');
  if (!Number.isFinite(markupPercent) || markupPercent < 0 || markupPercent > 500) throw new Error('Markup must be between 0 and 500 percent');
  return Math.round(supplierCostCents * (1 + markupPercent / 100));
}
