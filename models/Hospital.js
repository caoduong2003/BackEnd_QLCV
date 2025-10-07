const mongoose = require('mongoose');

const hospitalSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Tên bệnh viện là bắt buộc'],
    trim: true,
    maxlength: [200, 'Tên bệnh viện không được vượt quá 200 ký tự']
  },
  code: {
    type: String,
    required: [true, 'Mã bệnh viện là bắt buộc'],
    unique: true,
    uppercase: true,
    trim: true,
    maxlength: [20, 'Mã bệnh viện không được vượt quá 20 ký tự']
  },
  address: {
    street: {
      type: String,
      required: [true, 'Địa chỉ đường là bắt buộc'],
      trim: true
    },
    ward: {
      type: String,
      trim: true
    },
    district: {
      type: String,
      required: [true, 'Quận/huyện là bắt buộc'],
      trim: true
    },
    city: {
      type: String,
      required: [true, 'Thành phố/tỉnh là bắt buộc'],
      trim: true
    },
    postalCode: {
      type: String,
      trim: true
    }
  },
  contact: {
    phone: {
      type: String,
      required: [true, 'Số điện thoại là bắt buộc'],
      trim: true
    },
    email: {
      type: String,
      required: [true, 'Email là bắt buộc'],
      lowercase: true,
      trim: true
    },
    website: {
      type: String,
      trim: true
    }
  },
  type: {
    type: String,
    enum: ['public', 'private', 'military', 'university'],
    default: 'public',
    required: true
  },
  level: {
    type: String,
    enum: ['1', '2', '3', 'special'],
    required: true
  },
  capacity: {
    type: Number,
    min: [0, 'Sức chứa không được âm']
  },
  establishedYear: {
    type: Number,
    min: [1800, 'Năm thành lập không hợp lệ']
  },
  description: {
    type: String,
    maxlength: [1000, 'Mô tả không được vượt quá 1000 ký tự']
  },
  status: {
    type: String,
    enum: ['active', 'inactive', 'maintenance', 'closed'],
    default: 'active'
  },
  coordinates: {
    latitude: {
      type: Number,
      min: -90,
      max: 90
    },
    longitude: {
      type: Number,
      min: -180,
      max: 180
    }
  },
  devices: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Device'
  }],
  assignedUsers: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    role: {
      type: String,
      enum: ['sp_admin', 'admin', 'staff'],
      required: true
    },
    assignedAt: {
      type: Date,
      default: Date.now
    }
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
hospitalSchema.index({ code: 1 });
hospitalSchema.index({ name: 'text', description: 'text' });
hospitalSchema.index({ 'address.city': 1, 'address.district': 1 });
hospitalSchema.index({ status: 1 });

// Virtual for full address
hospitalSchema.virtual('fullAddress').get(function() {
  const addr = this.address;
  return `${addr.street}, ${addr.ward ? addr.ward + ', ' : ''}${addr.district}, ${addr.city}`;
});

module.exports = mongoose.model('Hospital', hospitalSchema);