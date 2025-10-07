/**
 * Constants và Enums cho Database
 */

const ENUMS = {
  // User Roles
  USER_ROLES: {
    SP_ADMIN: 'sp_admin',     // Super Admin - Quyền cao nhất
    ADMIN: 'admin',           // Admin - Quản trị viên
    STAFF: 'staff'            // Nhân viên
  },

  // User Status
  USER_STATUS: {
    ACTIVE: 'active',
    INACTIVE: 'inactive',
    SUSPENDED: 'suspended'
  },

  // Gender
  GENDER: {
    MALE: 'male',
    FEMALE: 'female',
    OTHER: 'other'
  },

  // Hospital Status
  HOSPITAL_STATUS: {
    ACTIVE: 'active',
    INACTIVE: 'inactive',
    PENDING: 'pending'
  },

  // Contract Status
  CONTRACT_STATUS: {
    ACTIVE: 'active',
    EXPIRED: 'expired',
    SUSPENDED: 'suspended',
    CANCELLED: 'cancelled'
  },

  // Device Types
  DEVICE_TYPES: {
    KIOSK_32: 'KIOSK_32',    // KIOSK 32 inch
    KIOSK_27: 'KIOSK_27'     // KIOSK 27 inch
  },

  // Screen Sizes
  SCREEN_SIZES: {
    SIZE_32: '32inch',
    SIZE_27: '27inch'
  },

  // Device Status
  DEVICE_STATUS: {
    ACTIVE: 'active',         // Đang hoạt động
    INACTIVE: 'inactive',     // Không hoạt động
    MAINTENANCE: 'maintenance', // Đang bảo trì
    BROKEN: 'broken',         // Hỏng
    IN_STORAGE: 'in_storage'  // Trong kho
  },

  // Device Health Condition
  DEVICE_CONDITION: {
    EXCELLENT: 'excellent',
    GOOD: 'good',
    FAIR: 'fair',
    POOR: 'poor'
  },

  // Warranty Types
  WARRANTY_TYPES: {
    MANUFACTURER: 'manufacturer',
    EXTENDED: 'extended',
    NONE: 'none'
  },

  // Maintenance Types
  MAINTENANCE_TYPES: {
    ROUTINE: 'routine',
    REPAIR: 'repair',
    UPGRADE: 'upgrade',
    INSPECTION: 'inspection'
  },

  // Work Types
  WORK_TYPES: {
    WORK_WITH_DEV: 'work_with_dev',         // Làm việc với DEV
    WORK_WITH_HOSPITAL: 'work_with_hospital' // Làm việc với Viện
  },

  // Work Status
  WORK_STATUS: {
    SCHEDULED: 'scheduled',
    IN_PROGRESS: 'in_progress',
    COMPLETED: 'completed',
    CANCELLED: 'cancelled',
    POSTPONED: 'postponed'
  },

  // Work Outcome
  WORK_OUTCOME: {
    SUCCESSFUL: 'successful',
    PARTIALLY_SUCCESSFUL: 'partially_successful',
    FAILED: 'failed',
    PENDING: 'pending'
  },

  // Issue Severity
  ISSUE_SEVERITY: {
    LOW: 'low',
    MEDIUM: 'medium',
    HIGH: 'high',
    CRITICAL: 'critical'
  },

  // Issue Status
  ISSUE_STATUS: {
    OPEN: 'open',
    IN_PROGRESS: 'in_progress',
    RESOLVED: 'resolved',
    ESCALATED: 'escalated'
  },

  // Dev Task Types
  TASK_TYPES: {
    BUG_FIX: 'bug_fix',
    FEATURE: 'feature',
    ENHANCEMENT: 'enhancement',
    OPTIMIZATION: 'optimization',
    MAINTENANCE: 'maintenance',
    URGENT: 'urgent'
  },

  // Task Priority
  TASK_PRIORITY: {
    LOW: 'low',
    MEDIUM: 'medium',
    HIGH: 'high',
    CRITICAL: 'critical'
  },

  // Task Status
  TASK_STATUS: {
    BACKLOG: 'backlog',
    TODO: 'todo',
    IN_PROGRESS: 'in_progress',
    IN_REVIEW: 'in_review',
    TESTING: 'testing',
    COMPLETED: 'completed',
    CANCELLED: 'cancelled',
    ON_HOLD: 'on_hold'
  },

  // Sub Task Status
  SUBTASK_STATUS: {
    PENDING: 'pending',
    IN_PROGRESS: 'in_progress',
    COMPLETED: 'completed',
    CANCELLED: 'cancelled'
  },

  // Deployment Environment
  DEPLOYMENT_ENV: {
    DEVELOPMENT: 'development',
    STAGING: 'staging',
    PRODUCTION: 'production',
    ALL: 'all'
  },

  // Permissions Actions
  PERMISSION_ACTIONS: {
    CREATE: 'create',
    READ: 'read',
    UPDATE: 'update',
    DELETE: 'delete',
    ASSIGN: 'assign'
  }
};

module.exports = ENUMS;