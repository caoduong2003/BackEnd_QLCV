const mongoose = require('mongoose');

const workStatusSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Người dùng là bắt buộc']
  },
  hospital: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Hospital',
    required: [true, 'Bệnh viện là bắt buộc']
  },
  currentStatus: {
    type: String,
    enum: ['working_with_dev', 'working_with_hospital', 'available', 'busy', 'offline'],
    required: [true, 'Trạng thái hiện tại là bắt buộc'],
    default: 'offline'
  },
  workType: {
    type: String,
    enum: ['development', 'support', 'maintenance', 'training', 'meeting', 'other'],
    required: function() {
      return ['working_with_dev', 'working_with_hospital'].includes(this.currentStatus);
    }
  },
  description: {
    type: String,
    maxlength: [500, 'Mô tả không được vượt quá 500 ký tự']
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'urgent'],
    default: 'medium'
  },
  estimatedDuration: {
    type: Number, // in minutes
    min: [0, 'Thời gian ước tính không được âm']
  },
  actualDuration: {
    type: Number, // in minutes
    min: [0, 'Thời gian thực tế không được âm']
  },
  startTime: {
    type: Date,
    required: function() {
      return ['working_with_dev', 'working_with_hospital'].includes(this.currentStatus);
    }
  },
  endTime: {
    type: Date,
    validate: {
      validator: function(value) {
        return !value || value > this.startTime;
      },
      message: 'Thời gian kết thúc phải sau thời gian bắt đầu'
    }
  },
  relatedTasks: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'DevTask'
  }],
  relatedDevices: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Device'
  }],
  location: {
    type: String,
    trim: true
  },
  notes: {
    type: String,
    maxlength: [1000, 'Ghi chú không được vượt quá 1000 ký tự']
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  updatedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Indexes
workStatusSchema.index({ user: 1, hospital: 1 });
workStatusSchema.index({ currentStatus: 1 });
workStatusSchema.index({ startTime: 1, endTime: 1 });
workStatusSchema.index({ workType: 1 });
workStatusSchema.index({ priority: 1 });

// Virtual for duration
workStatusSchema.virtual('duration').get(function() {
  if (this.startTime && this.endTime) {
    return Math.round((this.endTime - this.startTime) / (1000 * 60)); // in minutes
  }
  return null;
});

// Virtual for is completed
workStatusSchema.virtual('isCompleted').get(function() {
  return !!this.endTime;
});

// Pre-save middleware to calculate actual duration
workStatusSchema.pre('save', function(next) {
  if (this.startTime && this.endTime) {
    this.actualDuration = Math.round((this.endTime - this.startTime) / (1000 * 60));
  }
  next();
});

module.exports = mongoose.model('WorkStatus', workStatusSchema);