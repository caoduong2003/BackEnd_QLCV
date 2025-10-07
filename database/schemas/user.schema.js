/**
 * User Schema - Quản lý thông tin người phụ trách
 */

const userSchema = {
  collection: 'users',
  schema: {
    _id: {
      type: 'ObjectId',
      required: true,
      description: 'ID tự động của người dùng'
    },
    employeeId: {
      type: 'String',
      required: true,
      unique: true,
      description: 'Mã nhân viên'
    },
    username: {
      type: 'String',
      required: true,
      unique: true,
      description: 'Tên đăng nhập'
    },
    password: {
      type: 'String',
      required: true,
      description: 'Mật khẩu đã mã hóa (bcrypt/hash)'
    },
    role: {
      type: 'String',
      required: true,
      enum: ['sp_admin', 'admin', 'staff'],
      description: 'Vai trò: sp_admin (Super Admin), admin (Admin), staff (Nhân viên)'
    },
    profile: {
      firstName: { type: 'String', required: true },
      lastName: { type: 'String', required: true },
      fullName: { type: 'String', required: true },
      avatar: { type: 'String', description: 'URL ảnh đại diện' },
      phone: { type: 'String' },
      email: { type: 'String', required: true, unique: true },
      dateOfBirth: { type: 'Date' },
      gender: { type: 'String', enum: ['male', 'female', 'other'] },
      address: {
        street: { type: 'String' },
        ward: { type: 'String' },
        district: { type: 'String' },
        city: { type: 'String' }
      }
    },
    department: {
      type: 'String',
      description: 'Phòng ban (VD: Kỹ thuật, Kinh doanh, Hỗ trợ)'
    },
    position: {
      type: 'String',
      description: 'Chức vụ (VD: Trưởng phòng, Nhân viên, Kỹ sư)'
    },
    assignedHospitals: [{
      hospitalId: { type: 'ObjectId', ref: 'hospitals' },
      assignedDate: { type: 'Date', default: 'Date.now' },
      isActive: { type: 'Boolean', default: true }
    }],
    permissions: [{
      module: { 
        type: 'String',
        description: 'Tên module (VD: hospitals, devices, tasks)'
      },
      actions: [{ 
        type: 'String',
        enum: ['create', 'read', 'update', 'delete', 'assign'],
        description: 'Các quyền cho module'
      }]
    }],
    status: {
      type: 'String',
      enum: ['active', 'inactive', 'suspended'],
      default: 'active'
    },
    lastLogin: {
      type: 'Date',
      description: 'Thời gian đăng nhập lần cuối'
    },
    metadata: {
      createdBy: { type: 'ObjectId', ref: 'users' },
      createdAt: { type: 'Date', default: 'Date.now' },
      updatedBy: { type: 'ObjectId', ref: 'users' },
      updatedAt: { type: 'Date', default: 'Date.now' }
    }
  },
  indexes: [
    { fields: { employeeId: 1 }, unique: true },
    { fields: { username: 1 }, unique: true },
    { fields: { 'profile.email': 1 }, unique: true },
    { fields: { role: 1 } },
    { fields: { status: 1 } },
    { fields: { 'assignedHospitals.hospitalId': 1 } }
  ]
};

module.exports = userSchema;