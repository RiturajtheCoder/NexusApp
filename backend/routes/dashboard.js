const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const User = require('../models/User');

// @route   GET /api/dashboard
// @desc    Get user dashboard data
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    // In a real application, you might fetch tasks, activities, etc.
    const user = await User.findById(req.user.id);
    
    // Example python ai integration mock
    // In production, we'd use axios to call our Python service
    const aiSuggestion = "Based on your recent activity, consider setting a goal for today!";
    
    res.json({
      success: true,
      data: {
        user: {
          name: user.name,
          email: user.email,
          joined: user.createdAt
        },
        stats: {
          tasksCompleted: 12,
          activeProjects: 3
        },
        aiSuggestion
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error' });
  }
});

// @route   POST /api/dashboard/update
// @desc    Update user profile
// @access  Private
router.post('/update', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    
    if (user) {
      user.name = req.body.name || user.name;
      // email updates need more careful validation, omitted for simplicity
      
      const updatedUser = await user.save();
      
      res.json({
        success: true,
        _id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email
      });
    } else {
      res.status(404).json({ success: false, message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error' });
  }
});

module.exports = router;
