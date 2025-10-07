const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// Import models
const Hospital = require('../models/Hospital');
const User = require('../models/User');
const Device = require('../models/Device');
const WorkStatus = require('../models/WorkStatus');
const WorkHistory = require('../models/WorkHistory');
const DevTask = require('../models/DevTask');

// Connect to database
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected for seeding...');
  } catch (error) {
    console.error('Database connection error:', error.message);
    process.exit(1);
  }
};

// Clear existing data
const clearData = async () => {
  try {
    await Hospital.deleteMany({});
    await User.deleteMany({});
    await Device.deleteMany({});
    await WorkStatus.deleteMany({});
    await WorkHistory.deleteMany({});
    await DevTask.deleteMany({});
    console.log('Existing data cleared');
  } catch (error) {
    console.error('Error clearing data:', error);
  }
};

// Seed data
const seedData = async () => {
  try {
    // Create Super Admin User
    const superAdmin = await User.create({
      username: 'sp_admin',
      email: 'sp_admin@hospital.com',
      password: 'admin123',
      personalInfo: {
        firstName: 'Super',
        lastName: 'Admin',
        phone: '0123456789',
        gender: 'male'
      },
      role: 'sp_admin',
      permissions: [
        'hospital_create', 'hospital_read', 'hospital_update', 'hospital_delete',
        'user_create', 'user_read', 'user_update', 'user_delete',
        'device_create', 'device_read', 'device_update', 'device_delete',
        'task_create', 'task_read', 'task_update', 'task_delete',
        'work_history_read', 'work_history_create'
      ],
      isEmailVerified: true,
      isActive: true
    });

    // Create Admin User
    const admin = await User.create({
      username: 'admin',
      email: 'admin@hospital.com',
      password: 'admin123',
      personalInfo: {
        firstName: 'Admin',
        lastName: 'User',
        phone: '0123456788',
        gender: 'male'
      },
      role: 'admin',
      permissions: [
        'hospital_read', 'hospital_update',
        'user_read', 'user_update',
        'device_create', 'device_read', 'device_update',
        'task_create', 'task_read', 'task_update',
        'work_history_read', 'work_history_create'
      ],
      isEmailVerified: true,
      isActive: true
    });

    // Create Staff User
    const staff = await User.create({
      username: 'staff',
      email: 'staff@hospital.com',
      password: 'staff123',
      personalInfo: {
        firstName: 'Staff',
        lastName: 'User',
        phone: '0123456787',
        gender: 'female'
      },
      role: 'staff',
      permissions: [
        'hospital_read',
        'device_read',
        'task_read', 'task_update',
        'work_history_read', 'work_history_create'
      ],
      isEmailVerified: true,
      isActive: true
    });

    // Create Hospitals
    const hospital1 = await Hospital.create({
      name: 'Bệnh viện Chợ Rẫy',
      code: 'BVCR',
      address: {
        street: '201B Nguyễn Chí Thanh',
        ward: 'Phường 12',
        district: 'Quận 5',
        city: 'TP. Hồ Chí Minh',
        postalCode: '700000'
      },
      contact: {
        phone: '028 3855 4137',
        email: 'info@choray.vn',
        website: 'https://www.choray.vn'
      },
      type: 'public',
      level: 'special',
      capacity: 2000,
      establishedYear: 1900,
      description: 'Bệnh viện đa khoa trung ương hàng đầu Việt Nam',
      status: 'active',
      coordinates: {
        latitude: 10.762622,
        longitude: 106.660172
      },
      createdBy: superAdmin._id
    });

    const hospital2 = await Hospital.create({
      name: 'Bệnh viện Đại học Y Dược TP.HCM',
      code: 'BVUY',
      address: {
        street: '215 Hồng Bàng',
        ward: 'Phường 11',
        district: 'Quận 5',
        city: 'TP. Hồ Chí Minh',
        postalCode: '700000'
      },
      contact: {
        phone: '028 3855 8416',
        email: 'info@bvdaihocyduoc.edu.vn',
        website: 'https://www.bvdaihocyduoc.edu.vn'
      },
      type: 'university',
      level: '2',
      capacity: 800,
      establishedYear: 1997,
      description: 'Bệnh viện đại học chuyên khoa',
      status: 'active',
      coordinates: {
        latitude: 10.760000,
        longitude: 106.650000
      },
      createdBy: superAdmin._id
    });

    // Assign users to hospitals
    hospital1.assignedUsers.push({
      user: admin._id,
      role: 'admin'
    });
    hospital1.assignedUsers.push({
      user: staff._id,
      role: 'staff'
    });
    await hospital1.save();

    hospital2.assignedUsers.push({
      user: admin._id,
      role: 'admin'
    });
    await hospital2.save();

    // Update user assignments
    admin.assignedHospitals.push({
      hospital: hospital1._id,
      role: 'admin'
    });
    admin.assignedHospitals.push({
      hospital: hospital2._id,
      role: 'admin'
    });
    await admin.save();

    staff.assignedHospitals.push({
      hospital: hospital1._id,
      role: 'staff'
    });
    await staff.save();

    // Create Devices
    const device1 = await Device.create({
      name: 'KIOSK 32 inch - Tầng 1',
      code: 'K32F1A01',
      type: 'KIOSK_32INCH',
      specifications: {
        screenSize: '32 inch',
        resolution: '1920x1080',
        operatingSystem: 'Windows',
        processor: 'Intel Core i5',
        memory: '8GB RAM',
        storage: '256GB SSD',
        network: 'Both'
      },
      location: {
        hospital: hospital1._id,
        building: 'Tòa A',
        floor: 'Tầng 1',
        room: 'Phòng khám 101',
        position: 'Góc phải'
      },
      status: 'active',
      healthStatus: 'excellent',
      networkInfo: {
        ipAddress: '192.168.1.100',
        macAddress: '00:1B:44:11:3A:B7',
        hostname: 'K32F1A01'
      },
      purchaseInfo: {
        purchaseDate: new Date('2023-01-15'),
        supplier: 'Công ty TNHH ABC',
        price: 15000000,
        invoiceNumber: 'INV-2023-001'
      },
      warranty: {
        startDate: new Date('2023-01-15'),
        endDate: new Date('2026-01-15'),
        provider: 'Công ty TNHH ABC',
        contactInfo: {
          phone: '0123456789',
          email: 'support@abc.com'
        }
      },
      createdBy: admin._id
    });

    const device2 = await Device.create({
      name: 'KIOSK 27 inch - Tầng 2',
      code: 'K27F2A01',
      type: 'KIOSK_27INCH',
      specifications: {
        screenSize: '27 inch',
        resolution: '1920x1080',
        operatingSystem: 'Windows',
        processor: 'Intel Core i3',
        memory: '4GB RAM',
        storage: '128GB SSD',
        network: 'Both'
      },
      location: {
        hospital: hospital1._id,
        building: 'Tòa A',
        floor: 'Tầng 2',
        room: 'Phòng khám 201',
        position: 'Góc trái'
      },
      status: 'active',
      healthStatus: 'good',
      networkInfo: {
        ipAddress: '192.168.1.101',
        macAddress: '00:1B:44:11:3A:B8',
        hostname: 'K27F2A01'
      },
      purchaseInfo: {
        purchaseDate: new Date('2023-02-20'),
        supplier: 'Công ty TNHH XYZ',
        price: 12000000,
        invoiceNumber: 'INV-2023-002'
      },
      warranty: {
        startDate: new Date('2023-02-20'),
        endDate: new Date('2026-02-20'),
        provider: 'Công ty TNHH XYZ',
        contactInfo: {
          phone: '0987654321',
          email: 'support@xyz.com'
        }
      },
      createdBy: admin._id
    });

    // Update hospital devices
    hospital1.devices.push(device1._id, device2._id);
    await hospital1.save();

    // Create Work Status
    const workStatus1 = await WorkStatus.create({
      user: staff._id,
      hospital: hospital1._id,
      currentStatus: 'working_with_dev',
      workType: 'development',
      description: 'Đang phát triển tính năng đặt lịch hẹn',
      priority: 'high',
      estimatedDuration: 120,
      startTime: new Date(),
      relatedDevices: [device1._id],
      location: 'Phòng phát triển',
      createdBy: admin._id
    });

    // Create Work History
    const workHistory1 = await WorkHistory.create({
      user: staff._id,
      hospital: hospital1._id,
      workType: 'development',
      title: 'Phát triển module quản lý bệnh nhân',
      description: 'Xây dựng và triển khai module quản lý thông tin bệnh nhân mới',
      status: 'completed',
      priority: 'high',
      startTime: new Date('2024-01-01T08:00:00Z'),
      endTime: new Date('2024-01-15T17:00:00Z'),
      estimatedDuration: 1200, // 20 hours
      actualDuration: 1080, // 18 hours
      relatedDevices: [{
        device: device1._id,
        action: 'used',
        description: 'Sử dụng KIOSK để test giao diện'
      }],
      location: 'Phòng phát triển',
      participants: [{
        user: admin._id,
        role: 'leader'
      }, {
        user: staff._id,
        role: 'member'
      }],
      outcome: 'successful',
      feedback: {
        rating: 5,
        comment: 'Hoàn thành tốt, đáp ứng yêu cầu',
        providedBy: admin._id,
        providedAt: new Date('2024-01-16T09:00:00Z')
      },
      tags: ['development', 'patient-management', 'completed'],
      createdBy: admin._id
    });

    // Create Dev Tasks
    const devTask1 = await DevTask.create({
      title: 'Sửa lỗi đăng nhập KIOSK',
      description: 'Khắc phục lỗi không thể đăng nhập vào hệ thống KIOSK sau khi cập nhật',
      code: 'TASK-001',
      type: 'bug_fix',
      priority: 'urgent',
      status: 'in_progress',
      hospital: hospital1._id,
      assignedTo: staff._id,
      createdBy: admin._id,
      relatedDevices: [device1._id, device2._id],
      estimatedHours: 8,
      dueDate: new Date('2024-02-01T17:00:00Z'),
      startDate: new Date('2024-01-20T08:00:00Z'),
      progress: 60,
      tags: ['bug', 'kiosk', 'login'],
      subtasks: [{
        title: 'Phân tích log lỗi',
        description: 'Xem xét log hệ thống để xác định nguyên nhân',
        status: 'completed',
        assignedTo: staff._id,
        dueDate: new Date('2024-01-21T12:00:00Z'),
        completedDate: new Date('2024-01-21T10:30:00Z')
      }, {
        title: 'Sửa code authentication',
        description: 'Cập nhật logic xác thực người dùng',
        status: 'in_progress',
        assignedTo: staff._id,
        dueDate: new Date('2024-01-25T17:00:00Z')
      }, {
        title: 'Test trên thiết bị thực tế',
        description: 'Kiểm tra trên các KIOSK tại bệnh viện',
        status: 'pending',
        assignedTo: staff._id,
        dueDate: new Date('2024-01-30T17:00:00Z')
      }],
      acceptanceCriteria: [{
        description: 'Người dùng có thể đăng nhập thành công',
        isMet: false
      }, {
        description: 'Không có lỗi trong log hệ thống',
        isMet: false
      }, {
        description: 'Tốc độ đăng nhập < 3 giây',
        isMet: false
      }],
      testing: {
        testCases: [{
          description: 'Test đăng nhập với tài khoản hợp lệ',
          expectedResult: 'Đăng nhập thành công',
          status: 'pending'
        }, {
          description: 'Test đăng nhập với tài khoản không hợp lệ',
          expectedResult: 'Hiển thị thông báo lỗi',
          status: 'pending'
        }],
        testEnvironment: 'staging'
      }
    });

    const devTask2 = await DevTask.create({
      title: 'Thêm tính năng báo cáo thống kê',
      description: 'Phát triển module báo cáo thống kê cho quản lý bệnh viện',
      code: 'TASK-002',
      type: 'feature',
      priority: 'medium',
      status: 'pending',
      hospital: hospital1._id,
      assignedTo: staff._id,
      createdBy: admin._id,
      estimatedHours: 40,
      dueDate: new Date('2024-03-15T17:00:00Z'),
      progress: 0,
      tags: ['feature', 'reporting', 'statistics'],
      acceptanceCriteria: [{
        description: 'Hiển thị báo cáo theo ngày/tuần/tháng',
        isMet: false
      }, {
        description: 'Xuất báo cáo ra file Excel/PDF',
        isMet: false
      }, {
        description: 'Giao diện thân thiện, dễ sử dụng',
        isMet: false
      }]
    });

    console.log('Seed data created successfully!');
    console.log('Created:');
    console.log('- 3 Users (1 Super Admin, 1 Admin, 1 Staff)');
    console.log('- 2 Hospitals');
    console.log('- 2 Devices (KIOSK)');
    console.log('- 1 Work Status');
    console.log('- 1 Work History');
    console.log('- 2 Dev Tasks');

  } catch (error) {
    console.error('Error seeding data:', error);
  }
};

// Main function
const main = async () => {
  await connectDB();
  await clearData();
  await seedData();
  console.log('Seeding completed!');
  process.exit(0);
};

main();