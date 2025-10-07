/**
 * Hospital Schema - Quản lý thông tin bệnh viện
 */

const hospitalSchema = {
  collection: 'hospitals',
  schema: {
    _id: {
      type: 'ObjectId',
      required: true,
      description: 'ID tự động của bệnh viện'
    },
    code: {
      type: 'String',
      required: true,
      unique: true,
      description: 'Mã bệnh viện (VD: BV001, BV002)'
    },
    name: {
      type: 'String',
      required: true,
      description: 'Tên bệnh viện'
    },
    address: {
      street: { type: 'String' },
      ward: { type: 'String' },
      district: { type: 'String' },
      city: { type: 'String' },
      country: { type: 'String', default: 'Vietnam' }
    },
    contact: {
      phone: { type: 'String' },
      email: { type: 'String' },
      website: { type: 'String' },
      fax: { type: 'String' }
    },
    representative: {
      name: { type: 'String', description: 'Tên người đại diện' },
      position: { type: 'String', description: 'Chức vụ' },
      phone: { type: 'String' },
      email: { type: 'String' }
    },
    contractInfo: {
      contractNumber: { type: 'String', description: 'Số hợp đồng' },
      signedDate: { type: 'Date', description: 'Ngày ký hợp đồng' },
      expiryDate: { type: 'Date', description: 'Ngày hết hạn hợp đồng' },
      status: { 
        type: 'String', 
        enum: ['active', 'expired', 'suspended', 'cancelled'],
        default: 'active'
      }
    },
    assignedStaff: [{
      userId: { type: 'ObjectId', ref: 'users' },
      role: { 
        type: 'String',
        enum: ['sp_admin', 'admin', 'staff'],
        description: 'Vai trò nhân viên phụ trách'
      },
      assignedDate: { type: 'Date', default: 'Date.now' }
    }],
    devices: [{
      deviceId: { type: 'ObjectId', ref: 'devices' },
      installDate: { type: 'Date' },
      status: { 
        type: 'String',
        enum: ['active', 'inactive', 'maintenance', 'removed']
      }
    }],
    notes: {
      type: 'String',
      description: 'Ghi chú thêm về bệnh viện'
    },
    status: {
      type: 'String',
      enum: ['active', 'inactive', 'pending'],
      default: 'active'
    },
    metadata: {
      createdBy: { type: 'ObjectId', ref: 'users' },
      createdAt: { type: 'Date', default: 'Date.now' },
      updatedBy: { type: 'ObjectId', ref: 'users' },
      updatedAt: { type: 'Date', default: 'Date.now' }
    }
  },
  indexes: [
    { fields: { code: 1 }, unique: true },
    { fields: { name: 1 } },
    { fields: { status: 1 } },
    { fields: { 'assignedStaff.userId': 1 } }
  ]
};

module.exports = hospitalSchema;