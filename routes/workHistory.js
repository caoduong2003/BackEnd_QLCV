const express = require('express');
const WorkHistory = require('../models/WorkHistory');
const router = express.Router();

// GET /api/work-history - Get all work history
router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 10, user, hospital, workType, status, priority } = req.query;
    const query = {};

    if (user) query.user = user;
    if (hospital) query.hospital = hospital;
    if (workType) query.workType = workType;
    if (status) query.status = status;
    if (priority) query.priority = priority;

    const workHistory = await WorkHistory.find(query)
      .populate('user', 'username personalInfo.firstName personalInfo.lastName role')
      .populate('hospital', 'name code')
      .populate('relatedTasks', 'title code status priority')
      .populate('relatedDevices.device', 'name code type status')
      .populate('participants.user', 'username personalInfo.firstName personalInfo.lastName role')
      .populate('createdBy', 'username personalInfo.firstName personalInfo.lastName')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await WorkHistory.countDocuments(query);

    res.json({
      success: true,
      data: workHistory,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / limit),
        total
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching work history',
      error: error.message
    });
  }
});

// GET /api/work-history/:id - Get work history by ID
router.get('/:id', async (req, res) => {
  try {
    const workHistory = await WorkHistory.findById(req.params.id)
      .populate('user', 'username personalInfo.firstName personalInfo.lastName role')
      .populate('hospital', 'name code address')
      .populate('relatedTasks', 'title code status priority description')
      .populate('relatedDevices.device', 'name code type status location')
      .populate('participants.user', 'username personalInfo.firstName personalInfo.lastName role')
      .populate('createdBy', 'username personalInfo.firstName personalInfo.lastName')
      .populate('updatedBy', 'username personalInfo.firstName personalInfo.lastName');

    if (!workHistory) {
      return res.status(404).json({
        success: false,
        message: 'Work history not found'
      });
    }

    res.json({
      success: true,
      data: workHistory
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching work history',
      error: error.message
    });
  }
});

// POST /api/work-history - Create new work history
router.post('/', async (req, res) => {
  try {
    const workHistory = new WorkHistory(req.body);
    await workHistory.save();

    const populatedWorkHistory = await WorkHistory.findById(workHistory._id)
      .populate('user', 'username personalInfo.firstName personalInfo.lastName role')
      .populate('hospital', 'name code')
      .populate('relatedTasks', 'title code status priority')
      .populate('relatedDevices.device', 'name code type status')
      .populate('participants.user', 'username personalInfo.firstName personalInfo.lastName role')
      .populate('createdBy', 'username personalInfo.firstName personalInfo.lastName');

    res.status(201).json({
      success: true,
      data: populatedWorkHistory,
      message: 'Work history created successfully'
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error creating work history',
      error: error.message
    });
  }
});

// PUT /api/work-history/:id - Update work history
router.put('/:id', async (req, res) => {
  try {
    const workHistory = await WorkHistory.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )
      .populate('user', 'username personalInfo.firstName personalInfo.lastName role')
      .populate('hospital', 'name code')
      .populate('relatedTasks', 'title code status priority')
      .populate('relatedDevices.device', 'name code type status')
      .populate('participants.user', 'username personalInfo.firstName personalInfo.lastName role')
      .populate('createdBy', 'username personalInfo.firstName personalInfo.lastName')
      .populate('updatedBy', 'username personalInfo.firstName personalInfo.lastName');

    if (!workHistory) {
      return res.status(404).json({
        success: false,
        message: 'Work history not found'
      });
    }

    res.json({
      success: true,
      data: workHistory,
      message: 'Work history updated successfully'
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error updating work history',
      error: error.message
    });
  }
});

// DELETE /api/work-history/:id - Delete work history
router.delete('/:id', async (req, res) => {
  try {
    const workHistory = await WorkHistory.findByIdAndDelete(req.params.id);

    if (!workHistory) {
      return res.status(404).json({
        success: false,
        message: 'Work history not found'
      });
    }

    res.json({
      success: true,
      message: 'Work history deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting work history',
      error: error.message
    });
  }
});

module.exports = router;