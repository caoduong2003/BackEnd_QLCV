/**
 * Mongoose Model - User
 */

const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const userSchema = new Schema({
  employeeId: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true
  },
  password: {
    type: String,
    required: true,
    select: false // Không return password trong queries mặc định
  },
  role: {
    type: String,
    required: true,
    enum: ['sp_admin', 'admin', 'staff'],
    default: 'staff'
  },
  profile: {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    fullName: { type: String, required: true },
    avatar: String,
    phone: String,
    email: { 
      type: String, 
      required: true, 
      unique: true,
      lowercase: true,
      trim: true
    },
    dateOfBirth: Date,
    gender: { 
      type: String, 
      enum: ['male', 'female', 'other'] 
    },
    address: {
      street: String,
      ward: String,
      district: String,
      city: String
    }
  },
  department: String,
  position: String,
  assignedHospitals: [{
    hospitalId: { type: Schema.Types.ObjectId, ref: 'Hospital' },
    assignedDate: { type: Date, default: Date.now },
    isActive: { type: Boolean, default: true }
  }],
  permissions: [{
    module: String,
    actions: [{
      type: String,
      enum: ['create', 'read', 'update', 'delete', 'assign']
    }]
  }],
  status: {
    type: String,
    enum: ['active', 'inactive', 'suspended'],
    default: 'active'
  },
  lastLogin: Date,
  metadata: {
    createdBy: { type: Schema.Types.ObjectId, ref: 'User' },
    createdAt: { type: Date, default: Date.now },
    updatedBy: { type: Schema.Types.ObjectId, ref: 'User' },
    updatedAt: { type: Date, default: Date.now }
  }
}, {
  timestamps: true,
  collection: 'users'
});

// Indexes
userSchema.index({ employeeId: 1 }, { unique: true });
userSchema.index({ username: 1 }, { unique: true });
userSchema.index({ 'profile.email': 1 }, { unique: true });
userSchema.index({ role: 1 });
userSchema.index({ status: 1 });
userSchema.index({ 'assignedHospitals.hospitalId': 1 });

// Virtual: Display name
userSchema.virtual('displayName').get(function() {
  return this.profile.fullName || `${this.profile.lastName} ${this.profile.firstName}`;
});

// Pre-save middleware
userSchema.pre('save', function(next) {
  // Auto-generate fullName if not provided
  if (!this.profile.fullName && this.profile.firstName && this.profile.lastName) {
    this.profile.fullName = `${this.profile.lastName} ${this.profile.firstName}`;
  }
  
  this.metadata.updatedAt = Date.now();
  next();
});

// Methods
userSchema.methods.hasPermission = function(module, action) {
  const permission = this.permissions.find(p => p.module === module);
  return permission && permission.actions.includes(action);
};

userSchema.methods.isAdmin = function() {
  return this.role === 'sp_admin' || this.role === 'admin';
};

const User = mongoose.model('User', userSchema);

module.exports = User;