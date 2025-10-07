const mongoose = require('mongoose');

const deviceSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Tên thiết bị là bắt buộc'],
    trim: true,
    maxlength: [100, 'Tên thiết bị không được vượt quá 100 ký tự']
  },
  code: {
    type: String,
    required: [true, 'Mã thiết bị là bắt buộc'],
    unique: true,
    uppercase: true,
    trim: true,
    maxlength: [20, 'Mã thiết bị không được vượt quá 20 ký tự']
  },
  type: {
    type: String,
    required: [true, 'Loại thiết bị là bắt buộc'],
    enum: ['KIOSK_32INCH', 'KIOSK_27INCH', 'TABLET', 'DESKTOP', 'LAPTOP', 'OTHER'],
    default: 'KIOSK_32INCH'
  },
  specifications: {
    screenSize: {
      type: String,
      required: function() {
        return ['KIOSK_32INCH', 'KIOSK_27INCH', 'TABLET'].includes(this.type);
      }
    },
    resolution: {
      type: String,
      required: function() {
        return ['KIOSK_32INCH', 'KIOSK_27INCH', 'TABLET'].includes(this.type);
      }
    },
    operatingSystem: {
      type: String,
      required: [true, 'Hệ điều hành là bắt buộc'],
      enum: ['Windows', 'Android', 'iOS', 'Linux', 'macOS']
    },
    processor: String,
    memory: String,
    storage: String,
    network: {
      type: String,
      enum: ['WiFi', 'Ethernet', 'Both'],
      default: 'Both'
    }
  },
  location: {
    hospital: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Hospital',
      required: [true, 'Bệnh viện là bắt buộc']
    },
    building: {
      type: String,
      trim: true
    },
    floor: {
      type: String,
      trim: true
    },
    room: {
      type: String,
      trim: true
    },
    position: {
      type: String,
      trim: true
    }
  },
  status: {
    type: String,
    enum: ['active', 'inactive', 'maintenance', 'repair', 'retired'],
    default: 'active',
    required: true
  },
  healthStatus: {
    type: String,
    enum: ['excellent', 'good', 'fair', 'poor', 'critical'],
    default: 'good'
  },
  lastMaintenance: {
    type: Date
  },
  nextMaintenance: {
    type: Date
  },
  maintenanceHistory: [{
    date: {
      type: Date,
      required: true
    },
    type: {
      type: String,
      enum: ['routine', 'repair', 'upgrade', 'replacement'],
      required: true
    },
    description: {
      type: String,
      required: true
    },
    performedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    cost: {
      type: Number,
      min: 0
    },
    notes: String
  }],
  software: [{
    name: {
      type: String,
      required: true
    },
    version: {
      type: String,
      required: true
    },
    installedDate: {
      type: Date,
      default: Date.now
    },
    lastUpdated: {
      type: Date,
      default: Date.now
    },
    isActive: {
      type: Boolean,
      default: true
    }
  }],
  networkInfo: {
    ipAddress: {
      type: String,
      match: [/^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/, 'IP address không hợp lệ']
    },
    macAddress: {
      type: String,
      match: [/^([0-9A-Fa-f]{2}[:-]){5}([0-9A-Fa-f]{2})$/, 'MAC address không hợp lệ']
    },
    hostname: {
      type: String,
      trim: true
    }
  },
  warranty: {
    startDate: {
      type: Date
    },
    endDate: {
      type: Date
    },
    provider: {
      type: String,
      trim: true
    },
    contactInfo: {
      phone: String,
      email: String
    }
  },
  purchaseInfo: {
    purchaseDate: {
      type: Date
    },
    supplier: {
      type: String,
      trim: true
    },
    price: {
      type: Number,
      min: 0
    },
    invoiceNumber: {
      type: String,
      trim: true
    }
  },
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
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
deviceSchema.index({ code: 1 });
deviceSchema.index({ type: 1 });
deviceSchema.index({ 'location.hospital': 1 });
deviceSchema.index({ status: 1 });
deviceSchema.index({ 'networkInfo.ipAddress': 1 });

// Virtual for full location
deviceSchema.virtual('fullLocation').get(function() {
  const loc = this.location;
  let location = loc.room || '';
  if (loc.floor) location = `${loc.floor} - ${location}`;
  if (loc.building) location = `${loc.building} - ${location}`;
  return location || 'Chưa xác định';
});

// Virtual for warranty status
deviceSchema.virtual('warrantyStatus').get(function() {
  if (!this.warranty.endDate) return 'unknown';
  const now = new Date();
  const endDate = new Date(this.warranty.endDate);
  return endDate > now ? 'valid' : 'expired';
});

module.exports = mongoose.model('Device', deviceSchema);