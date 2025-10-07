/**
 * Sample Data - Dữ liệu mẫu để test database
 */

const ENUMS = require('../constants/enums');

const sampleData = {
  // Sample Users
  users: [
    {
      employeeId: 'EMP001',
      username: 'admin',
      password: '$2b$10$hashedpassword...', // Đã hash bằng bcrypt
      role: ENUMS.USER_ROLES.SP_ADMIN,
      profile: {
        firstName: 'Admin',
        lastName: 'System',
        fullName: 'System Admin',
        email: 'admin@company.com',
        phone: '0901234567',
        gender: ENUMS.GENDER.MALE
      },
      department: 'IT',
      position: 'System Administrator',
      status: ENUMS.USER_STATUS.ACTIVE
    },
    {
      employeeId: 'EMP002',
      username: 'nguyen.van.a',
      password: '$2b$10$hashedpassword...',
      role: ENUMS.USER_ROLES.ADMIN,
      profile: {
        firstName: 'A',
        lastName: 'Nguyễn Văn',
        fullName: 'Nguyễn Văn A',
        email: 'nguyenvana@company.com',
        phone: '0912345678',
        gender: ENUMS.GENDER.MALE
      },
      department: 'Kỹ thuật',
      position: 'Trưởng phòng',
      status: ENUMS.USER_STATUS.ACTIVE
    },
    {
      employeeId: 'EMP003',
      username: 'tran.thi.b',
      password: '$2b$10$hashedpassword...',
      role: ENUMS.USER_ROLES.STAFF,
      profile: {
        firstName: 'B',
        lastName: 'Trần Thị',
        fullName: 'Trần Thị B',
        email: 'tranthib@company.com',
        phone: '0923456789',
        gender: ENUMS.GENDER.FEMALE
      },
      department: 'Kỹ thuật',
      position: 'Kỹ sư',
      status: ENUMS.USER_STATUS.ACTIVE
    }
  ],

  // Sample Hospitals
  hospitals: [
    {
      code: 'BV001',
      name: 'Bệnh viện Bạch Mai',
      address: {
        street: '78 Giải Phóng',
        ward: 'Phương Liên',
        district: 'Đống Đa',
        city: 'Hà Nội',
        country: 'Vietnam'
      },
      contact: {
        phone: '024 3869 3731',
        email: 'info@bvbachmai.vn',
        website: 'https://benhvienbachmai.vn'
      },
      representative: {
        name: 'TS.BS Nguyễn Quang Tuấn',
        position: 'Giám đốc',
        phone: '024 3869 3731',
        email: 'giamdoc@bvbachmai.vn'
      },
      contractInfo: {
        contractNumber: 'HD-2025-001',
        signedDate: new Date('2025-01-15'),
        expiryDate: new Date('2026-01-15'),
        status: ENUMS.CONTRACT_STATUS.ACTIVE
      },
      status: ENUMS.HOSPITAL_STATUS.ACTIVE
    },
    {
      code: 'BV002',
      name: 'Bệnh viện Chợ Rẫy',
      address: {
        street: '201B Nguyễn Chí Thanh',
        ward: 'Phường 12',
        district: 'Quận 5',
        city: 'TP. Hồ Chí Minh',
        country: 'Vietnam'
      },
      contact: {
        phone: '028 3855 4137',
        email: 'info@choray.vn',
        website: 'https://choray.vn'
      },
      representative: {
        name: 'PGS.TS.BS Nguyễn Tri Thức',
        position: 'Giám đốc',
        phone: '028 3855 4137',
        email: 'giamdoc@choray.vn'
      },
      contractInfo: {
        contractNumber: 'HD-2025-002',
        signedDate: new Date('2025-02-01'),
        expiryDate: new Date('2026-02-01'),
        status: ENUMS.CONTRACT_STATUS.ACTIVE
      },
      status: ENUMS.HOSPITAL_STATUS.ACTIVE
    }
  ],

  // Sample Devices
  devices: [
    {
      serialNumber: 'KIOSK32-2025-001',
      deviceCode: 'KIOSK-001',
      deviceType: ENUMS.DEVICE_TYPES.KIOSK_32,
      specifications: {
        screenSize: ENUMS.SCREEN_SIZES.SIZE_32,
        resolution: '1920x1080',
        processor: 'Intel Core i5-10400',
        ram: '8GB DDR4',
        storage: '256GB SSD',
        os: 'Windows 10 Pro'
      },
      manufacturer: {
        name: 'Samsung',
        model: 'KSK-32-2025',
        manufacturingDate: new Date('2025-01-10')
      },
      warranty: {
        startDate: new Date('2025-01-15'),
        endDate: new Date('2027-01-15'),
        warrantyType: ENUMS.WARRANTY_TYPES.MANUFACTURER
      },
      status: ENUMS.DEVICE_STATUS.IN_STORAGE,
      healthStatus: {
        lastCheckDate: new Date('2025-01-15'),
        nextCheckDate: new Date('2025-04-15'),
        condition: ENUMS.DEVICE_CONDITION.EXCELLENT,
        issues: []
      }
    },
    {
      serialNumber: 'KIOSK27-2025-001',
      deviceCode: 'KIOSK-002',
      deviceType: ENUMS.DEVICE_TYPES.KIOSK_27,
      specifications: {
        screenSize: ENUMS.SCREEN_SIZES.SIZE_27,
        resolution: '1920x1080',
        processor: 'Intel Core i5-10400',
        ram: '8GB DDR4',
        storage: '256GB SSD',
        os: 'Windows 10 Pro'
      },
      manufacturer: {
        name: 'LG',
        model: 'KSK-27-2025',
        manufacturingDate: new Date('2025-01-12')
      },
      warranty: {
        startDate: new Date('2025-01-20'),
        endDate: new Date('2027-01-20'),
        warrantyType: ENUMS.WARRANTY_TYPES.MANUFACTURER
      },
      status: ENUMS.DEVICE_STATUS.IN_STORAGE,
      healthStatus: {
        lastCheckDate: new Date('2025-01-20'),
        nextCheckDate: new Date('2025-04-20'),
        condition: ENUMS.DEVICE_CONDITION.EXCELLENT,
        issues: []
      }
    }
  ],

  // Sample Work Histories
  workHistories: [
    {
      workType: ENUMS.WORK_TYPES.WORK_WITH_HOSPITAL,
      title: 'Lắp đặt KIOSK tại BV Bạch Mai',
      description: 'Lắp đặt và cấu hình thiết bị KIOSK 32 inch tại khu vực tiếp đón tầng 1',
      workDate: new Date('2025-02-10'),
      startTime: new Date('2025-02-10T08:00:00'),
      endTime: new Date('2025-02-10T12:00:00'),
      duration: 240, // 4 hours = 240 minutes
      status: ENUMS.WORK_STATUS.COMPLETED,
      outcome: ENUMS.WORK_OUTCOME.SUCCESSFUL,
      notes: 'Lắp đặt thành công, đã hướng dẫn nhân viên BV sử dụng'
    },
    {
      workType: ENUMS.WORK_TYPES.WORK_WITH_DEV,
      title: 'Họp với DEV về tính năng mới',
      description: 'Thảo luận về yêu cầu tính năng báo cáo thống kê',
      workDate: new Date('2025-02-12'),
      startTime: new Date('2025-02-12T14:00:00'),
      endTime: new Date('2025-02-12T16:00:00'),
      duration: 120, // 2 hours
      status: ENUMS.WORK_STATUS.COMPLETED,
      outcome: ENUMS.WORK_OUTCOME.SUCCESSFUL,
      notes: 'Đã thống nhất yêu cầu, DEV sẽ estimate thời gian'
    }
  ],

  // Sample Dev Tasks
  devTasks: [
    {
      taskCode: 'TASK-2025-001',
      title: 'Thêm tính năng báo cáo thống kê theo tháng',
      description: 'Tạo báo cáo tổng hợp số lượng bệnh nhân sử dụng KIOSK theo từng tháng, xuất file Excel',
      taskType: ENUMS.TASK_TYPES.FEATURE,
      priority: ENUMS.TASK_PRIORITY.HIGH,
      status: ENUMS.TASK_STATUS.TODO,
      estimatedHours: 16,
      dueDate: new Date('2025-03-15'),
      acceptanceCriteria: [
        {
          criterion: 'Hiển thị biểu đồ thống kê theo tháng',
          isMet: false
        },
        {
          criterion: 'Xuất được file Excel',
          isMet: false
        },
        {
          criterion: 'Filter theo bệnh viện và khoảng thời gian',
          isMet: false
        }
      ],
      tags: ['reporting', 'kiosk', 'excel']
    },
    {
      taskCode: 'TASK-2025-002',
      title: 'Fix lỗi KIOSK không kết nối được máy in',
      description: 'KIOSK tại BV Bạch Mai không in được phiếu khám, cần kiểm tra và sửa lỗi',
      taskType: ENUMS.TASK_TYPES.BUG_FIX,
      priority: ENUMS.TASK_PRIORITY.CRITICAL,
      status: ENUMS.TASK_STATUS.IN_PROGRESS,
      estimatedHours: 4,
      dueDate: new Date('2025-02-20'),
      tags: ['kiosk', 'printer', 'urgent']
    }
  ]
};

module.exports = sampleData;