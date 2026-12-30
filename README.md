# Gadget Plug

Starter monorepo for a South African electronics and gadgets store.

## Stack
- Frontend: React + TypeScript + Vite
- Backend: Node.js + Express + TypeScript
- Database: PostgreSQL (Prisma schema included)
- Supplier import: Python adapter scaffold (no scraping enabled by default)

## Prerequisites
- Node.js 20+
- npm
- Python 3.10+ (only needed for the importer)
- PostgreSQL 15+ (needed when database integration is enabled)

## Run locally

### 1. Backend
```bash
cd backend
cp .env.example .env
npm install
npm run dev
```
The API runs at http://localhost:4000. `GET /api/health` and `GET /api/products` are available.

### 2. Frontend
In another terminal:
```bash
cd frontend
npm install
npm run dev
```
Open the Vite URL shown in the terminal. The storefront currently uses sample products and can run independently of the backend.

## Pricing
The backend pricing service applies a configurable percentage markup:
`sellingPrice = supplierCost * (1 + markupPercent / 100)`

The initial default is 30%. This is a provisional business setting, not a recommendation about profitability. Taxes, delivery, payment fees, returns, and other costs must be considered before setting live prices.

## Supplier integration status
The GeeWiz adapter is intentionally a scaffold. Before importing or republishing GeeWiz product images, descriptions, prices, or other catalogue data, obtain permission or an approved product feed/API and confirm reseller/fulfilment terms. Do not bypass access controls, CAPTCHAs, or rate limits. The importer currently accepts a locally supplied CSV to support development and testing.

## Important before launch
- Replace sample products and placeholder branding assets.
- Add authentication and role-based access for admin endpoints.
- Connect PostgreSQL and run Prisma migrations.
- Add a payment provider and test in sandbox mode.
- Implement shipping, refunds, privacy, consumer-protection, tax, and POPIA requirements.
- Revalidate supplier price and stock before accepting/fulfilling orders.
- Never expose supplier cost, markup rules, secrets, or admin endpoints publicly.
