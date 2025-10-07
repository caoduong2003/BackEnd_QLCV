/**
 * Mongoose Model - Work History
 */

const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const workHistorySchema = new Schema({
  workType: {
    type: String,
    required: true,
    enum: ['work_with_dev', 'work_with_hospital']
  },
  title: {
    type: String,
    required: true
  },
  description: String,
  relatedTo: {
    hospitalId: { type: Schema.Types.ObjectId, ref: 'Hospital' },
    deviceId: { type: Schema.Types.ObjectId, ref: 'Device' },
    taskId: { type: Schema.Types.ObjectId, ref: 'DevTask' }
  },
  assignedStaff: {
    userId: { 
      type: Schema.Types.ObjectId, 
      ref: 'User',
      required: true
    },
    userName: String,
    userRole: String
  },
  workDate: {
    type: Date,
    required: true
  },
  startTime: Date,
  endTime: Date,
  duration: Number, // in minutes
  status: {
    type: String,
    required: true,
    enum: ['scheduled', 'in_progress', 'completed', 'cancelled', 'postponed'],
    default: 'scheduled'
  },
  activities: [{
    time: Date,
    action: String,
    description: String,
    performedBy: { type: Schema.Types.ObjectId, ref: 'User' }
  }],
  issues: [{
    description: String,
    severity: {
      type: String,
      enum: ['low', 'medium', 'high', 'critical']
    },
    reportedAt: { type: Date, default: Date.now },
    resolvedAt: Date,
    solution: String,
    status: {
      type: String,
      enum: ['open', 'in_progress', 'resolved', 'escalated']
    }
  }],
  outcome: {
    type: String,
    enum: ['successful', 'partially_successful', 'failed', 'pending']
  },
  deliverables: [{
    name: String,
    description: String,
    fileUrl: String,
    uploadedAt: Date
  }],
  notes: String,
  attachments: [{
    fileName: String,
    fileUrl: String,
    fileType: String,
    uploadedBy: { type: Schema.Types.ObjectId, ref: 'User' },
    uploadedAt: { type: Date, default: Date.now }
  }],
  feedback: {
    rating: { 
      type: Number, 
      min: 1, 
      max: 5 
    },
    comment: String,
    givenBy: { type: Schema.Types.ObjectId, ref: 'User' },
    givenAt: Date
  },
  metadata: {
    createdBy: { type: Schema.Types.ObjectId, ref: 'User' },
    createdAt: { type: Date, default: Date.now },
    updatedBy: { type: Schema.Types.ObjectId, ref: 'User' },
    updatedAt: { type: Date, default: Date.now }
  }
}, {
  timestamps: true,
  collection: 'work_histories'
});

// Indexes
workHistorySchema.index({ workType: 1 });
workHistorySchema.index({ workDate: -1 });
workHistorySchema.index({ status: 1 });
workHistorySchema.index({ 'assignedStaff.userId': 1 });
workHistorySchema.index({ 'relatedTo.hospitalId': 1 });
workHistorySchema.index({ 'relatedTo.deviceId': 1 });
workHistorySchema.index({ 'relatedTo.taskId': 1 });

// Virtual: Duration in hours
workHistorySchema.virtual('durationInHours').get(function() {
  return this.duration ? (this.duration / 60).toFixed(2) : 0;
});

// Virtual: Has issues
workHistorySchema.virtual('hasOpenIssues').get(function() {
  return this.issues?.some(issue => 
    issue.status === 'open' || issue.status === 'in_progress'
  ) || false;
});

// Pre-save middleware
workHistorySchema.pre('save', function(next) {
  // Auto-calculate duration if not set
  if (!this.duration && this.startTime && this.endTime) {
    const durationMs = this.endTime - this.startTime;
    this.duration = Math.round(durationMs / (1000 * 60)); // Convert to minutes
  }
  
  this.metadata.updatedAt = Date.now();
  next();
});

// Methods
workHistorySchema.methods.addActivity = function(activityData) {
  this.activities.push({
    ...activityData,
    time: new Date()
  });
  return this.save();
};

workHistorySchema.methods.reportIssue = function(issueData) {
  this.issues.push({
    ...issueData,
    reportedAt: new Date(),
    status: 'open'
  });
  return this.save();
};

const WorkHistory = mongoose.model('WorkHistory', workHistorySchema);

module.exports = WorkHistory;