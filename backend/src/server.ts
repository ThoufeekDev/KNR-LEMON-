import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT ?? 5000);

app.use(cors({ origin: process.env.ALLOWED_ORIGIN ?? '*' }));
app.use(express.json());

/**
 * Future-ready API entry point for KNR Lemon and Vegetables.
 * Ready for MongoDB integration (products CRUD, wholesale enquiries, admin dashboard).
 */
app.get('/api/health', (_req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'KNR Lemon and Vegetables API',
    timestamp: new Date().toISOString(),
  });
});

app.listen(PORT, () => {
  console.log(`KNR API server running on http://localhost:${PORT}`);
});
