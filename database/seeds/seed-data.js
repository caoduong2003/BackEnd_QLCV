/**
 * Seed Data cho Database Task Management CRM
 * File này chứa dữ liệu mẫu cho tất cả các collections
 */

const seedData = {
  // ==================== HOSPITALS ====================
  hospitals: [
    {
      hospitalCode: "BV001",
      hospitalName: "Bệnh viện Đa khoa Trung ương Quảng Nam",
      shortName: "BVĐKTW Quảng Nam",
      hospitalType: "công lập",
      level: "Hạng I",
      address: {
        street: "Số 10 Trường Chinh",
        ward: "Phường An Xuân",
        district: "Thành phố Tam Kỳ",
        city: "Quảng Nam",
        zipCode: "560000",
        coordinates: {
          latitude: 15.5693,
          longitude: 108.4742
        }
      },
      contact: {
        phone: ["0235 3811 442", "0235 3852 471"],
        email: "bvdktwquangnam@gmail.com",
        website: "http://benhviendakhoa.quangnam.vn",
        hotline: "1900 1234"
      },
      director: {
        name: "BS. Nguyễn Văn An",
        phone: "0905 123 456",
        email: "director.bv001@hospital.vn"
      },
      departments: [
        {
          departmentId: "KHOA001",
          departmentName: "Khoa Khám bệnh",
          headOfDepartment: "BS. Trần Thị Bình",
          contactPhone: "0235 3811 443",
          contactEmail: "khambenhbv001@hospital.vn"
        },
        {
          departmentId: "KHOA002",
          departmentName: "Khoa Nội tổng hợp",
          headOfDepartment: "BS. Lê Văn Cường",
          contactPhone: "0235 3811 444",
          contactEmail: "noitonghoobv001@hospital.vn"
        }
      ],
      capacity: {
        totalBeds: 500,
        totalStaff: 800,
        totalDoctors: 150,
        totalNurses: 400
      },
      devices: [],
      assignedUsers: [],
      contractInfo: {
        contractNumber: "HD2024/BV001",
        contractDate: new Date("2024-01-15"),
        contractValue: 500000000,
        contractStatus: "active",
        startDate: new Date("2024-02-01"),
        endDate: new Date("2026-01-31")
      },
      status: "active",
      tags: ["VIP", "Ưu tiên"],
      notes: "Bệnh viện trọng điểm khu vực miền Trung"
    },
    {
      hospitalCode: "BV002",
      hospitalName: "Bệnh viện Chuyên khoa Nhi Đà Nẵng",
      shortName: "BV Nhi Đà Nẵng",
      hospitalType: "chuyên khoa",
      level: "Hạng II",
      address: {
        street: "Số 122 Lê Duẩn",
        ward: "Phường Hải Châu 1",
        district: "Quận Hải Châu",
        city: "Đà Nẵng",
        zipCode: "550000",
        coordinates: {
          latitude: 16.0678,
          longitude: 108.2208
        }
      },
      contact: {
        phone: ["0236 3827 584", "0236 3827 585"],
        email: "bvnhidanang@gmail.com",
        website: "http://benhviennhi.danang.gov.vn",
        hotline: "1900 5678"
      },
      director: {
        name: "BS. Phạm Thị Dung",
        phone: "0903 456 789",
        email: "director.bv002@hospital.vn"
      },
      capacity: {
        totalBeds: 300,
        totalStaff: 450,
        totalDoctors: 80,
        totalNurses: 250
      },
      status: "active",
      tags: ["Nhi khoa", "Chuyên sâu"]
    }
  ],

  // ==================== USERS ====================
  users: [
    {
      employeeCode: "NV001",
      username: "admin",
      email: "admin@company.vn",
      password: "$2b$10$YourHashedPasswordHere", // Password: Admin@123
      personalInfo: {
        fullName: "Nguyễn Văn Admin",
        firstName: "Admin",
        lastName: "Nguyễn Văn",
        dateOfBirth: new Date("1985-05-15"),
        gender: "male",
        idCard: "201234567890",
        phoneNumber: "0905 111 222",
        address: {
          street: "123 Nguyễn Huệ",
          ward: "Phường 1",
          district: "Quận 1",
          city: "TP. Hồ Chí Minh"
        }
      },
      role: "sp_admin",
      permissions: [
        "hospitals.create", "hospitals.read", "hospitals.update", "hospitals.delete",
        "devices.create", "devices.read", "devices.update", "devices.delete",
        "users.create", "users.read", "users.update", "users.delete",
        "tasks.create", "tasks.read", "tasks.update", "tasks.delete", "tasks.assign",
        "reports.view", "reports.export",
        "system.config"
      ],
      department: "Management",
      position: "System Administrator",
      status: "active",
      accountSettings: {
        language: "vi",
        timezone: "Asia/Ho_Chi_Minh",
        notifications: {
          email: true,
          sms: false,
          push: true
        },
        twoFactorAuth: true
      }
    },
    {
      employeeCode: "NV002",
      username: "kythuat01",
      email: "kythuat01@company.vn",
      password: "$2b$10$YourHashedPasswordHere", // Password: Tech@123
      personalInfo: {
        fullName: "Trần Văn Kỹ Thuật",
        firstName: "Kỹ Thuật",
        lastName: "Trần Văn",
        dateOfBirth: new Date("1990-08-20"),
        gender: "male",
        idCard: "201345678901",
        phoneNumber: "0905 222 333",
        address: {
          street: "456 Lý Thường Kiệt",
          ward: "Phường 7",
          district: "Quận 10",
          city: "TP. Hồ Chí Minh"
        }
      },
      role: "employee",
      permissions: [
        "devices.read", "devices.update",
        "tasks.read", "tasks.update",
        "reports.view"
      ],
      department: "Technical",
      position: "Technical Support Engineer",
      assignedHospitals: [],
      workingArea: {
        regions: ["Miền Nam"],
        cities: ["TP. Hồ Chí Minh", "Bình Dương", "Đồng Nai"]
      },
      skills: ["Hardware Installation", "Software Support", "Network Configuration"],
      status: "active"
    },
    {
      employeeCode: "NV003",
      username: "developer01",
      email: "dev01@company.vn",
      password: "$2b$10$YourHashedPasswordHere", // Password: Dev@123
      personalInfo: {
        fullName: "Lê Thị Developer",
        firstName: "Developer",
        lastName: "Lê Thị",
        dateOfBirth: new Date("1992-03-10"),
        gender: "female",
        idCard: "201456789012",
        phoneNumber: "0905 333 444",
        address: {
          street: "789 Võ Văn Tần",
          ward: "Phường 5",
          district: "Quận 3",
          city: "TP. Hồ Chí Minh"
        }
      },
      role: "employee",
      permissions: [
        "tasks.create", "tasks.read", "tasks.update",
        "reports.view"
      ],
      department: "IT",
      position: "Senior Developer",
      skills: ["JavaScript", "Node.js", "MongoDB", "React"],
      status: "active"
    }
  ],

  // ==================== DEVICES ====================
  devices: [
    {
      deviceCode: "KIOSK-001",
      serialNumber: "KSK32-2024-001",
      deviceType: "KIOSK_32inch",
      manufacturer: {
        name: "Samsung",
        model: "Smart Kiosk SK32",
        country: "Korea"
      },
      specifications: {
        screenSize: "32 inch",
        resolution: "1920x1080",
        touchScreen: true,
        processor: "Intel Core i5-10400",
        ram: "8GB DDR4",
        storage: "256GB SSD",
        operatingSystem: "Windows 10 Pro",
        connectivity: {
          wifi: true,
          ethernet: true,
          bluetooth: false,
          usb: "4x USB 3.0",
          hdmi: true
        },
        peripherals: ["Camera", "Card Reader", "Printer", "Barcode Scanner"]
      },
      softwareInfo: {
        kioskApplication: {
          appName: "Hospital Kiosk System",
          appVersion: "2.1.0",
          lastUpdate: new Date("2024-01-15")
        }
      },
      location: {
        department: "Khoa Khám bệnh",
        floor: "Tầng 1",
        room: "Phòng chờ A",
        position: "Cạnh quầy lễ tân"
      },
      purchaseInfo: {
        purchaseDate: new Date("2023-12-01"),
        supplier: "Công ty TNHH Thiết bị Y tế Việt Nam",
        purchasePrice: 35000000,
        invoiceNumber: "INV-2023-1201",
        warrantyPeriod: 24,
        warrantyEndDate: new Date("2025-12-01")
      },
      installationInfo: {
        installationDate: new Date("2024-01-05"),
        installationNotes: "Lắp đặt thành công, đã test đầy đủ chức năng",
        acceptanceDate: new Date("2024-01-06")
      },
      maintenanceSchedule: {
        frequency: "quarterly",
        lastMaintenanceDate: new Date("2024-01-01"),
        nextMaintenanceDate: new Date("2024-04-01")
      },
      networkInfo: {
        ipAddress: "192.168.1.100",
        macAddress: "AA:BB:CC:DD:EE:01",
        hostname: "KIOSK-BV001-01"
      },
      monitoring: {
        isMonitored: true,
        monitoringUrl: "http://monitoring.hospital.vn/device/KIOSK-001",
        healthStatus: "healthy"
      },
      status: "active",
      qrCode: "QR-KIOSK-001",
      tags: ["Priority", "Main Hall"],
      notes: "Thiết bị chính tại sảnh A"
    },
    {
      deviceCode: "KIOSK-002",
      serialNumber: "KSK27-2024-002",
      deviceType: "KIOSK_27inch",
      manufacturer: {
        name: "LG",
        model: "Digital Kiosk DK27",
        country: "Korea"
      },
      specifications: {
        screenSize: "27 inch",
        resolution: "1920x1080",
        touchScreen: true,
        processor: "Intel Core i3-10100",
        ram: "4GB DDR4",
        storage: "128GB SSD",
        operatingSystem: "Windows 10 Pro",
        connectivity: {
          wifi: true,
          ethernet: true,
          bluetooth: false,
          usb: "2x USB 3.0",
          hdmi: true
        }
      },
      status: "active"
    }
  ],

  // ==================== WORK_STATUS ====================
  work_status: [
    {
      statusCode: "WS001",
      relatedEntity: {
        entityType: "hospital",
        entityName: "Bệnh viện Đa khoa Trung ương Quảng Nam"
      },
      workingType: "with_hospital",
      currentStatus: {
        status: "in_progress",
        phase: "deployment",
        percentage: 75,
        priority: "high"
      },
      timeline: {
        plannedStartDate: new Date("2024-01-01"),
        plannedEndDate: new Date("2024-02-28"),
        actualStartDate: new Date("2024-01-05"),
        estimatedHours: 160,
        actualHours: 120
      },
      hospitalWorkInfo: {
        hospitalName: "Bệnh viện Đa khoa Trung ương Quảng Nam",
        contactPerson: {
          name: "BS. Nguyễn Văn An",
          position: "Giám đốc",
          phone: "0905 123 456",
          email: "director.bv001@hospital.vn"
        },
        workType: "installation",
        location: "Khoa Khám bệnh - Tầng 1",
        requirements: [
          "Lắp đặt 2 máy KIOSK tại sảnh chính",
          "Cấu hình kết nối với hệ thống HIS",
          "Đào tạo nhân viên sử dụng"
        ],
        deliverables: [
          {
            name: "Lắp đặt thiết bị",
            description: "Hoàn thành lắp đặt 2 máy KIOSK",
            dueDate: new Date("2024-01-15"),
            status: "delivered"
          },
          {
            name: "Tích hợp HIS",
            description: "Kết nối với hệ thống quản lý bệnh viện",
            dueDate: new Date("2024-02-01"),
            status: "in_progress"
          }
        ]
      },
      checkpoints: [
        {
          name: "Khảo sát hiện trường",
          description: "Khảo sát vị trí lắp đặt và hạ tầng",
          dueDate: new Date("2024-01-05"),
          completedDate: new Date("2024-01-05"),
          status: "completed"
        },
        {
          name: "Lắp đặt thiết bị",
          description: "Lắp đặt và test thiết bị",
          dueDate: new Date("2024-01-15"),
          completedDate: new Date("2024-01-14"),
          status: "completed"
        }
      ],
      tags: ["Urgent", "VIP Hospital"],
      notes: "Dự án triển khai cho bệnh viện trọng điểm"
    }
  ],

  // ==================== DEV_TASKS ====================
  dev_tasks: [
    {
      taskCode: "TASK-2024-001",
      title: "Phát triển module đăng ký khám online qua KIOSK",
      description: "Xây dựng chức năng cho phép bệnh nhân đăng ký khám bệnh trực tiếp trên máy KIOSK, bao gồm: chọn khoa khám, chọn bác sĩ, chọn thời gian, và in phiếu khám.",
      taskType: "feature",
      requester: {
        userName: "Nguyễn Văn Admin",
        department: "Management",
        requestDate: new Date("2024-01-10")
      },
      relatedHospital: {
        hospitalName: "Bệnh viện Đa khoa Trung ương Quảng Nam",
        department: "Khoa Khám bệnh"
      },
      priority: "high",
      status: "in_progress",
      requirements: {
        functionalRequirements: [
          {
            id: "FR001",
            requirement: "Hiển thị danh sách các khoa khám có sẵn",
            priority: "must_have",
            completed: true
          },
          {
            id: "FR002",
            requirement: "Cho phép chọn bác sĩ theo khoa",
            priority: "must_have",
            completed: true
          },
          {
            id: "FR003",
            requirement: "Hiển thị lịch khám của bác sĩ",
            priority: "must_have",
            completed: false
          },
          {
            id: "FR004",
            requirement: "In phiếu khám sau khi đăng ký thành công",
            priority: "must_have",
            completed: false
          }
        ],
        acceptanceCriteria: [
          {
            criteria: "Thời gian load danh sách khoa < 2 giây",
            verified: false
          },
          {
            criteria: "Giao diện thân thiện với người cao tuổi",
            verified: false
          },
          {
            criteria: "Hỗ trợ đa ngôn ngữ (Việt/Anh)",
            verified: false
          }
        ]
      },
      assignment: {
        assignedTeam: "Frontend Team",
        assignedDate: new Date("2024-01-12")
      },
      timeline: {
        requestedDeadline: new Date("2024-02-15"),
        estimatedStartDate: new Date("2024-01-15"),
        estimatedEndDate: new Date("2024-02-10"),
        actualStartDate: new Date("2024-01-15"),
        estimatedHours: 80
      },
      development: {
        repository: "https://github.com/hospital/kiosk-system",
        branch: "feature/online-registration",
        techStack: ["React", "Node.js", "MongoDB", "Express"],
        architecture: "Microservices"
      },
      testing: {
        testPlan: "Test toàn bộ flow đăng ký khám từ đầu đến cuối",
        testEnvironment: "UAT Environment",
        testCases: [
          {
            caseId: "TC001",
            scenario: "Đăng ký khám thành công",
            expectedResult: "Nhận được phiếu khám",
            status: "pending"
          }
        ]
      },
      tags: ["UI/UX", "Priority", "Hospital Integration"],
      version: "2.2.0",
      estimatedCost: 15000000,
      notes: "Tính năng quan trọng cho Q1/2024"
    },
    {
      taskCode: "TASK-2024-002",
      title: "Fix bug màn hình KIOSK bị đơ khi in phiếu",
      description: "Khắc phục lỗi màn hình KIOSK bị treo khi thực hiện in phiếu khám. Lỗi xảy ra ngẫu nhiên khoảng 1/10 lần in.",
      taskType: "bug",
      requester: {
        userName: "Trần Văn Kỹ Thuật",
        department: "Technical",
        requestDate: new Date("2024-01-20")
      },
      relatedDevice: {
        deviceCode: "KIOSK-001",
        deviceType: "KIOSK_32inch"
      },
      priority: "urgent",
      severity: "major",
      status: "assigned",
      timeline: {
        requestedDeadline: new Date("2024-01-25"),
        estimatedHours: 8
      },
      tags: ["Bug", "Printing", "Critical"]
    }
  ],

  // ==================== WORK_HISTORY ====================
  work_history: [
    {
      historyType: "device_installed",
      relatedEntities: [
        {
          entityType: "device",
          entityName: "KIOSK-001"
        },
        {
          entityType: "hospital",
          entityName: "Bệnh viện Đa khoa Trung ương Quảng Nam"
        }
      ],
      action: {
        actionName: "Lắp đặt thiết bị KIOSK",
        actionDescription: "Hoàn thành lắp đặt và cấu hình KIOSK 32 inch tại sảnh chính",
        performedAt: new Date("2024-01-05T14:30:00"),
        duration: 180
      },
      workDetails: {
        workType: "installation",
        workLocation: "hospital",
        hospital: {
          hospitalName: "Bệnh viện Đa khoa Trung ương Quảng Nam",
          department: "Khoa Khám bệnh"
        },
        devices: [
          {
            deviceCode: "KIOSK-001",
            actionPerformed: "Lắp đặt và cấu hình"
          }
        ]
      },
      outcomes: {
        result: "success",
        feedback: "Thiết bị hoạt động tốt, nhân viên hài lòng",
        nextSteps: ["Đào tạo nhân viên sử dụng", "Theo dõi trong 1 tuần đầu"]
      },
      visibility: "internal",
      notes: "Lắp đặt thuận lợi, không gặp vấn đề kỹ thuật"
    },
    {
      historyType: "task_created",
      relatedEntities: [
        {
          entityType: "task",
          entityName: "TASK-2024-001"
        }
      ],
      action: {
        actionName: "Tạo task mới",
        actionDescription: "Tạo yêu cầu phát triển module đăng ký khám online",
        performedAt: new Date("2024-01-10T09:00:00")
      },
      taskInfo: {
        taskTitle: "Phát triển module đăng ký khám online qua KIOSK",
        taskStatus: "submitted",
        priority: "high"
      },
      changes: {
        summary: "Tạo task phát triển tính năng mới cho hệ thống KIOSK"
      },
      visibility: "public"
    },
    {
      historyType: "meeting_completed",
      relatedEntities: [
        {
          entityType: "hospital",
          entityName: "Bệnh viện Đa khoa Trung ương Quảng Nam"
        }
      ],
      action: {
        actionName: "Họp với bệnh viện",
        actionDescription: "Họp bàn về kế hoạch triển khai phase 2",
        performedAt: new Date("2024-01-18T14:00:00"),
        duration: 120
      },
      workDetails: {
        workType: "meeting",
        workLocation: "hospital",
        participants: [
          {
            userName: "Nguyễn Văn Admin",
            role: "Project Manager"
          },
          {
            userName: "BS. Nguyễn Văn An",
            role: "Hospital Director"
          }
        ]
      },
      communicationLog: {
        method: "meeting",
        subject: "Kế hoạch triển khai phase 2",
        content: "Thảo luận về việc mở rộng hệ thống KIOSK sang các khoa khác"
      },
      outcomes: {
        result: "success",
        nextSteps: [
          "Khảo sát thêm 3 khoa",
          "Lập kế hoạch chi tiết",
          "Báo giá cho phase 2"
        ]
      },
      visibility: "internal"
    },
    {
      historyType: "issue_reported",
      relatedEntities: [
        {
          entityType: "device",
          entityName: "KIOSK-001"
        }
      ],
      action: {
        actionName: "Báo lỗi thiết bị",
        actionDescription: "Màn hình KIOSK bị đơ khi in phiếu",
        performedAt: new Date("2024-01-20T10:30:00")
      },
      workDetails: {
        workType: "support",
        devices: [
          {
            deviceCode: "KIOSK-001",
            actionPerformed: "Kiểm tra lỗi"
          }
        ]
      },
      technicalDetails: {
        errorLog: [
          {
            errorCode: "PRINT_TIMEOUT",
            errorMessage: "Printer connection timeout after 30 seconds",
            occurredAt: new Date("2024-01-20T10:25:00")
          }
        ]
      },
      visibility: "internal",
      notes: "Lỗi xảy ra ngẫu nhiên, cần investigate thêm"
    }
  ]
};

// ==================== EXPORT FUNCTIONS ====================

/**
 * Hàm seed data vào MongoDB
 * @param {Object} db - MongoDB database instance
 */
async function seedDatabase(db) {
  try {
    console.log('🌱 Starting database seeding...');
    
    // Seed từng collection
    for (const [collectionName, data] of Object.entries(seedData)) {
      console.log(`\n📦 Seeding collection: ${collectionName}`);
      
      // Clear existing data (optional)
      await db.collection(collectionName).deleteMany({});
      console.log(`  ✓ Cleared existing data`);
      
      // Insert new data
      if (data.length > 0) {
        const result = await db.collection(collectionName).insertMany(data);
        console.log(`  ✓ Inserted ${result.insertedCount} documents`);
      }
    }
    
    console.log('\n✅ Database seeding completed successfully!');
    return true;
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    throw error;
  }
}

/**
 * Hàm validate data trước khi seed
 */
function validateSeedData() {
  const collections = Object.keys(seedData);
  console.log('🔍 Validating seed data...');
  console.log(`  - Found ${collections.length} collections:`, collections);
  
  for (const [collection, data] of Object.entries(seedData)) {
    console.log(`  - ${collection}: ${data.length} documents`);
  }
  
  return true;
}

// Export cho sử dụng trong Node.js
module.exports = {
  seedData,
  seedDatabase,
  validateSeedData
};

// ==================== STANDALONE EXECUTION ====================
// Chạy trực tiếp file này để seed database

if (require.main === module) {
  const { MongoClient } = require('mongodb');
  
  // Configuration
  const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017';
  const DATABASE_NAME = process.env.DB_NAME || 'task_management_crm';
  
  async function main() {
    let client;
    
    try {
      // Validate data
      validateSeedData();
      
      // Connect to MongoDB
      console.log('\n🔗 Connecting to MongoDB...');
      client = new MongoClient(MONGODB_URI);
      await client.connect();
      console.log('✓ Connected to MongoDB');
      
      // Select database
      const db = client.db(DATABASE_NAME);
      console.log(`✓ Using database: ${DATABASE_NAME}`);
      
      // Seed database
      await seedDatabase(db);
      
    } catch (error) {
      console.error('❌ Fatal error:', error);
      process.exit(1);
    } finally {
      if (client) {
        await client.close();
        console.log('\n👋 Disconnected from MongoDB');
      }
    }
  }
  
  // Run the script
  main();
}