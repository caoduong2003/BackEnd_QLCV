const express = require('express');
const Hospital = require('../models/Hospital');
const router = express.Router();

// GET /api/hospitals - Get all hospitals
router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 10, search, status, type } = req.query;
    const query = {};

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { code: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    if (status) query.status = status;
    if (type) query.type = type;

    const hospitals = await Hospital.find(query)
      .populate('assignedUsers.user', 'username personalInfo.firstName personalInfo.lastName role')
      .populate('devices', 'name code type status')
      .populate('createdBy', 'username personalInfo.firstName personalInfo.lastName')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Hospital.countDocuments(query);

    res.json({
      success: true,
      data: hospitals,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / limit),
        total
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching hospitals',
      error: error.message
    });
  }
});

// GET /api/hospitals/:id - Get hospital by ID
router.get('/:id', async (req, res) => {
  try {
    const hospital = await Hospital.findById(req.params.id)
      .populate('assignedUsers.user', 'username personalInfo.firstName personalInfo.lastName role')
      .populate('devices', 'name code type status location')
      .populate('createdBy', 'username personalInfo.firstName personalInfo.lastName')
      .populate('updatedBy', 'username personalInfo.firstName personalInfo.lastName');

    if (!hospital) {
      return res.status(404).json({
        success: false,
        message: 'Hospital not found'
      });
    }

    res.json({
      success: true,
      data: hospital
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching hospital',
      error: error.message
    });
  }
});

// POST /api/hospitals - Create new hospital
router.post('/', async (req, res) => {
  try {
    const hospital = new Hospital(req.body);
    await hospital.save();

    const populatedHospital = await Hospital.findById(hospital._id)
      .populate('assignedUsers.user', 'username personalInfo.firstName personalInfo.lastName role')
      .populate('createdBy', 'username personalInfo.firstName personalInfo.lastName');

    res.status(201).json({
      success: true,
      data: populatedHospital,
      message: 'Hospital created successfully'
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error creating hospital',
      error: error.message
    });
  }
});

// PUT /api/hospitals/:id - Update hospital
router.put('/:id', async (req, res) => {
  try {
    const hospital = await Hospital.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )
      .populate('assignedUsers.user', 'username personalInfo.firstName personalInfo.lastName role')
      .populate('devices', 'name code type status')
      .populate('createdBy', 'username personalInfo.firstName personalInfo.lastName')
      .populate('updatedBy', 'username personalInfo.firstName personalInfo.lastName');

    if (!hospital) {
      return res.status(404).json({
        success: false,
        message: 'Hospital not found'
      });
    }

    res.json({
      success: true,
      data: hospital,
      message: 'Hospital updated successfully'
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error updating hospital',
      error: error.message
    });
  }
});

// DELETE /api/hospitals/:id - Delete hospital
router.delete('/:id', async (req, res) => {
  try {
    const hospital = await Hospital.findByIdAndDelete(req.params.id);

    if (!hospital) {
      return res.status(404).json({
        success: false,
        message: 'Hospital not found'
      });
    }

    res.json({
      success: true,
      message: 'Hospital deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting hospital',
      error: error.message
    });
  }
});

module.exports = router;