const express = require('express');
const Device = require('../models/Device');
const router = express.Router();

// GET /api/devices - Get all devices
router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 10, search, type, status, hospital } = req.query;
    const query = {};

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { code: { $regex: search, $options: 'i' } }
      ];
    }

    if (type) query.type = type;
    if (status) query.status = status;
    if (hospital) query['location.hospital'] = hospital;

    const devices = await Device.find(query)
      .populate('location.hospital', 'name code')
      .populate('assignedTo', 'username personalInfo.firstName personalInfo.lastName')
      .populate('createdBy', 'username personalInfo.firstName personalInfo.lastName')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Device.countDocuments(query);

    res.json({
      success: true,
      data: devices,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / limit),
        total
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching devices',
      error: error.message
    });
  }
});

// GET /api/devices/:id - Get device by ID
router.get('/:id', async (req, res) => {
  try {
    const device = await Device.findById(req.params.id)
      .populate('location.hospital', 'name code address')
      .populate('assignedTo', 'username personalInfo.firstName personalInfo.lastName')
      .populate('createdBy', 'username personalInfo.firstName personalInfo.lastName')
      .populate('updatedBy', 'username personalInfo.firstName personalInfo.lastName');

    if (!device) {
      return res.status(404).json({
        success: false,
        message: 'Device not found'
      });
    }

    res.json({
      success: true,
      data: device
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching device',
      error: error.message
    });
  }
});

// POST /api/devices - Create new device
router.post('/', async (req, res) => {
  try {
    const device = new Device(req.body);
    await device.save();

    const populatedDevice = await Device.findById(device._id)
      .populate('location.hospital', 'name code')
      .populate('assignedTo', 'username personalInfo.firstName personalInfo.lastName')
      .populate('createdBy', 'username personalInfo.firstName personalInfo.lastName');

    res.status(201).json({
      success: true,
      data: populatedDevice,
      message: 'Device created successfully'
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error creating device',
      error: error.message
    });
  }
});

// PUT /api/devices/:id - Update device
router.put('/:id', async (req, res) => {
  try {
    const device = await Device.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )
      .populate('location.hospital', 'name code')
      .populate('assignedTo', 'username personalInfo.firstName personalInfo.lastName')
      .populate('createdBy', 'username personalInfo.firstName personalInfo.lastName')
      .populate('updatedBy', 'username personalInfo.firstName personalInfo.lastName');

    if (!device) {
      return res.status(404).json({
        success: false,
        message: 'Device not found'
      });
    }

    res.json({
      success: true,
      data: device,
      message: 'Device updated successfully'
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error updating device',
      error: error.message
    });
  }
});

// DELETE /api/devices/:id - Delete device
router.delete('/:id', async (req, res) => {
  try {
    const device = await Device.findByIdAndDelete(req.params.id);

    if (!device) {
      return res.status(404).json({
        success: false,
        message: 'Device not found'
      });
    }

    res.json({
      success: true,
      message: 'Device deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting device',
      error: error.message
    });
  }
});

module.exports = router;