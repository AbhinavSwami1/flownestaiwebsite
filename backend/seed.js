// /backend/seed.js
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Service from './models/Service.js';

dotenv.config();

const services = [
  {
    title: 'AI Image Generator',
    slug: 'ai-image-generator',
    description: 'Generate stunning images using AI from text prompts.',
    type: 'image'
  },
  {
    title: 'AI Content Generator',
    slug: 'ai-content-generator',
    description: 'Generate high-quality marketing and blog content.',
    type: 'text'
  },
  {
    title: 'Data Summarizer',
    slug: 'data-summarizer',
    description: 'Summarize large text or reports using AI models.',
    type: 'text'
  }
];

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log('🌱 Connected to MongoDB');
    await Service.deleteMany();
    await Service.insertMany(services);
    console.log('✅ Services seeded!');
    process.exit();
  })
  .catch(err => {
    console.error('❌ Seed error:', err);
    process.exit(1);
  });