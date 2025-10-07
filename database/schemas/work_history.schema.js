/**
 * Work History Schema - Quản lý lịch sử làm việc
 */

const workHistorySchema = {
  collection: 'work_histories',
  schema: {
    _id: {
      type: 'ObjectId',
      required: true,
      description: 'ID tự động của lịch sử làm việc'
    },
    workType: {
      type: 'String',
      required: true,
      enum: ['work_with_dev', 'work_with_hospital'],
      description: 'Loại công việc: Làm việc với DEV hoặc Làm việc với Viện'
    },
    title: {
      type: 'String',
      required: true,
      description: 'Tiêu đề công việc'
    },
    description: {
      type: 'String',
      description: 'Mô tả chi tiết công việc'
    },
    relatedTo: {
      hospitalId: { 
        type: 'ObjectId', 
        ref: 'hospitals',
        description: 'Bệnh viện liên quan (nếu là work_with_hospital)'
      },
      deviceId: { 
        type: 'ObjectId', 
        ref: 'devices',
        description: 'Thiết bị liên quan'
      },
      taskId: {
        type: 'ObjectId',
        ref: 'dev_tasks',
        description: 'Task DEV liên quan (nếu là work_with_dev)'
      }
    },
    assignedStaff: {
      userId: { 
        type: 'ObjectId', 
        ref: 'users',
        required: true,
        description: 'Nhân viên thực hiện'
      },
      userName: { type: 'String' },
      userRole: { type: 'String' }
    },
    workDate: {
      type: 'Date',
      required: true,
      description: 'Ngày làm việc'
    },
    startTime: {
      type: 'Date',
      description: 'Thời gian bắt đầu'
    },
    endTime: {
      type: 'Date',
      description: 'Thời gian kết thúc'
    },
    duration: {
      type: 'Number',
      description: 'Thời gian làm việc (phút)'
    },
    status: {
      type: 'String',
      required: true,
      enum: ['scheduled', 'in_progress', 'completed', 'cancelled', 'postponed'],
      default: 'scheduled',
      description: 'Trạng thái công việc'
    },
    activities: [{
      time: { type: 'Date' },
      action: { type: 'String' },
      description: { type: 'String' },
      performedBy: { type: 'ObjectId', ref: 'users' }
    }],
    issues: [{
      description: { type: 'String', description: 'Mô tả vấn đề gặp phải' },
      severity: { 
        type: 'String', 
        enum: ['low', 'medium', 'high', 'critical'],
        description: 'Mức độ nghiêm trọng'
      },
      reportedAt: { type: 'Date', default: 'Date.now' },
      resolvedAt: { type: 'Date' },
      solution: { type: 'String', description: 'Giải pháp xử lý' },
      status: { 
        type: 'String',
        enum: ['open', 'in_progress', 'resolved', 'escalated']
      }
    }],
    outcome: {
      type: 'String',
      enum: ['successful', 'partially_successful', 'failed', 'pending'],
      description: 'Kết quả công việc'
    },
    deliverables: [{
      name: { type: 'String' },
      description: { type: 'String' },
      fileUrl: { type: 'String' },
      uploadedAt: { type: 'Date' }
    }],
    notes: {
      type: 'String',
      description: 'Ghi chú công việc'
    },
    attachments: [{
      fileName: { type: 'String' },
      fileUrl: { type: 'String' },
      fileType: { type: 'String' },
      uploadedBy: { type: 'ObjectId', ref: 'users' },
      uploadedAt: { type: 'Date', default: 'Date.now' }
    }],
    feedback: {
      rating: { 
        type: 'Number', 
        min: 1, 
        max: 5,
        description: 'Đánh giá từ 1-5 sao'
      },
      comment: { type: 'String' },
      givenBy: { type: 'ObjectId', ref: 'users' },
      givenAt: { type: 'Date' }
    },
    metadata: {
      createdBy: { type: 'ObjectId', ref: 'users' },
      createdAt: { type: 'Date', default: 'Date.now' },
      updatedBy: { type: 'ObjectId', ref: 'users' },
      updatedAt: { type: 'Date', default: 'Date.now' }
    }
  },
  indexes: [
    { fields: { workType: 1 } },
    { fields: { workDate: -1 } },
    { fields: { status: 1 } },
    { fields: { 'assignedStaff.userId': 1 } },
    { fields: { 'relatedTo.hospitalId': 1 } },
    { fields: { 'relatedTo.deviceId': 1 } },
    { fields: { 'relatedTo.taskId': 1 } }
  ]
};

module.exports = workHistorySchema;