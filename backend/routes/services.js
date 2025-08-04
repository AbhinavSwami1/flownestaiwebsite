// /backend/routes/services.js
import express from 'express';
import { getAllServices, getServiceBySlug } from '../controllers/serviceController.js';

const router = express.Router();

// Get all services
router.get('/', getAllServices);

// Get a service by slug
router.get('/:slug', getServiceBySlug);

export default router;