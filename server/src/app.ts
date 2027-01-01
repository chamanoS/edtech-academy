
import express from 'express';
import cors from 'cors';
import enquiryRoutes from './routes/enquiry.routes.js';

const app = express();

// Middleware
app.use(cors({
  origin: 'http://localhost:5173'
}));

app.use(express.json());
app.use('/api/enquiries', enquiryRoutes);

// Health-check endpoint
app.get('/api/health', (_req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'Chamano EdTech Academy API is running.',
    timestamp: new Date().toISOString()
  });
});

export default app;
