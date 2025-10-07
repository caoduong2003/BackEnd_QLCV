/**
 * Mongoose Model - Hospital
 */

const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const hospitalSchema = new Schema({
  code: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  address: {
    street: String,
    ward: String,
    district: String,
    city: String,
    country: { type: String, default: 'Vietnam' }
  },
  contact: {
    phone: String,
    email: String,
    website: String,
    fax: String
  },
  representative: {
    name: String,
    position: String,
    phone: String,
    email: String
  },
  contractInfo: {
    contractNumber: String,
    signedDate: Date,
    expiryDate: Date,
    status: {
      type: String,
      enum: ['active', 'expired', 'suspended', 'cancelled'],
      default: 'active'
    }
  },
  assignedStaff: [{
    userId: { type: Schema.Types.ObjectId, ref: 'User' },
    role: {
      type: String,
      enum: ['sp_admin', 'admin', 'staff']
    },
    assignedDate: { type: Date, default: Date.now }
  }],
  devices: [{
    deviceId: { type: Schema.Types.ObjectId, ref: 'Device' },
    installDate: Date,
    status: {
      type: String,
      enum: ['active', 'inactive', 'maintenance', 'removed']
    }
  }],
  notes: String,
  status: {
    type: String,
    enum: ['active', 'inactive', 'pending'],
    default: 'active'
  },
  metadata: {
    createdBy: { type: Schema.Types.ObjectId, ref: 'User' },
    createdAt: { type: Date, default: Date.now },
    updatedBy: { type: Schema.Types.ObjectId, ref: 'User' },
    updatedAt: { type: Date, default: Date.now }
  }
}, {
  timestamps: true,
  collection: 'hospitals'
});

// Indexes
hospitalSchema.index({ code: 1 }, { unique: true });
hospitalSchema.index({ name: 1 });
hospitalSchema.index({ status: 1 });
hospitalSchema.index({ 'assignedStaff.userId': 1 });

// Virtual: Full address
hospitalSchema.virtual('fullAddress').get(function() {
  const addr = this.address;
  if (!addr) return '';
  return [addr.street, addr.ward, addr.district, addr.city, addr.country]
    .filter(Boolean)
    .join(', ');
});

// Pre-save middleware
hospitalSchema.pre('save', function(next) {
  this.metadata.updatedAt = Date.now();
  next();
});

const Hospital = mongoose.model('Hospital', hospitalSchema);

module.exports = Hospital;