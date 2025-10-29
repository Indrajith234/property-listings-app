const express = require('express');
const router = express.Router();
const prisma = require('../db');

router.get('/', async (req, res) => {
  try {
    const { q, type } = req.query;
    const where = {};
    if (q) {
      where.OR = [
        { name: { contains: q, mode: 'insensitive' } },
        { location: { contains: q, mode: 'insensitive' } }
      ];
    }
    if (type) {
      where.type = { equals: type, mode: 'insensitive' };
    }
    const properties = await prisma.property.findMany({ where, orderBy: { createdAt: 'desc' } });
    res.json(properties);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

router.post('/', async (req, res) => {
  try {
    const { name, type, price, location, description, imageUrl, latitude, longitude } = req.body;
    if (!name || !type || !price || !location) return res.status(400).json({ error: 'name, type, price and location are required' });
    const newProperty = await prisma.property.create({ data: { name, type, price: parseFloat(price), location, description: description || '', imageUrl: imageUrl || null, latitude: latitude ? parseFloat(latitude) : null, longitude: longitude ? parseFloat(longitude) : null } });
    res.status(201).json(newProperty);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
