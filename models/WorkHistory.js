const mongoose = require('mongoose');

const workHistorySchema = new mongoose.Schema({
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
  workType: {
    type: String,
    enum: ['development', 'support', 'maintenance', 'training', 'meeting', 'other'],
    required: [true, 'Loại công việc là bắt buộc']
  },
  title: {
    type: String,
    required: [true, 'Tiêu đề là bắt buộc'],
    trim: true,
    maxlength: [200, 'Tiêu đề không được vượt quá 200 ký tự']
  },
  description: {
    type: String,
    required: [true, 'Mô tả là bắt buộc'],
    maxlength: [2000, 'Mô tả không được vượt quá 2000 ký tự']
  },
  status: {
    type: String,
    enum: ['completed', 'in_progress', 'cancelled', 'on_hold'],
    required: [true, 'Trạng thái là bắt buộc'],
    default: 'in_progress'
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'urgent'],
    required: [true, 'Mức độ ưu tiên là bắt buộc'],
    default: 'medium'
  },
  startTime: {
    type: Date,
    required: [true, 'Thời gian bắt đầu là bắt buộc']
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
  estimatedDuration: {
    type: Number, // in minutes
    min: [0, 'Thời gian ước tính không được âm']
  },
  actualDuration: {
    type: Number, // in minutes
    min: [0, 'Thời gian thực tế không được âm']
  },
  relatedTasks: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'DevTask'
  }],
  relatedDevices: [{
    device: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Device',
      required: true
    },
    action: {
      type: String,
      enum: ['used', 'maintained', 'repaired', 'configured', 'installed', 'removed'],
      required: true
    },
    description: String
  }],
  location: {
    type: String,
    trim: true
  },
  participants: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    role: {
      type: String,
      enum: ['leader', 'member', 'observer', 'client'],
      default: 'member'
    }
  }],
  attachments: [{
    filename: {
      type: String,
      required: true
    },
    originalName: {
      type: String,
      required: true
    },
    mimeType: {
      type: String,
      required: true
    },
    size: {
      type: Number,
      required: true
    },
    url: {
      type: String,
      required: true
    },
    uploadedAt: {
      type: Date,
      default: Date.now
    }
  }],
  notes: {
    type: String,
    maxlength: [2000, 'Ghi chú không được vượt quá 2000 ký tự']
  },
  outcome: {
    type: String,
    enum: ['successful', 'partially_successful', 'failed', 'cancelled'],
    required: function() {
      return this.status === 'completed';
    }
  },
  feedback: {
    rating: {
      type: Number,
      min: 1,
      max: 5
    },
    comment: {
      type: String,
      maxlength: [1000, 'Bình luận không được vượt quá 1000 ký tự']
    },
    providedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    providedAt: {
      type: Date
    }
  },
  tags: [{
    type: String,
    trim: true,
    maxlength: [50, 'Tag không được vượt quá 50 ký tự']
  }],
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
workHistorySchema.index({ user: 1, hospital: 1 });
workHistorySchema.index({ workType: 1 });
workHistorySchema.index({ status: 1 });
workHistorySchema.index({ priority: 1 });
workHistorySchema.index({ startTime: 1, endTime: 1 });
workHistorySchema.index({ tags: 1 });
workHistorySchema.index({ 'participants.user': 1 });

// Virtual for duration
workHistorySchema.virtual('duration').get(function() {
  if (this.startTime && this.endTime) {
    return Math.round((this.endTime - this.startTime) / (1000 * 60)); // in minutes
  }
  return null;
});

// Virtual for is completed
workHistorySchema.virtual('isCompleted').get(function() {
  return this.status === 'completed';
});

// Virtual for is overdue
workHistorySchema.virtual('isOverdue').get(function() {
  if (this.status === 'completed' || this.status === 'cancelled') return false;
  if (this.estimatedDuration && this.startTime) {
    const estimatedEnd = new Date(this.startTime.getTime() + this.estimatedDuration * 60000);
    return new Date() > estimatedEnd;
  }
  return false;
});

// Pre-save middleware to calculate actual duration
workHistorySchema.pre('save', function(next) {
  if (this.startTime && this.endTime) {
    this.actualDuration = Math.round((this.endTime - this.startTime) / (1000 * 60));
  }
  next();
});

module.exports = mongoose.model('WorkHistory', workHistorySchema);