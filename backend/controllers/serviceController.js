// /backend/controllers/serviceController.js

import Service from '../models/Service.js';

// ✅ GET all services
export const getAllServices = async (req, res) => {
  try {
    const services = await Service.find().sort({ createdAt: -1 }); // optional sort by latest
    res.status(200).json(services);
  } catch (err) {
    console.error('❌ Error fetching services:', err);
    res.status(500).json({ message: 'Server Error' });
  }
};

// ✅ GET one service by slug
export const getServiceBySlug = async (req, res) => {
  const { slug } = req.params;
  try {
    const service = await Service.findOne({ slug });
    if (!service) {
      return res.status(404).json({ message: 'Service not found' });
    }
    res.status(200).json(service);
  } catch (err) {
    console.error('❌ Error fetching service by slug:', err);
    res.status(500).json({ message: 'Server Error' });
  }
};