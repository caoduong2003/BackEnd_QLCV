const express = require('express');
const WorkStatus = require('../models/WorkStatus');
const router = express.Router();

// GET /api/work-status - Get all work statuses
router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 10, user, hospital, status } = req.query;
    const query = {};

    if (user) query.user = user;
    if (hospital) query.hospital = hospital;
    if (status) query.currentStatus = status;

    const workStatuses = await WorkStatus.find(query)
      .populate('user', 'username personalInfo.firstName personalInfo.lastName role')
      .populate('hospital', 'name code')
      .populate('relatedTasks', 'title code status priority')
      .populate('relatedDevices', 'name code type status')
      .populate('createdBy', 'username personalInfo.firstName personalInfo.lastName')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await WorkStatus.countDocuments(query);

    res.json({
      success: true,
      data: workStatuses,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / limit),
        total
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching work statuses',
      error: error.message
    });
  }
});

// GET /api/work-status/:id - Get work status by ID
router.get('/:id', async (req, res) => {
  try {
    const workStatus = await WorkStatus.findById(req.params.id)
      .populate('user', 'username personalInfo.firstName personalInfo.lastName role')
      .populate('hospital', 'name code address')
      .populate('relatedTasks', 'title code status priority description')
      .populate('relatedDevices', 'name code type status location')
      .populate('createdBy', 'username personalInfo.firstName personalInfo.lastName')
      .populate('updatedBy', 'username personalInfo.firstName personalInfo.lastName');

    if (!workStatus) {
      return res.status(404).json({
        success: false,
        message: 'Work status not found'
      });
    }

    res.json({
      success: true,
      data: workStatus
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching work status',
      error: error.message
    });
  }
});

// POST /api/work-status - Create new work status
router.post('/', async (req, res) => {
  try {
    const workStatus = new WorkStatus(req.body);
    await workStatus.save();

    const populatedWorkStatus = await WorkStatus.findById(workStatus._id)
      .populate('user', 'username personalInfo.firstName personalInfo.lastName role')
      .populate('hospital', 'name code')
      .populate('relatedTasks', 'title code status priority')
      .populate('relatedDevices', 'name code type status')
      .populate('createdBy', 'username personalInfo.firstName personalInfo.lastName');

    res.status(201).json({
      success: true,
      data: populatedWorkStatus,
      message: 'Work status created successfully'
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error creating work status',
      error: error.message
    });
  }
});

// PUT /api/work-status/:id - Update work status
router.put('/:id', async (req, res) => {
  try {
    const workStatus = await WorkStatus.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )
      .populate('user', 'username personalInfo.firstName personalInfo.lastName role')
      .populate('hospital', 'name code')
      .populate('relatedTasks', 'title code status priority')
      .populate('relatedDevices', 'name code type status')
      .populate('createdBy', 'username personalInfo.firstName personalInfo.lastName')
      .populate('updatedBy', 'username personalInfo.firstName personalInfo.lastName');

    if (!workStatus) {
      return res.status(404).json({
        success: false,
        message: 'Work status not found'
      });
    }

    res.json({
      success: true,
      data: workStatus,
      message: 'Work status updated successfully'
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error updating work status',
      error: error.message
    });
  }
});

// DELETE /api/work-status/:id - Delete work status
router.delete('/:id', async (req, res) => {
  try {
    const workStatus = await WorkStatus.findByIdAndDelete(req.params.id);

    if (!workStatus) {
      return res.status(404).json({
        success: false,
        message: 'Work status not found'
      });
    }

    res.json({
      success: true,
      message: 'Work status deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting work status',
      error: error.message
    });
  }
});

module.exports = router;