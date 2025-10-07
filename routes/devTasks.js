const express = require('express');
const DevTask = require('../models/DevTask');
const router = express.Router();

// GET /api/dev-tasks - Get all dev tasks
router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 10, search, type, status, priority, hospital, assignedTo } = req.query;
    const query = {};

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { code: { $regex: search, $options: 'i' } }
      ];
    }

    if (type) query.type = type;
    if (status) query.status = status;
    if (priority) query.priority = priority;
    if (hospital) query.hospital = hospital;
    if (assignedTo) query.assignedTo = assignedTo;

    const devTasks = await DevTask.find(query)
      .populate('hospital', 'name code')
      .populate('assignedTo', 'username personalInfo.firstName personalInfo.lastName role')
      .populate('createdBy', 'username personalInfo.firstName personalInfo.lastName')
      .populate('relatedDevices', 'name code type status')
      .populate('dependencies', 'title code status priority')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await DevTask.countDocuments(query);

    res.json({
      success: true,
      data: devTasks,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / limit),
        total
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching dev tasks',
      error: error.message
    });
  }
});

// GET /api/dev-tasks/:id - Get dev task by ID
router.get('/:id', async (req, res) => {
  try {
    const devTask = await DevTask.findById(req.params.id)
      .populate('hospital', 'name code address')
      .populate('assignedTo', 'username personalInfo.firstName personalInfo.lastName role')
      .populate('createdBy', 'username personalInfo.firstName personalInfo.lastName')
      .populate('relatedDevices', 'name code type status location')
      .populate('dependencies', 'title code status priority description')
      .populate('comments.user', 'username personalInfo.firstName personalInfo.lastName')
      .populate('attachments.uploadedBy', 'username personalInfo.firstName personalInfo.lastName')
      .populate('testing.testCases.testedBy', 'username personalInfo.firstName personalInfo.lastName')
      .populate('deployment.deployedBy', 'username personalInfo.firstName personalInfo.lastName')
      .populate('acceptanceCriteria.verifiedBy', 'username personalInfo.firstName personalInfo.lastName')
      .populate('timeTracking.user', 'username personalInfo.firstName personalInfo.lastName')
      .populate('updatedBy', 'username personalInfo.firstName personalInfo.lastName');

    if (!devTask) {
      return res.status(404).json({
        success: false,
        message: 'Dev task not found'
      });
    }

    res.json({
      success: true,
      data: devTask
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching dev task',
      error: error.message
    });
  }
});

// POST /api/dev-tasks - Create new dev task
router.post('/', async (req, res) => {
  try {
    const devTask = new DevTask(req.body);
    await devTask.save();

    const populatedDevTask = await DevTask.findById(devTask._id)
      .populate('hospital', 'name code')
      .populate('assignedTo', 'username personalInfo.firstName personalInfo.lastName role')
      .populate('createdBy', 'username personalInfo.firstName personalInfo.lastName')
      .populate('relatedDevices', 'name code type status')
      .populate('dependencies', 'title code status priority');

    res.status(201).json({
      success: true,
      data: populatedDevTask,
      message: 'Dev task created successfully'
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error creating dev task',
      error: error.message
    });
  }
});

// PUT /api/dev-tasks/:id - Update dev task
router.put('/:id', async (req, res) => {
  try {
    const devTask = await DevTask.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )
      .populate('hospital', 'name code')
      .populate('assignedTo', 'username personalInfo.firstName personalInfo.lastName role')
      .populate('createdBy', 'username personalInfo.firstName personalInfo.lastName')
      .populate('relatedDevices', 'name code type status')
      .populate('dependencies', 'title code status priority')
      .populate('updatedBy', 'username personalInfo.firstName personalInfo.lastName');

    if (!devTask) {
      return res.status(404).json({
        success: false,
        message: 'Dev task not found'
      });
    }

    res.json({
      success: true,
      data: devTask,
      message: 'Dev task updated successfully'
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error updating dev task',
      error: error.message
    });
  }
});

// DELETE /api/dev-tasks/:id - Delete dev task
router.delete('/:id', async (req, res) => {
  try {
    const devTask = await DevTask.findByIdAndDelete(req.params.id);

    if (!devTask) {
      return res.status(404).json({
        success: false,
        message: 'Dev task not found'
      });
    }

    res.json({
      success: true,
      message: 'Dev task deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting dev task',
      error: error.message
    });
  }
});

// POST /api/dev-tasks/:id/comments - Add comment to dev task
router.post('/:id/comments', async (req, res) => {
  try {
    const { content, isInternal = false } = req.body;
    const userId = req.body.user || req.user?.id; // Assuming auth middleware sets req.user

    if (!userId) {
      return res.status(400).json({
        success: false,
        message: 'User ID is required'
      });
    }

    const devTask = await DevTask.findByIdAndUpdate(
      req.params.id,
      {
        $push: {
          comments: {
            user: userId,
            content,
            isInternal
          }
        }
      },
      { new: true }
    )
      .populate('comments.user', 'username personalInfo.firstName personalInfo.lastName');

    if (!devTask) {
      return res.status(404).json({
        success: false,
        message: 'Dev task not found'
      });
    }

    res.json({
      success: true,
      data: devTask.comments[devTask.comments.length - 1],
      message: 'Comment added successfully'
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error adding comment',
      error: error.message
    });
  }
});

module.exports = router;