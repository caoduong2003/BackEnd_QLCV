/**
 * Dev Task Schema - Quản lý yêu cầu task cho Dev Team
 */

const devTaskSchema = {
  collection: 'dev_tasks',
  schema: {
    _id: {
      type: 'ObjectId',
      required: true,
      description: 'ID tự động của task'
    },
    taskCode: {
      type: 'String',
      required: true,
      unique: true,
      description: 'Mã task (VD: TASK-2025-001)'
    },
    title: {
      type: 'String',
      required: true,
      description: 'Tiêu đề task'
    },
    description: {
      type: 'String',
      required: true,
      description: 'Mô tả chi tiết yêu cầu'
    },
    taskType: {
      type: 'String',
      required: true,
      enum: ['bug_fix', 'feature', 'enhancement', 'optimization', 'maintenance', 'urgent'],
      description: 'Loại task'
    },
    priority: {
      type: 'String',
      required: true,
      enum: ['low', 'medium', 'high', 'critical'],
      default: 'medium',
      description: 'Độ ưu tiên'
    },
    status: {
      type: 'String',
      required: true,
      enum: ['backlog', 'todo', 'in_progress', 'in_review', 'testing', 'completed', 'cancelled', 'on_hold'],
      default: 'backlog',
      description: 'Trạng thái task'
    },
    relatedTo: {
      hospitalId: { 
        type: 'ObjectId', 
        ref: 'hospitals',
        description: 'Bệnh viện liên quan'
      },
      deviceId: { 
        type: 'ObjectId', 
        ref: 'devices',
        description: 'Thiết bị liên quan'
      },
      workHistoryId: {
        type: 'ObjectId',
        ref: 'work_histories',
        description: 'Lịch sử làm việc liên quan'
      }
    },
    requestedBy: {
      userId: { 
        type: 'ObjectId', 
        ref: 'users',
        required: true,
        description: 'Người yêu cầu task'
      },
      userName: { type: 'String' },
      userRole: { type: 'String' },
      requestDate: { type: 'Date', default: 'Date.now' }
    },
    assignedTo: {
      userId: { 
        type: 'ObjectId', 
        ref: 'users',
        description: 'Dev được assign task'
      },
      userName: { type: 'String' },
      assignedDate: { type: 'Date' }
    },
    estimatedHours: {
      type: 'Number',
      description: 'Thời gian ước tính (giờ)'
    },
    actualHours: {
      type: 'Number',
      description: 'Thời gian thực tế (giờ)'
    },
    dueDate: {
      type: 'Date',
      description: 'Deadline'
    },
    startDate: {
      type: 'Date',
      description: 'Ngày bắt đầu'
    },
    completedDate: {
      type: 'Date',
      description: 'Ngày hoàn thành'
    },
    acceptanceCriteria: [{
      criterion: { type: 'String' },
      isMet: { type: 'Boolean', default: false },
      verifiedBy: { type: 'ObjectId', ref: 'users' },
      verifiedAt: { type: 'Date' }
    }],
    technicalDetails: {
      affectedModules: [{ type: 'String' }],
      techStack: [{ type: 'String' }],
      environment: { 
        type: 'String',
        enum: ['development', 'staging', 'production', 'all'],
        description: 'Môi trường cần deploy'
      },
      repositoryUrl: { type: 'String' },
      branchName: { type: 'String' },
      pullRequestUrl: { type: 'String' }
    },
    subTasks: [{
      title: { type: 'String' },
      description: { type: 'String' },
      status: { 
        type: 'String',
        enum: ['pending', 'in_progress', 'completed', 'cancelled']
      },
      assignedTo: { type: 'ObjectId', ref: 'users' },
      completedAt: { type: 'Date' }
    }],
    comments: [{
      userId: { type: 'ObjectId', ref: 'users' },
      userName: { type: 'String' },
      comment: { type: 'String' },
      commentedAt: { type: 'Date', default: 'Date.now' },
      isInternal: { 
        type: 'Boolean', 
        default: false,
        description: 'Comment nội bộ dev team'
      }
    }],
    attachments: [{
      fileName: { type: 'String' },
      fileUrl: { type: 'String' },
      fileType: { type: 'String' },
      uploadedBy: { type: 'ObjectId', ref: 'users' },
      uploadedAt: { type: 'Date', default: 'Date.now' }
    }],
    statusHistory: [{
      fromStatus: { type: 'String' },
      toStatus: { type: 'String' },
      changedBy: { type: 'ObjectId', ref: 'users' },
      changedAt: { type: 'Date', default: 'Date.now' },
      reason: { type: 'String' }
    }],
    testingNotes: {
      testCases: [{ type: 'String' }],
      testResults: { type: 'String' },
      testedBy: { type: 'ObjectId', ref: 'users' },
      testedAt: { type: 'Date' }
    },
    deploymentInfo: {
      deployedBy: { type: 'ObjectId', ref: 'users' },
      deployedAt: { type: 'Date' },
      deploymentNotes: { type: 'String' },
      version: { type: 'String' }
    },
    tags: [{
      type: 'String',
      description: 'Tags để phân loại task (VD: kiosk, backend, frontend, database)'
    }],
    metadata: {
      createdBy: { type: 'ObjectId', ref: 'users' },
      createdAt: { type: 'Date', default: 'Date.now' },
      updatedBy: { type: 'ObjectId', ref: 'users' },
      updatedAt: { type: 'Date', default: 'Date.now' }
    }
  },
  indexes: [
    { fields: { taskCode: 1 }, unique: true },
    { fields: { status: 1 } },
    { fields: { priority: 1 } },
    { fields: { taskType: 1 } },
    { fields: { 'requestedBy.userId': 1 } },
    { fields: { 'assignedTo.userId': 1 } },
    { fields: { dueDate: 1 } },
    { fields: { 'relatedTo.hospitalId': 1 } },
    { fields: { 'relatedTo.deviceId': 1 } },
    { fields: { tags: 1 } }
  ]
};

module.exports = devTaskSchema;