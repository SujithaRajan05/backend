const Plan = require('../models/Plan');

// Get all plans
const getPlans = async (req, res) => {
  try {
    const { serviceType, provider } = req.query;
    const filter = { isActive: true };
    
    if (serviceType) filter.serviceType = serviceType;
    if (provider) filter.provider = provider;
    
    const plans = await Plan.find(filter).sort({ price: 1 });
    
    res.json({
      success: true,
      plans
    });
  } catch (error) {
    console.error('Get plans error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch plans'
    });
  }
};

// Create plan (Admin only)
const createPlan = async (req, res) => {
  try {
    const plan = new Plan(req.body);
    await plan.save();
    
    res.status(201).json({
      success: true,
      message: 'Plan created successfully',
      plan
    });
  } catch (error) {
    console.error('Create plan error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create plan'
    });
  }
};

// Update plan (Admin only)
const updatePlan = async (req, res) => {
  try {
    const { id } = req.params;
    const plan = await Plan.findByIdAndUpdate(id, req.body, { new: true });
    
    if (!plan) {
      return res.status(404).json({
        success: false,
        message: 'Plan not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Plan updated successfully',
      plan
    });
  } catch (error) {
    console.error('Update plan error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update plan'
    });
  }
};

// Delete plan (Admin only)
const deletePlan = async (req, res) => {
  try {
    const { id } = req.params;
    const plan = await Plan.findByIdAndUpdate(id, { isActive: false }, { new: true });
    
    if (!plan) {
      return res.status(404).json({
        success: false,
        message: 'Plan not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Plan deleted successfully'
    });
  } catch (error) {
    console.error('Delete plan error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete plan'
    });
  }
};

module.exports = {
  getPlans,
  createPlan,
  updatePlan,
  deletePlan
};