// /backend/index.js
import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import mongoose from 'mongoose';

// Import routes
import serviceRoutes from './routes/services.js';
import authRoutes from './routes/auth.js';
import contactRoutes from './routes/contact.js';
import adminRoutes from './routes/admin.js';  // ✅ NEW

// Load env variables
dotenv.config();

// App setup
const app = express();
app.use(cors());
app.use(express.json()); // for parsing JSON request bodies

// MongoDB connect
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ MongoDB Connected'))
.catch((err) => console.error('❌ MongoDB Connection Error:', err));

// Root route
app.get('/', (req, res) => {
  res.send('🚀 FlownestAI Backend is running!');
});

// Routes
app.use('/api/services', serviceRoutes);   // ✅ service routes added
app.use('/api/auth', authRoutes);          // ✅ auth routes added
app.use('/api/contact', contactRoutes);    // ✅ contact routes added
app.use('/api/admin', adminRoutes);        // ✅ NEW admin route added

// Listen
const PORT = process.env.PORT || 5050;
app.listen(PORT, () => {
  console.log(`🔥 Server is running at http://localhost:${PORT}`);
});