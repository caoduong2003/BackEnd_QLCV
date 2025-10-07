/**
 * Mongoose Model - Device
 */

const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const deviceSchema = new Schema({
  serialNumber: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  deviceCode: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  deviceType: {
    type: String,
    required: true,
    enum: ['KIOSK_32', 'KIOSK_27']
  },
  specifications: {
    screenSize: {
      type: String,
      enum: ['32inch', '27inch']
    },
    resolution: String,
    processor: String,
    ram: String,
    storage: String,
    os: String,
    otherSpecs: Schema.Types.Mixed
  },
  manufacturer: {
    name: String,
    model: String,
    manufacturingDate: Date
  },
  warranty: {
    startDate: Date,
    endDate: Date,
    warrantyType: {
      type: String,
      enum: ['manufacturer', 'extended', 'none']
    }
  },
  currentLocation: {
    hospitalId: { type: Schema.Types.ObjectId, ref: 'Hospital' },
    installDate: Date,
    location: String
  },
  assignedStaff: {
    userId: { type: Schema.Types.ObjectId, ref: 'User' },
    assignedDate: Date
  },
  status: {
    type: String,
    required: true,
    enum: ['active', 'inactive', 'maintenance', 'broken', 'in_storage'],
    default: 'in_storage'
  },
  healthStatus: {
    lastCheckDate: Date,
    nextCheckDate: Date,
    condition: {
      type: String,
      enum: ['excellent', 'good', 'fair', 'poor']
    },
    issues: [{
      description: String,
      severity: {
        type: String,
        enum: ['low', 'medium', 'high', 'critical']
      },
      reportedDate: Date,
      resolvedDate: Date,
      status: {
        type: String,
        enum: ['open', 'in_progress', 'resolved']
      }
    }]
  },
  maintenanceHistory: [{
    date: Date,
    type: {
      type: String,
      enum: ['routine', 'repair', 'upgrade', 'inspection']
    },
    description: String,
    performedBy: { type: Schema.Types.ObjectId, ref: 'User' },
    cost: Number,
    notes: String
  }],
  notes: String,
  metadata: {
    createdBy: { type: Schema.Types.ObjectId, ref: 'User' },
    createdAt: { type: Date, default: Date.now },
    updatedBy: { type: Schema.Types.ObjectId, ref: 'User' },
    updatedAt: { type: Date, default: Date.now }
  }
}, {
  timestamps: true,
  collection: 'devices'
});

// Indexes
deviceSchema.index({ serialNumber: 1 }, { unique: true });
deviceSchema.index({ deviceCode: 1 }, { unique: true });
deviceSchema.index({ deviceType: 1 });
deviceSchema.index({ status: 1 });
deviceSchema.index({ 'currentLocation.hospitalId': 1 });
deviceSchema.index({ 'assignedStaff.userId': 1 });

// Virtual: Is under warranty
deviceSchema.virtual('isUnderWarranty').get(function() {
  if (!this.warranty || !this.warranty.endDate) return false;
  return new Date() < this.warranty.endDate;
});

// Virtual: Has open issues
deviceSchema.virtual('hasOpenIssues').get(function() {
  return this.healthStatus?.issues?.some(issue => 
    issue.status === 'open' || issue.status === 'in_progress'
  ) || false;
});

// Pre-save middleware
deviceSchema.pre('save', function(next) {
  this.metadata.updatedAt = Date.now();
  next();
});

// Methods
deviceSchema.methods.addMaintenance = function(maintenanceData) {
  this.maintenanceHistory.push(maintenanceData);
  return this.save();
};

deviceSchema.methods.reportIssue = function(issueData) {
  if (!this.healthStatus) {
    this.healthStatus = { issues: [] };
  }
  if (!this.healthStatus.issues) {
    this.healthStatus.issues = [];
  }
  
  this.healthStatus.issues.push({
    ...issueData,
    reportedDate: new Date(),
    status: 'open'
  });
  
  return this.save();
};

const Device = mongoose.model('Device', deviceSchema);

module.exports = Device;