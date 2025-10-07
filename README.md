# Database Schema - Phần mềm quản lý làm việc kết hợp To-Do Task và CRM

## Tổng quan

Đây là database NoSQL (MongoDB) được thiết kế cho hệ thống quản lý làm việc kết hợp To-Do Task và CRM, phục vụ cho việc quản lý:

- **Bệnh viện**: Thông tin các bệnh viện, hợp đồng, liên hệ
- **Người phụ trách**: Quản lý nhân viên với các role khác nhau (sp_admin, admin, nhân viên)
- **Thiết bị phần cứng**: KIOSK 32inch, 27inch và các thiết bị khác
- **Trạng thái làm việc**: Theo dõi công việc với DEV và với viện
- **Lịch sử làm việc**: Ghi lại toàn bộ quá trình làm việc
- **Yêu cầu task cho dev**: Quản lý các task phát triển và sửa lỗi

## Cấu trúc Database

### Collections chính:

1. **hospitals** - Thông tin bệnh viện
2. **users** - Người phụ trách và nhân viên
3. **devices** - Thiết bị phần cứng
4. **work_statuses** - Trạng thái công việc
5. **work_history** - Lịch sử làm việc
6. **dev_tasks** - Yêu cầu task cho dev

## Cài đặt và Sử dụng

### Yêu cầu hệ thống:
- MongoDB 4.4+
- Node.js 14+
- npm hoặc yarn

### Bước 1: Cài đặt dependencies
```bash
npm install
```

### Bước 2: Khởi tạo database và indexes
```bash
# Sử dụng MongoDB shell
mongosh < mongodb_setup.js
```

### Bước 3: Import dữ liệu mẫu
```bash
npm run setup
```

### Bước 4: Kiểm tra kết nối và dữ liệu
```bash
npm run test-connection
```

## Cấu trúc Files

- `database_schema.md` - Chi tiết schema của tất cả collections
- `sample_data.json` - Dữ liệu mẫu cho demo
- `mongodb_setup.js` - Script tạo database và indexes
- `import_sample_data.js` - Script import dữ liệu mẫu
- `test_connection.js` - Script test kết nối và truy vấn
- `package.json` - Cấu hình Node.js project

## Các truy vấn mẫu

### 1. Lấy danh sách bệnh viện đang hoạt động
```javascript
db.hospitals.find({ status: 'active' })
```

### 2. Tìm nhân viên theo role
```javascript
db.users.find({ role: 'sp_admin' })
```

### 3. Lấy thiết bị theo bệnh viện
```javascript
db.devices.find({ 'location.hospitalId': ObjectId('64a1b2c3d4e5f6789abcdef0') })
```

### 4. Công việc đang thực hiện
```javascript
db.work_statuses.find({ status: 'working' })
```

### 5. Task dev theo priority
```javascript
db.dev_tasks.find({ priority: 'urgent' }).sort({ 'timeline.requestedDate': -1 })
```

### 6. Lịch sử làm việc của nhân viên
```javascript
db.work_history.find({ userId: ObjectId('64a1b2c3d4e5f6789abcdef2') })
  .sort({ timestamp: -1 })
```

## Indexes quan trọng

Database đã được tối ưu với các indexes sau:

### hospitals
- `hospitalId` (unique)
- `status`
- `contractInfo.status`

### users
- `userId`, `email`, `username` (unique)
- `role`, `status`
- `assignedHospitals`

### devices
- `deviceId`, `serialNumber` (unique)
- `deviceType`, `status`
- `location.hospitalId`

### work_statuses
- `statusId` (unique)
- `userId`, `hospitalId`, `deviceId`
- `status`, `priority`
- `timeline.startDate`, `timeline.endDate`

### work_history
- `historyId` (unique)
- `workStatusId`, `userId`
- `timestamp`

### dev_tasks
- `taskId` (unique)
- `status`, `priority`, `taskType`
- `assignment.assignedTo`
- `requester.userId`, `requester.hospitalId`

## Quan hệ giữa Collections

```
hospitals (1) ←→ (N) users (assignedHospitals)
hospitals (1) ←→ (N) devices
hospitals (1) ←→ (N) work_statuses
hospitals (1) ←→ (N) dev_tasks

users (1) ←→ (N) work_statuses
users (1) ←→ (N) work_history
users (1) ←→ (N) dev_tasks

devices (1) ←→ (N) work_statuses
devices (N) ←→ (N) dev_tasks (affectedDevices)

work_statuses (1) ←→ (N) work_history
```

## Mở rộng và Tùy chỉnh

### Thêm fields mới:
1. Cập nhật schema trong `database_schema.md`
2. Thêm dữ liệu mẫu trong `sample_data.json`
3. Cập nhật indexes nếu cần trong `mongodb_setup.js`

### Thêm collection mới:
1. Định nghĩa schema trong `database_schema.md`
2. Thêm indexes trong `mongodb_setup.js`
3. Thêm dữ liệu mẫu trong `sample_data.json`
4. Cập nhật script import

## Bảo mật

- Tất cả passwords được hash bằng bcrypt
- Sử dụng ObjectId cho references
- Audit trail với createdBy, updatedBy, createdAt, updatedAt
- Hỗ trợ soft delete với deletedAt field

## Performance

- Indexes được tối ưu cho các truy vấn thường dùng
- Compound indexes cho complex queries
- Pagination được khuyến nghị cho large datasets
- Aggregation pipeline cho reports

## Liên hệ

Nếu có thắc mắc về database schema hoặc cần hỗ trợ triển khai, vui lòng liên hệ team phát triển.

---

**Lưu ý**: Đây là phiên bản cơ bản của database schema. Các chức năng nghiệp vụ cụ thể sẽ được bổ sung theo yêu cầu của dự án.