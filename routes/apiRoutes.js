const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');

const Project = require('../models/Project');
const Service = require('../models/Service');
const Experience = require('../models/Experience');
const Skill = require('../models/Skill');
const Client = require('../models/Client');

// Generic function to generate CRUD routes for a model
const generateRoutes = (model, path) => {
  // GET all items (public)
  router.get(path, async (req, res) => {
    try {
      const items = await model.find().sort({ order: 1, createdAt: -1 });
      res.json(items);
    } catch (error) {
      res.status(500).json({ message: 'Server Error' });
    }
  });

  // GET single item (public)
  router.get(`${path}/:id`, async (req, res) => {
    try {
      const item = await model.findById(req.params.id);
      if (item) res.json(item);
      else res.status(404).json({ message: 'Not Found' });
    } catch (error) {
      res.status(500).json({ message: 'Server Error' });
    }
  });

  // POST create item (protected)
  router.post(path, protect, async (req, res) => {
    try {
      const newItem = new model(req.body);
      const savedItem = await newItem.save();
      res.status(201).json(savedItem);
    } catch (error) {
      res.status(400).json({ message: 'Bad Request', error: error.message });
    }
  });

  // PUT update item (protected)
  router.put(`${path}/:id`, protect, async (req, res) => {
    try {
      const updatedItem = await model.findByIdAndUpdate(req.params.id, req.body, { new: true });
      if (updatedItem) res.json(updatedItem);
      else res.status(404).json({ message: 'Not Found' });
    } catch (error) {
      res.status(400).json({ message: 'Bad Request', error: error.message });
    }
  });

  // DELETE item (protected)
  router.delete(`${path}/:id`, protect, async (req, res) => {
    try {
      const item = await model.findByIdAndDelete(req.params.id);
      if (item) res.json({ message: 'Item removed' });
      else res.status(404).json({ message: 'Not Found' });
    } catch (error) {
      res.status(500).json({ message: 'Server Error' });
    }
  });
};

// Generate CRUD routes for all models
generateRoutes(Project, '/projects');
generateRoutes(Service, '/services');
generateRoutes(Experience, '/experiences');
generateRoutes(Skill, '/skills');
generateRoutes(Client, '/clients');

module.exports = router;
