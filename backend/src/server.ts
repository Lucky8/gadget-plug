import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import productsRouter from './routes/products.js';

const app = express();
app.use(cors({ origin: process.env.FRONTEND_ORIGIN?.split(',') ?? true }));
app.use(express.json({ limit: '1mb' }));
app.get('/api/health', (_req, res) => res.json({ status: 'ok', service: 'gadget-plug-api' }));
app.use('/api/products', productsRouter);

const port = Number(process.env.PORT ?? 4000);
app.listen(port, () => console.log(`Gadget Plug API listening on http://localhost:${port}`));
