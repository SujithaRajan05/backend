const express = require('express');
const { getPlans, createPlan, updatePlan, deletePlan } = require('../controllers/planController');
const adminAuth = require('../middleware/adminAuth');

const router = express.Router();

// Public routes
router.get('/', getPlans);

// Admin only routes
router.post('/', adminAuth, createPlan);
router.put('/:id', adminAuth, updatePlan);
router.delete('/:id', adminAuth, deletePlan);

module.exports = router;