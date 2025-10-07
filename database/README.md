# Database Schema - Hệ thống Quản lý Công việc & CRM

## Tổng quan

Đây là database schema cho hệ thống quản lý công việc kết hợp to-do task và CRM, được thiết kế cho NoSQL database (MongoDB).

## Cấu trúc Collections

### 1. **hospitals** - Quản lý Bệnh viện
Lưu trữ thông tin về các bệnh viện trong hệ thống.

**Các trường chính:**
- `code`: Mã bệnh viện (unique)
- `name`: Tên bệnh viện
- `address`: Địa chỉ chi tiết
- `contact`: Thông tin liên hệ
- `representative`: Người đại diện
- `contractInfo`: Thông tin hợp đồng
- `assignedStaff`: Danh sách nhân viên phụ trách
- `devices`: Danh sách thiết bị lắp đặt
- `status`: Trạng thái (active/inactive/pending)

**Use cases:**
- Quản lý thông tin khách hàng (bệnh viện)
- Theo dõi hợp đồng và trạng thái hợp tác
- Gán nhân viên phụ trách cho từng bệnh viện
- Theo dõi thiết bị lắp đặt tại bệnh viện

---

### 2. **users** - Quản lý Người dùng
Lưu trữ thông tin nhân viên và phân quyền.

**Các roles:**
- `sp_admin`: Super Admin - Quyền cao nhất
- `admin`: Admin - Quản trị viên
- `staff`: Nhân viên

**Các trường chính:**
- `employeeId`: Mã nhân viên (unique)
- `username`: Tên đăng nhập (unique)
- `password`: Mật khẩu (đã mã hóa)
- `role`: Vai trò trong hệ thống
- `profile`: Thông tin cá nhân
- `department`: Phòng ban
- `position`: Chức vụ
- `assignedHospitals`: Danh sách bệnh viện được phân công
- `permissions`: Quyền hạn chi tiết theo module

**Use cases:**
- Quản lý nhân viên
- Phân quyền và kiểm soát truy cập
- Gán nhân viên phụ trách bệnh viện/thiết bị/task
- Theo dõi hoạt động của nhân viên

---

### 3. **devices** - Quản lý Thiết bị
Lưu trữ thông tin các thiết bị KIOSK.

**Loại thiết bị:**
- `KIOSK_32`: KIOSK 32 inch
- `KIOSK_27`: KIOSK 27 inch

**Các trường chính:**
- `serialNumber`: Số serial (unique)
- `deviceCode`: Mã thiết bị (unique)
- `deviceType`: Loại thiết bị
- `specifications`: Thông số kỹ thuật
- `manufacturer`: Thông tin nhà sản xuất
- `warranty`: Thông tin bảo hành
- `currentLocation`: Vị trí hiện tại (bệnh viện)
- `assignedStaff`: Nhân viên phụ trách
- `status`: Trạng thái (active/inactive/maintenance/broken/in_storage)
- `healthStatus`: Tình trạng sức khỏe thiết bị
- `maintenanceHistory`: Lịch sử bảo trì

**Use cases:**
- Quản lý kho thiết bị
- Theo dõi thiết bị lắp đặt tại bệnh viện
- Quản lý bảo trì và sửa chữa
- Theo dõi tình trạng thiết bị

---

### 4. **work_histories** - Lịch sử Làm việc
Ghi nhận lịch sử các công việc đã thực hiện.

**Loại công việc:**
- `work_with_dev`: Làm việc với DEV team
- `work_with_hospital`: Làm việc với Viện

**Các trường chính:**
- `workType`: Loại công việc
- `title`: Tiêu đề
- `description`: Mô tả chi tiết
- `relatedTo`: Liên kết với Hospital/Device/Task
- `assignedStaff`: Nhân viên thực hiện
- `workDate`: Ngày làm việc
- `startTime`, `endTime`, `duration`: Thời gian làm việc
- `status`: Trạng thái (scheduled/in_progress/completed/cancelled/postponed)
- `activities`: Các hoạt động chi tiết
- `issues`: Vấn đề gặp phải
- `outcome`: Kết quả
- `deliverables`: Sản phẩm bàn giao
- `attachments`: File đính kèm
- `feedback`: Đánh giá

**Use cases:**
- Theo dõi lịch sử làm việc của nhân viên
- Báo cáo công việc đã thực hiện
- Phân tích hiệu suất
- Lưu trữ deliverables và documents

---

### 5. **dev_tasks** - Yêu cầu Task cho DEV
Quản lý các task yêu cầu cho DEV team.

**Loại task:**
- `bug_fix`: Sửa lỗi
- `feature`: Tính năng mới
- `enhancement`: Cải tiến
- `optimization`: Tối ưu hóa
- `maintenance`: Bảo trì
- `urgent`: Khẩn cấp

**Độ ưu tiên:**
- `low`, `medium`, `high`, `critical`

**Trạng thái:**
- `backlog` → `todo` → `in_progress` → `in_review` → `testing` → `completed`
- `cancelled`, `on_hold`

**Các trường chính:**
- `taskCode`: Mã task (unique)
- `title`, `description`: Tiêu đề và mô tả
- `taskType`: Loại task
- `priority`: Độ ưu tiên
- `status`: Trạng thái
- `relatedTo`: Liên kết với Hospital/Device/WorkHistory
- `requestedBy`: Người yêu cầu
- `assignedTo`: Dev được assign
- `estimatedHours`, `actualHours`: Thời gian ước tính và thực tế
- `dueDate`: Deadline
- `acceptanceCriteria`: Tiêu chí chấp nhận
- `technicalDetails`: Chi tiết kỹ thuật
- `subTasks`: Các sub-task
- `comments`: Bình luận
- `statusHistory`: Lịch sử thay đổi trạng thái
- `testingNotes`: Ghi chú testing
- `deploymentInfo`: Thông tin deployment

**Use cases:**
- Quản lý backlog và sprint
- Theo dõi tiến độ development
- Phân công task cho dev
- Tracking bug và feature request
- Báo cáo và phân tích

---

## Mối quan hệ giữa các Collections

```
┌─────────────┐
│  hospitals  │
└──────┬──────┘
       │
       ├─────────────────────┐
       │                     │
       ▼                     ▼
┌─────────────┐       ┌─────────────┐
│   users     │       │   devices   │
└──────┬──────┘       └──────┬──────┘
       │                     │
       │    ┌────────────────┴────────────────┐
       │    │                                  │
       ▼    ▼                                  ▼
┌──────────────────┐                  ┌─────────────┐
│  work_histories  │◄─────────────────│  dev_tasks  │
└──────────────────┘                  └─────────────┘
```

### Chi tiết mối quan hệ:

1. **Hospital ↔ Users**: Nhiều-nhiều
   - Một bệnh viện có nhiều nhân viên phụ trách
   - Một nhân viên có thể phụ trách nhiều bệnh viện

2. **Hospital ↔ Devices**: Một-nhiều
   - Một bệnh viện có thể có nhiều thiết bị
   - Một thiết bị chỉ lắp đặt tại một bệnh viện

3. **Users ↔ Devices**: Một-nhiều
   - Một thiết bị có một nhân viên phụ trách chính
   - Một nhân viên có thể phụ trách nhiều thiết bị

4. **Work_Histories** tham chiếu đến:
   - Hospital (nếu làm việc với viện)
   - Device (thiết bị liên quan)
   - Dev_Task (nếu làm việc với dev)
   - User (nhân viên thực hiện)

5. **Dev_Tasks** tham chiếu đến:
   - Hospital (bệnh viện liên quan)
   - Device (thiết bị liên quan)
   - Work_History (công việc trigger task)
   - Users (người yêu cầu và dev assigned)

---

## Indexes

Mỗi collection đã được định nghĩa các indexes để tối ưu performance:

### Hospitals
- `code` (unique)
- `name`
- `status`
- `assignedStaff.userId`

### Users
- `employeeId` (unique)
- `username` (unique)
- `profile.email` (unique)
- `role`
- `status`
- `assignedHospitals.hospitalId`

### Devices
- `serialNumber` (unique)
- `deviceCode` (unique)
- `deviceType`
- `status`
- `currentLocation.hospitalId`
- `assignedStaff.userId`

### Work Histories
- `workType`
- `workDate` (descending)
- `status`
- `assignedStaff.userId`
- `relatedTo.hospitalId`
- `relatedTo.deviceId`
- `relatedTo.taskId`

### Dev Tasks
- `taskCode` (unique)
- `status`
- `priority`
- `taskType`
- `requestedBy.userId`
- `assignedTo.userId`
- `dueDate`
- `relatedTo.hospitalId`
- `relatedTo.deviceId`
- `tags`

---

## Cách sử dụng

### 1. Với MongoDB + Mongoose

```javascript
const mongoose = require('mongoose');

// Import schemas
const hospitalSchema = require('./schemas/hospital.schema');
const userSchema = require('./schemas/user.schema');
// ... other schemas

// Create Mongoose schemas
const Hospital = mongoose.model('Hospital', new mongoose.Schema(
  hospitalSchema.schema, 
  { collection: hospitalSchema.collection }
));

// Sử dụng
const newHospital = new Hospital({
  code: 'BV001',
  name: 'Bệnh viện Bạch Mai',
  // ... other fields
});

await newHospital.save();
```

### 2. Với MongoDB Native Driver

```javascript
const { MongoClient } = require('mongodb');

const client = new MongoClient(url);
await client.connect();

const db = client.db('work_management');

// Insert
await db.collection('hospitals').insertOne({
  code: 'BV001',
  name: 'Bệnh viện Bạch Mai',
  // ... other fields
});

// Query
const hospitals = await db.collection('hospitals')
  .find({ status: 'active' })
  .toArray();
```

---

## Migrations và Seeding

### Tạo indexes ban đầu

```javascript
// Run this after creating collections
const createIndexes = async () => {
  // Hospitals
  await db.collection('hospitals').createIndex({ code: 1 }, { unique: true });
  await db.collection('hospitals').createIndex({ status: 1 });
  
  // Users
  await db.collection('users').createIndex({ employeeId: 1 }, { unique: true });
  await db.collection('users').createIndex({ username: 1 }, { unique: true });
  
  // Devices
  await db.collection('devices').createIndex({ serialNumber: 1 }, { unique: true });
  
  // Dev Tasks
  await db.collection('dev_tasks').createIndex({ taskCode: 1 }, { unique: true });
  
  // ... other indexes
};
```

### Sample Data

Tạo dữ liệu mẫu để test:

```javascript
// Super Admin user
const superAdmin = {
  employeeId: 'EMP001',
  username: 'admin',
  password: 'hashed_password',
  role: 'sp_admin',
  profile: {
    firstName: 'Admin',
    lastName: 'System',
    fullName: 'System Admin',
    email: 'admin@company.com'
  },
  status: 'active'
};

// Hospital sample
const hospital = {
  code: 'BV001',
  name: 'Bệnh viện Bạch Mai',
  address: {
    street: '78 Giải Phóng',
    district: 'Đống Đa',
    city: 'Hà Nội'
  },
  status: 'active'
};
```

---

## Best Practices

### 1. Validation
- Luôn validate dữ liệu trước khi insert/update
- Sử dụng Mongoose schema validation hoặc tự implement

### 2. Transactions
- Sử dụng transactions cho các operations liên quan đến nhiều collections
- Ví dụ: Khi tạo work_history và update device status

### 3. Soft Delete
- Thêm field `deletedAt` nếu cần soft delete
- Tránh delete hard data quan trọng

### 4. Audit Trail
- Sử dụng `metadata.createdBy`, `metadata.updatedBy` để track changes
- Có thể thêm collection `audit_logs` riêng nếu cần chi tiết hơn

### 5. Performance
- Sử dụng projection để chỉ lấy fields cần thiết
- Implement pagination cho list views
- Cache data thường xuyên truy cập

---

## Security

### 1. Password
- Luôn hash password trước khi lưu (bcrypt, argon2)
- Không bao giờ return password trong API response

### 2. Sensitive Data
- Encrypt các thông tin nhạy cảm (số điện thoại, email)
- Implement field-level encryption nếu cần

### 3. Access Control
- Kiểm tra permissions trước mọi operation
- Implement role-based access control (RBAC)

---

## Mở rộng trong tương lai

Các collections có thể bổ sung:
- `notifications` - Thông báo
- `audit_logs` - Log chi tiết
- `reports` - Báo cáo
- `file_storage` - Quản lý file
- `settings` - Cài đặt hệ thống

---

## Liên hệ & Hỗ trợ

Nếu có thắc mắc về database schema, vui lòng liên hệ team development.