const mongoose = require('mongoose');

const devTaskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Tiêu đề task là bắt buộc'],
    trim: true,
    maxlength: [200, 'Tiêu đề không được vượt quá 200 ký tự']
  },
  description: {
    type: String,
    required: [true, 'Mô tả task là bắt buộc'],
    maxlength: [2000, 'Mô tả không được vượt quá 2000 ký tự']
  },
  code: {
    type: String,
    required: [true, 'Mã task là bắt buộc'],
    unique: true,
    uppercase: true,
    trim: true,
    maxlength: [20, 'Mã task không được vượt quá 20 ký tự']
  },
  type: {
    type: String,
    enum: ['bug_fix', 'feature', 'enhancement', 'maintenance', 'documentation', 'testing', 'deployment'],
    required: [true, 'Loại task là bắt buộc']
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'urgent', 'critical'],
    required: [true, 'Mức độ ưu tiên là bắt buộc'],
    default: 'medium'
  },
  status: {
    type: String,
    enum: ['pending', 'in_progress', 'review', 'testing', 'completed', 'cancelled', 'on_hold'],
    required: [true, 'Trạng thái là bắt buộc'],
    default: 'pending'
  },
  hospital: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Hospital',
    required: [true, 'Bệnh viện là bắt buộc']
  },
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Người được giao là bắt buộc']
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Người tạo là bắt buộc']
  },
  relatedDevices: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Device'
  }],
  estimatedHours: {
    type: Number,
    min: [0, 'Số giờ ước tính không được âm']
  },
  actualHours: {
    type: Number,
    min: [0, 'Số giờ thực tế không được âm']
  },
  dueDate: {
    type: Date,
    required: [true, 'Hạn hoàn thành là bắt buộc']
  },
  startDate: {
    type: Date
  },
  completedDate: {
    type: Date
  },
  progress: {
    type: Number,
    min: [0, 'Tiến độ không được âm'],
    max: [100, 'Tiến độ không được vượt quá 100%'],
    default: 0
  },
  tags: [{
    type: String,
    trim: true,
    maxlength: [50, 'Tag không được vượt quá 50 ký tự']
  }],
  dependencies: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'DevTask'
  }],
  subtasks: [{
    title: {
      type: String,
      required: true,
      maxlength: [200, 'Tiêu đề subtask không được vượt quá 200 ký tự']
    },
    description: {
      type: String,
      maxlength: [1000, 'Mô tả subtask không được vượt quá 1000 ký tự']
    },
    status: {
      type: String,
      enum: ['pending', 'in_progress', 'completed', 'cancelled'],
      default: 'pending'
    },
    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    dueDate: Date,
    completedDate: Date
  }],
  comments: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    content: {
      type: String,
      required: [true, 'Nội dung bình luận là bắt buộc'],
      maxlength: [1000, 'Bình luận không được vượt quá 1000 ký tự']
    },
    createdAt: {
      type: Date,
      default: Date.now
    },
    isInternal: {
      type: Boolean,
      default: false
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
    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    uploadedAt: {
      type: Date,
      default: Date.now
    }
  }],
  testing: {
    testCases: [{
      description: {
        type: String,
        required: true
      },
      expectedResult: {
        type: String,
        required: true
      },
      actualResult: String,
      status: {
        type: String,
        enum: ['pending', 'passed', 'failed', 'blocked'],
        default: 'pending'
      },
      testedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
      },
      testedAt: Date
    }],
    testEnvironment: {
      type: String,
      enum: ['development', 'staging', 'production', 'local'],
      default: 'development'
    },
    testNotes: String
  },
  deployment: {
    environment: {
      type: String,
      enum: ['development', 'staging', 'production'],
      required: function() {
        return this.status === 'completed';
      }
    },
    deployedAt: {
      type: Date
    },
    deployedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    version: String,
    rollbackInfo: {
      canRollback: {
        type: Boolean,
        default: false
      },
      rollbackSteps: String,
      rollbackDate: Date
    }
  },
  acceptanceCriteria: [{
    description: {
      type: String,
      required: true
    },
    isMet: {
      type: Boolean,
      default: false
    },
    verifiedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    verifiedAt: Date
  }],
  timeTracking: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    startTime: {
      type: Date,
      required: true
    },
    endTime: {
      type: Date,
      required: true
    },
    description: {
      type: String,
      maxlength: [500, 'Mô tả không được vượt quá 500 ký tự']
    },
    billable: {
      type: Boolean,
      default: true
    }
  }],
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
devTaskSchema.index({ code: 1 });
devTaskSchema.index({ status: 1 });
devTaskSchema.index({ priority: 1 });
devTaskSchema.index({ type: 1 });
devTaskSchema.index({ hospital: 1 });
devTaskSchema.index({ assignedTo: 1 });
devTaskSchema.index({ createdBy: 1 });
devTaskSchema.index({ dueDate: 1 });
devTaskSchema.index({ tags: 1 });

// Virtual for is overdue
devTaskSchema.virtual('isOverdue').get(function() {
  if (this.status === 'completed' || this.status === 'cancelled') return false;
  return new Date() > this.dueDate;
});

// Virtual for days remaining
devTaskSchema.virtual('daysRemaining').get(function() {
  if (this.status === 'completed' || this.status === 'cancelled') return 0;
  const now = new Date();
  const diffTime = this.dueDate - now;
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
});

// Virtual for completion percentage of subtasks
devTaskSchema.virtual('subtaskCompletion').get(function() {
  if (this.subtasks.length === 0) return 100;
  const completed = this.subtasks.filter(subtask => subtask.status === 'completed').length;
  return Math.round((completed / this.subtasks.length) * 100);
});

// Pre-save middleware to update completed date
devTaskSchema.pre('save', function(next) {
  if (this.status === 'completed' && !this.completedDate) {
    this.completedDate = new Date();
  }
  next();
});

module.exports = mongoose.model('DevTask', devTaskSchema);