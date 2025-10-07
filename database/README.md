# Database Schema - Hệ thống Quản lý Công việc & CRM

## Tổng quan
Database được thiết kế cho hệ thống quản lý công việc kết hợp To-do task và CRM, sử dụng NoSQL (MongoDB). Hệ thống quản lý thông tin bệnh viện, nhân viên, thiết bị KIOSK, và theo dõi công việc với dev team.

## Cấu trúc thư mục
```
database/
├── schemas/              # Schema definitions cho các collections
│   ├── hospitals.schema.json
│   ├── users.schema.json
│   ├── devices.schema.json
│   ├── work_status.schema.json
│   ├── work_history.schema.json
│   └── dev_tasks.schema.json
├── seeds/               # Seed data mẫu
└── docs/               # Tài liệu bổ sung
```

## Collections

### 1. Hospitals (Bệnh viện)
- **Mục đích**: Lưu trữ thông tin các bệnh viện
- **Schema file**: `hospitals.schema.json`
- **Các trường chính**:
  - `hospitalCode`: Mã bệnh viện (unique)
  - `hospitalName`: Tên bệnh viện
  - `hospitalType`: Loại hình (công lập/tư nhân/quốc tế/chuyên khoa)
  - `address`: Địa chỉ chi tiết
  - `contact`: Thông tin liên hệ
  - `devices`: Danh sách thiết bị đã lắp đặt
  - `assignedUsers`: Nhân viên phụ trách
  - `contractInfo`: Thông tin hợp đồng

### 2. Users (Người phụ trách)
- **Mục đích**: Quản lý người dùng và phân quyền
- **Schema file**: `users.schema.json`
- **Các role**:
  - `sp_admin`: Super Admin
  - `admin`: Admin
  - `employee`: Nhân viên
  - `manager`: Quản lý
  - `support`: Hỗ trợ
- **Các trường chính**:
  - `employeeCode`: Mã nhân viên (unique)
  - `username`: Tên đăng nhập
  - `role`: Vai trò trong hệ thống
  - `permissions`: Quyền hạn chi tiết
  - `assignedHospitals`: Bệnh viện được phân công
  - `workingArea`: Khu vực làm việc

### 3. Devices (Thiết bị phần cứng)
- **Mục đích**: Quản lý thiết bị KIOSK
- **Schema file**: `devices.schema.json`
- **Các loại thiết bị**:
  - KIOSK 32 inch
  - KIOSK 27 inch
  - KIOSK 22 inch
  - Tablet
  - Other
- **Các trường chính**:
  - `deviceCode`: Mã thiết bị (unique)
  - `serialNumber`: Số serial
  - `deviceType`: Loại thiết bị
  - `hospitalId`: Bệnh viện lắp đặt
  - `specifications`: Thông số kỹ thuật
  - `maintenanceSchedule`: Lịch bảo trì
  - `monitoring`: Giám sát từ xa

### 4. Work Status (Trạng thái làm việc)
- **Mục đích**: Quản lý trạng thái làm việc với DEV và Bệnh viện
- **Schema file**: `work_status.schema.json`
- **Loại công việc**:
  - `with_dev`: Làm việc với DEV
  - `with_hospital`: Làm việc với viện
  - `internal`: Nội bộ
- **Các trạng thái**:
  - not_started, in_progress, pending
  - waiting_approval, approved, rejected
  - completed, cancelled, on_hold
- **Các trường chính**:
  - `statusCode`: Mã trạng thái
  - `workingType`: Loại công việc
  - `currentStatus`: Trạng thái hiện tại
  - `devWorkInfo`: Thông tin làm việc với dev
  - `hospitalWorkInfo`: Thông tin làm việc với viện

### 5. Work History (Lịch sử làm việc)
- **Mục đích**: Lưu trữ lịch sử hoạt động
- **Schema file**: `work_history.schema.json`
- **Các loại sự kiện**:
  - Task: created, updated, completed
  - Status: changed
  - Device: installed, maintained
  - Issue: reported, resolved
  - Training: conducted
- **Các trường chính**:
  - `historyType`: Loại sự kiện
  - `action`: Chi tiết hành động
  - `changes`: Chi tiết thay đổi
  - `workDetails`: Chi tiết công việc
  - `performanceMetrics`: Chỉ số hiệu suất

### 6. Dev Tasks (Yêu cầu task cho dev)
- **Mục đích**: Quản lý yêu cầu task cho dev team
- **Schema file**: `dev_tasks.schema.json`
- **Các loại task**:
  - feature, bug, improvement
  - hotfix, refactor, documentation
  - research, testing
- **Các trạng thái task**:
  - draft → submitted → reviewing
  - approved → assigned → in_progress
  - dev_complete → testing → uat
  - ready_deploy → deployed → completed
- **Các trường chính**:
  - `taskCode`: Mã task (unique)
  - `taskType`: Loại task
  - `requirements`: Yêu cầu chi tiết
  - `assignment`: Phân công
  - `development`: Thông tin phát triển
  - `testing`: Thông tin testing
  - `deployment`: Thông tin triển khai

## Relationships (Quan hệ giữa các collections)

```
Hospitals ←→ Users (many-to-many)
    ↓         ↓
Devices   Work Status
    ↓         ↓
Work History ←→ Dev Tasks
```

### Chi tiết quan hệ:
1. **Hospitals ↔ Users**: 
   - Một bệnh viện có nhiều nhân viên phụ trách
   - Một nhân viên có thể phụ trách nhiều bệnh viện

2. **Hospitals → Devices**: 
   - Một bệnh viện có nhiều thiết bị
   - Một thiết bị thuộc về một bệnh viện

3. **Work Status** liên kết với:
   - Hospitals (thông qua hospitalWorkInfo)
   - Users (thông qua assignees)
   - Dev Tasks (thông qua dependencies)

4. **Work History** ghi lại lịch sử của tất cả các đối tượng

5. **Dev Tasks** được tạo từ yêu cầu của:
   - Users (requester)
   - Liên quan đến Hospitals và Devices

## Indexes (Chỉ mục)

### Các index quan trọng:
- **Unique indexes**: hospitalCode, employeeCode, deviceCode, taskCode
- **Text search indexes**: Cho tìm kiếm full-text
- **Compound indexes**: Cho queries phức tạp
- **Performance indexes**: status, priority, dates

## Security & Permissions

### Hệ thống phân quyền:
```javascript
permissions: [
  "hospitals.create", "hospitals.read", "hospitals.update", "hospitals.delete",
  "devices.create", "devices.read", "devices.update", "devices.delete",
  "users.create", "users.read", "users.update", "users.delete",
  "tasks.create", "tasks.read", "tasks.update", "tasks.delete", "tasks.assign",
  "reports.view", "reports.export",
  "system.config"
]
```

### Role-based access:
- **sp_admin**: Full access
- **admin**: Quản lý users, hospitals, devices
- **manager**: Quản lý tasks, reports
- **employee**: CRUD tasks được assign
- **support**: Read-only + create tickets

## Best Practices

### 1. Data Validation
- Sử dụng schema validation của MongoDB
- Required fields được đánh dấu rõ ràng
- Enum cho các giá trị cố định

### 2. Naming Convention
- Collections: snake_case (work_history)
- Fields: camelCase (hospitalName)
- Codes: UPPERCASE với prefix (BV001, TASK-2024-001)

### 3. Timestamps
- Tất cả collections có metadata với createdAt, updatedAt
- Sử dụng Date type của MongoDB

### 4. References
- Sử dụng ObjectId cho references
- Lưu thêm tên/mã để query nhanh khi cần

### 5. Soft Delete
- Work History có field isDeleted
- Không xóa data quan trọng, chỉ đánh dấu

## Migration & Seeding

### Tạo database:
```javascript
use task_management_crm
```

### Import schemas:
```javascript
// Sử dụng MongoDB Compass hoặc mongosh
// Import từng schema file vào collection tương ứng
```

### Seed data:
```javascript
// Run seed scripts từ thư mục seeds/
node seeds/seed.js
```

## Monitoring & Maintenance

### Các metrics cần theo dõi:
- Collection size
- Index usage
- Query performance
- Connection pool

### Backup strategy:
- Daily backup cho production
- Point-in-time recovery
- Replica set cho high availability

## API Endpoints (Gợi ý)

### RESTful endpoints:
```
GET    /api/hospitals
POST   /api/hospitals
GET    /api/hospitals/:id
PUT    /api/hospitals/:id
DELETE /api/hospitals/:id

GET    /api/users
POST   /api/users
GET    /api/users/:id
PUT    /api/users/:id
DELETE /api/users/:id

GET    /api/devices
POST   /api/devices
GET    /api/devices/:id
PUT    /api/devices/:id
DELETE /api/devices/:id

GET    /api/tasks
POST   /api/tasks
GET    /api/tasks/:id
PUT    /api/tasks/:id
DELETE /api/tasks/:id
PATCH  /api/tasks/:id/status

GET    /api/work-status
POST   /api/work-status
GET    /api/work-status/:id
PUT    /api/work-status/:id

GET    /api/work-history
POST   /api/work-history
```

## Tích hợp với Frontend

### Suggested tech stack:
- **Backend**: Node.js + Express + Mongoose
- **Frontend**: React/Vue.js + Material-UI/Ant Design
- **Real-time**: Socket.io cho notifications
- **Auth**: JWT + refresh tokens
- **File storage**: S3/MinIO cho attachments

## Roadmap

### Phase 1: Core Features ✅
- [x] Hospital management
- [x] User management với roles
- [x] Device tracking
- [x] Task management
- [x] Work status tracking
- [x] History logging

### Phase 2: Advanced Features (Tương lai)
- [ ] Dashboard & Analytics
- [ ] Notification system
- [ ] Email integration
- [ ] Mobile app
- [ ] Advanced reporting
- [ ] AI-powered insights
- [ ] Integration với third-party tools

## Support & Documentation

### Cấu trúc JSON Schema:
Mỗi schema file chứa:
- `collectionName`: Tên collection
- `description`: Mô tả collection
- `schema`: Chi tiết các fields
- `indexes`: Danh sách indexes

### Validation Rules:
- `required`: Field bắt buộc
- `unique`: Giá trị duy nhất
- `enum`: Giá trị trong danh sách
- `min/max`: Giới hạn số
- `ref`: Reference đến collection khác

---
**Version**: 1.0.0  
**Last Updated**: 2024  
**Author**: System Administrator