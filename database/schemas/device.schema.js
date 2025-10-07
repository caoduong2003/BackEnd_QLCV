/**
 * Device Schema - Quản lý thiết bị phần cứng (KIOSK)
 */

const deviceSchema = {
  collection: 'devices',
  schema: {
    _id: {
      type: 'ObjectId',
      required: true,
      description: 'ID tự động của thiết bị'
    },
    serialNumber: {
      type: 'String',
      required: true,
      unique: true,
      description: 'Số serial thiết bị'
    },
    deviceCode: {
      type: 'String',
      required: true,
      unique: true,
      description: 'Mã thiết bị (VD: KIOSK-001)'
    },
    deviceType: {
      type: 'String',
      required: true,
      enum: ['KIOSK_32', 'KIOSK_27'],
      description: 'Loại thiết bị: KIOSK 32 inch hoặc 27 inch'
    },
    specifications: {
      screenSize: { 
        type: 'String',
        enum: ['32inch', '27inch'],
        description: 'Kích thước màn hình'
      },
      resolution: { type: 'String', description: 'Độ phân giải (VD: 1920x1080)' },
      processor: { type: 'String', description: 'Bộ xử lý' },
      ram: { type: 'String', description: 'RAM (VD: 8GB)' },
      storage: { type: 'String', description: 'Bộ nhớ (VD: 256GB SSD)' },
      os: { type: 'String', description: 'Hệ điều hành' },
      otherSpecs: { type: 'Object', description: 'Thông số kỹ thuật khác' }
    },
    manufacturer: {
      name: { type: 'String', description: 'Nhà sản xuất' },
      model: { type: 'String', description: 'Model thiết bị' },
      manufacturingDate: { type: 'Date', description: 'Ngày sản xuất' }
    },
    warranty: {
      startDate: { type: 'Date', description: 'Ngày bắt đầu bảo hành' },
      endDate: { type: 'Date', description: 'Ngày kết thúc bảo hành' },
      warrantyType: { 
        type: 'String',
        enum: ['manufacturer', 'extended', 'none'],
        description: 'Loại bảo hành'
      }
    },
    currentLocation: {
      hospitalId: { 
        type: 'ObjectId', 
        ref: 'hospitals',
        description: 'Bệnh viện đang lắp đặt'
      },
      installDate: { type: 'Date', description: 'Ngày lắp đặt' },
      location: { 
        type: 'String',
        description: 'Vị trí cụ thể trong bệnh viện (VD: Tầng 1, Phòng khám A)'
      }
    },
    assignedStaff: {
      userId: { 
        type: 'ObjectId', 
        ref: 'users',
        description: 'Nhân viên phụ trách chính'
      },
      assignedDate: { type: 'Date' }
    },
    status: {
      type: 'String',
      required: true,
      enum: ['active', 'inactive', 'maintenance', 'broken', 'in_storage'],
      default: 'in_storage',
      description: 'Trạng thái thiết bị'
    },
    healthStatus: {
      lastCheckDate: { type: 'Date', description: 'Ngày kiểm tra cuối' },
      nextCheckDate: { type: 'Date', description: 'Ngày kiểm tra tiếp theo' },
      condition: {
        type: 'String',
        enum: ['excellent', 'good', 'fair', 'poor'],
        description: 'Tình trạng thiết bị'
      },
      issues: [{
        description: { type: 'String' },
        severity: { type: 'String', enum: ['low', 'medium', 'high', 'critical'] },
        reportedDate: { type: 'Date' },
        resolvedDate: { type: 'Date' },
        status: { type: 'String', enum: ['open', 'in_progress', 'resolved'] }
      }]
    },
    maintenanceHistory: [{
      date: { type: 'Date' },
      type: { 
        type: 'String',
        enum: ['routine', 'repair', 'upgrade', 'inspection']
      },
      description: { type: 'String' },
      performedBy: { type: 'ObjectId', ref: 'users' },
      cost: { type: 'Number' },
      notes: { type: 'String' }
    }],
    notes: {
      type: 'String',
      description: 'Ghi chú thêm về thiết bị'
    },
    metadata: {
      createdBy: { type: 'ObjectId', ref: 'users' },
      createdAt: { type: 'Date', default: 'Date.now' },
      updatedBy: { type: 'ObjectId', ref: 'users' },
      updatedAt: { type: 'Date', default: 'Date.now' }
    }
  },
  indexes: [
    { fields: { serialNumber: 1 }, unique: true },
    { fields: { deviceCode: 1 }, unique: true },
    { fields: { deviceType: 1 } },
    { fields: { status: 1 } },
    { fields: { 'currentLocation.hospitalId': 1 } },
    { fields: { 'assignedStaff.userId': 1 } }
  ]
};

module.exports = deviceSchema;