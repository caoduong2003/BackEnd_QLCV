/**
 * Mongoose Model - Dev Task
 */

const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const devTaskSchema = new Schema({
  taskCode: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  taskType: {
    type: String,
    required: true,
    enum: ['bug_fix', 'feature', 'enhancement', 'optimization', 'maintenance', 'urgent']
  },
  priority: {
    type: String,
    required: true,
    enum: ['low', 'medium', 'high', 'critical'],
    default: 'medium'
  },
  status: {
    type: String,
    required: true,
    enum: ['backlog', 'todo', 'in_progress', 'in_review', 'testing', 'completed', 'cancelled', 'on_hold'],
    default: 'backlog'
  },
  relatedTo: {
    hospitalId: { type: Schema.Types.ObjectId, ref: 'Hospital' },
    deviceId: { type: Schema.Types.ObjectId, ref: 'Device' },
    workHistoryId: { type: Schema.Types.ObjectId, ref: 'WorkHistory' }
  },
  requestedBy: {
    userId: { 
      type: Schema.Types.ObjectId, 
      ref: 'User',
      required: true
    },
    userName: String,
    userRole: String,
    requestDate: { type: Date, default: Date.now }
  },
  assignedTo: {
    userId: { type: Schema.Types.ObjectId, ref: 'User' },
    userName: String,
    assignedDate: Date
  },
  estimatedHours: Number,
  actualHours: Number,
  dueDate: Date,
  startDate: Date,
  completedDate: Date,
  acceptanceCriteria: [{
    criterion: String,
    isMet: { type: Boolean, default: false },
    verifiedBy: { type: Schema.Types.ObjectId, ref: 'User' },
    verifiedAt: Date
  }],
  technicalDetails: {
    affectedModules: [String],
    techStack: [String],
    environment: {
      type: String,
      enum: ['development', 'staging', 'production', 'all']
    },
    repositoryUrl: String,
    branchName: String,
    pullRequestUrl: String
  },
  subTasks: [{
    title: String,
    description: String,
    status: {
      type: String,
      enum: ['pending', 'in_progress', 'completed', 'cancelled']
    },
    assignedTo: { type: Schema.Types.ObjectId, ref: 'User' },
    completedAt: Date
  }],
  comments: [{
    userId: { type: Schema.Types.ObjectId, ref: 'User' },
    userName: String,
    comment: String,
    commentedAt: { type: Date, default: Date.now },
    isInternal: { type: Boolean, default: false }
  }],
  attachments: [{
    fileName: String,
    fileUrl: String,
    fileType: String,
    uploadedBy: { type: Schema.Types.ObjectId, ref: 'User' },
    uploadedAt: { type: Date, default: Date.now }
  }],
  statusHistory: [{
    fromStatus: String,
    toStatus: String,
    changedBy: { type: Schema.Types.ObjectId, ref: 'User' },
    changedAt: { type: Date, default: Date.now },
    reason: String
  }],
  testingNotes: {
    testCases: [String],
    testResults: String,
    testedBy: { type: Schema.Types.ObjectId, ref: 'User' },
    testedAt: Date
  },
  deploymentInfo: {
    deployedBy: { type: Schema.Types.ObjectId, ref: 'User' },
    deployedAt: Date,
    deploymentNotes: String,
    version: String
  },
  tags: [String],
  metadata: {
    createdBy: { type: Schema.Types.ObjectId, ref: 'User' },
    createdAt: { type: Date, default: Date.now },
    updatedBy: { type: Schema.Types.ObjectId, ref: 'User' },
    updatedAt: { type: Date, default: Date.now }
  }
}, {
  timestamps: true,
  collection: 'dev_tasks'
});

// Indexes
devTaskSchema.index({ taskCode: 1 }, { unique: true });
devTaskSchema.index({ status: 1 });
devTaskSchema.index({ priority: 1 });
devTaskSchema.index({ taskType: 1 });
devTaskSchema.index({ 'requestedBy.userId': 1 });
devTaskSchema.index({ 'assignedTo.userId': 1 });
devTaskSchema.index({ dueDate: 1 });
devTaskSchema.index({ 'relatedTo.hospitalId': 1 });
devTaskSchema.index({ 'relatedTo.deviceId': 1 });
devTaskSchema.index({ tags: 1 });

// Virtual: Is overdue
devTaskSchema.virtual('isOverdue').get(function() {
  if (!this.dueDate || this.status === 'completed' || this.status === 'cancelled') {
    return false;
  }
  return new Date() > this.dueDate;
});

// Virtual: Progress percentage
devTaskSchema.virtual('progressPercentage').get(function() {
  if (this.acceptanceCriteria.length === 0) return 0;
  const metCount = this.acceptanceCriteria.filter(c => c.isMet).length;
  return Math.round((metCount / this.acceptanceCriteria.length) * 100);
});

// Pre-save middleware
devTaskSchema.pre('save', function(next) {
  // Track status changes
  if (this.isModified('status') && !this.isNew) {
    const oldStatus = this._original?.status;
    if (oldStatus && oldStatus !== this.status) {
      this.statusHistory.push({
        fromStatus: oldStatus,
        toStatus: this.status,
        changedAt: new Date()
      });
    }
  }
  
  // Auto-set completedDate when status changes to completed
  if (this.status === 'completed' && !this.completedDate) {
    this.completedDate = new Date();
  }
  
  this.metadata.updatedAt = Date.now();
  next();
});

// Post-init middleware to track original values
devTaskSchema.post('init', function(doc) {
  doc._original = doc.toObject();
});

// Methods
devTaskSchema.methods.addComment = function(commentData) {
  this.comments.push({
    ...commentData,
    commentedAt: new Date()
  });
  return this.save();
};

devTaskSchema.methods.updateStatus = function(newStatus, reason, changedBy) {
  this.statusHistory.push({
    fromStatus: this.status,
    toStatus: newStatus,
    changedBy: changedBy,
    changedAt: new Date(),
    reason: reason
  });
  
  this.status = newStatus;
  
  if (newStatus === 'completed') {
    this.completedDate = new Date();
  }
  
  return this.save();
};

devTaskSchema.methods.assignTo = function(userId, userName) {
  this.assignedTo = {
    userId: userId,
    userName: userName,
    assignedDate: new Date()
  };
  return this.save();
};

const DevTask = mongoose.model('DevTask', devTaskSchema);

module.exports = DevTask;