import { Router } from 'express';
import { products } from '../data/products.js';
const router = Router();
router.get('/', (_req, res) => {
  // Public response deliberately excludes supplier cost and markup information.
  res.json(products.filter(p => p.active).map(({ supplierCostCents, ...publicProduct }) => publicProduct));
});
export default router;
