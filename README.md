# Hospital Management Database - NoSQL

Hệ thống database NoSQL cho phần mềm quản lý làm việc kết hợp to-do task và CRM, được thiết kế đặc biệt cho quản lý bệnh viện.

## Tổng quan

Database này được xây dựng với MongoDB và Node.js, bao gồm các collection chính:

- **Hospitals**: Quản lý thông tin bệnh viện
- **Users**: Quản lý người dùng với các role khác nhau
- **Devices**: Quản lý thiết bị phần cứng (KIOSK, máy tính, v.v.)
- **WorkStatus**: Trạng thái làm việc hiện tại
- **WorkHistory**: Lịch sử công việc
- **DevTasks**: Yêu cầu task cho developer

## Cài đặt

### Yêu cầu hệ thống
- Node.js >= 16.0.0
- MongoDB >= 4.4
- npm hoặc yarn

### Cài đặt dependencies
```bash
npm install
```

### Cấu hình môi trường
```bash
cp .env.example .env
# Chỉnh sửa file .env với thông tin database của bạn
```

### Chạy seed data
```bash
npm run seed
```

### Khởi động server
```bash
npm start
# hoặc cho development
npm run dev
```

## Cấu trúc Database

### 1. Hospitals Collection

Quản lý thông tin các bệnh viện trong hệ thống.

**Schema chính:**
- `name`: Tên bệnh viện (required)
- `code`: Mã bệnh viện (required, unique)
- `address`: Thông tin địa chỉ chi tiết
- `contact`: Thông tin liên hệ (phone, email, website)
- `type`: Loại bệnh viện (public, private, military, university)
- `level`: Cấp bệnh viện (1, 2, 3, special)
- `capacity`: Sức chứa
- `status`: Trạng thái (active, inactive, maintenance, closed)
- `devices`: Danh sách thiết bị
- `assignedUsers`: Người dùng được giao

**Indexes:**
- `code`: Unique index
- `name`, `description`: Text search
- `address.city`, `address.district`: Compound index
- `status`: Single field index

### 2. Users Collection

Quản lý người dùng với hệ thống phân quyền.

**Schema chính:**
- `username`: Tên đăng nhập (required, unique)
- `email`: Email (required, unique)
- `password`: Mật khẩu (hashed)
- `personalInfo`: Thông tin cá nhân
- `role`: Vai trò (sp_admin, admin, staff)
- `permissions`: Danh sách quyền hạn
- `assignedHospitals`: Bệnh viện được giao
- `workStatus`: Trạng thái làm việc hiện tại

**Indexes:**
- `email`: Unique index
- `username`: Unique index
- `role`: Single field index
- `assignedHospitals.hospital`: Compound index

### 3. Devices Collection

Quản lý thiết bị phần cứng trong hệ thống.

**Schema chính:**
- `name`: Tên thiết bị (required)
- `code`: Mã thiết bị (required, unique)
- `type`: Loại thiết bị (KIOSK_32INCH, KIOSK_27INCH, TABLET, v.v.)
- `specifications`: Thông số kỹ thuật chi tiết
- `location`: Vị trí lắp đặt
- `status`: Trạng thái (active, inactive, maintenance, repair, retired)
- `healthStatus`: Tình trạng sức khỏe thiết bị
- `maintenanceHistory`: Lịch sử bảo trì
- `software`: Danh sách phần mềm cài đặt
- `networkInfo`: Thông tin mạng
- `warranty`: Thông tin bảo hành
- `purchaseInfo`: Thông tin mua sắm

**Indexes:**
- `code`: Unique index
- `type`: Single field index
- `location.hospital`: Compound index
- `status`: Single field index
- `networkInfo.ipAddress`: Single field index

### 4. WorkStatus Collection

Quản lý trạng thái làm việc hiện tại của người dùng.

**Schema chính:**
- `user`: Người dùng (required)
- `hospital`: Bệnh viện (required)
- `currentStatus`: Trạng thái hiện tại (working_with_dev, working_with_hospital, available, busy, offline)
- `workType`: Loại công việc (development, support, maintenance, training, meeting, other)
- `description`: Mô tả công việc
- `priority`: Mức độ ưu tiên (low, medium, high, urgent)
- `startTime`: Thời gian bắt đầu
- `endTime`: Thời gian kết thúc
- `relatedTasks`: Task liên quan
- `relatedDevices`: Thiết bị liên quan

**Indexes:**
- `user`, `hospital`: Compound index
- `currentStatus`: Single field index
- `startTime`, `endTime`: Compound index
- `workType`: Single field index
- `priority`: Single field index

### 5. WorkHistory Collection

Lưu trữ lịch sử công việc đã thực hiện.

**Schema chính:**
- `user`: Người thực hiện (required)
- `hospital`: Bệnh viện (required)
- `workType`: Loại công việc (required)
- `title`: Tiêu đề công việc (required)
- `description`: Mô tả chi tiết (required)
- `status`: Trạng thái (completed, in_progress, cancelled, on_hold)
- `priority`: Mức độ ưu tiên (required)
- `startTime`: Thời gian bắt đầu (required)
- `endTime`: Thời gian kết thúc
- `estimatedDuration`: Thời gian ước tính (phút)
- `actualDuration`: Thời gian thực tế (phút)
- `relatedTasks`: Task liên quan
- `relatedDevices`: Thiết bị sử dụng
- `participants`: Người tham gia
- `attachments`: File đính kèm
- `outcome`: Kết quả thực hiện
- `feedback`: Đánh giá phản hồi
- `tags`: Thẻ phân loại

**Indexes:**
- `user`, `hospital`: Compound index
- `workType`: Single field index
- `status`: Single field index
- `priority`: Single field index
- `startTime`, `endTime`: Compound index
- `tags`: Array index
- `participants.user`: Compound index

### 6. DevTasks Collection

Quản lý yêu cầu task cho developer.

**Schema chính:**
- `title`: Tiêu đề task (required)
- `description`: Mô tả chi tiết (required)
- `code`: Mã task (required, unique)
- `type`: Loại task (bug_fix, feature, enhancement, maintenance, documentation, testing, deployment)
- `priority`: Mức độ ưu tiên (low, medium, high, urgent, critical)
- `status`: Trạng thái (pending, in_progress, review, testing, completed, cancelled, on_hold)
- `hospital`: Bệnh viện (required)
- `assignedTo`: Người được giao (required)
- `createdBy`: Người tạo (required)
- `relatedDevices`: Thiết bị liên quan
- `estimatedHours`: Số giờ ước tính
- `actualHours`: Số giờ thực tế
- `dueDate`: Hạn hoàn thành (required)
- `progress`: Tiến độ (0-100%)
- `subtasks`: Danh sách subtask
- `comments`: Bình luận
- `attachments`: File đính kèm
- `testing`: Thông tin testing
- `deployment`: Thông tin triển khai
- `acceptanceCriteria`: Tiêu chí chấp nhận
- `timeTracking`: Theo dõi thời gian

**Indexes:**
- `code`: Unique index
- `status`: Single field index
- `priority`: Single field index
- `type`: Single field index
- `hospital`: Single field index
- `assignedTo`: Single field index
- `createdBy`: Single field index
- `dueDate`: Single field index
- `tags`: Array index

## API Endpoints

### Hospitals
- `GET /api/hospitals` - Lấy danh sách bệnh viện
- `GET /api/hospitals/:id` - Lấy thông tin bệnh viện theo ID
- `POST /api/hospitals` - Tạo bệnh viện mới
- `PUT /api/hospitals/:id` - Cập nhật bệnh viện
- `DELETE /api/hospitals/:id` - Xóa bệnh viện

### Users
- `GET /api/users` - Lấy danh sách người dùng
- `GET /api/users/:id` - Lấy thông tin người dùng theo ID
- `POST /api/users` - Tạo người dùng mới
- `PUT /api/users/:id` - Cập nhật người dùng
- `DELETE /api/users/:id` - Vô hiệu hóa người dùng

### Devices
- `GET /api/devices` - Lấy danh sách thiết bị
- `GET /api/devices/:id` - Lấy thông tin thiết bị theo ID
- `POST /api/devices` - Tạo thiết bị mới
- `PUT /api/devices/:id` - Cập nhật thiết bị
- `DELETE /api/devices/:id` - Xóa thiết bị

### Work Status
- `GET /api/work-status` - Lấy danh sách trạng thái làm việc
- `GET /api/work-status/:id` - Lấy thông tin trạng thái theo ID
- `POST /api/work-status` - Tạo trạng thái làm việc mới
- `PUT /api/work-status/:id` - Cập nhật trạng thái làm việc
- `DELETE /api/work-status/:id` - Xóa trạng thái làm việc

### Work History
- `GET /api/work-history` - Lấy danh sách lịch sử công việc
- `GET /api/work-history/:id` - Lấy thông tin lịch sử theo ID
- `POST /api/work-history` - Tạo lịch sử công việc mới
- `PUT /api/work-history/:id` - Cập nhật lịch sử công việc
- `DELETE /api/work-history/:id` - Xóa lịch sử công việc

### Dev Tasks
- `GET /api/dev-tasks` - Lấy danh sách task
- `GET /api/dev-tasks/:id` - Lấy thông tin task theo ID
- `POST /api/dev-tasks` - Tạo task mới
- `PUT /api/dev-tasks/:id` - Cập nhật task
- `DELETE /api/dev-tasks/:id` - Xóa task
- `POST /api/dev-tasks/:id/comments` - Thêm bình luận

## Query Parameters

### Pagination
- `page`: Trang hiện tại (mặc định: 1)
- `limit`: Số lượng item mỗi trang (mặc định: 10)

### Filtering
- `search`: Tìm kiếm theo từ khóa
- `status`: Lọc theo trạng thái
- `type`: Lọc theo loại
- `priority`: Lọc theo mức độ ưu tiên
- `hospital`: Lọc theo bệnh viện
- `user`: Lọc theo người dùng

## Authentication & Authorization

Hệ thống hỗ trợ 3 loại role:

1. **sp_admin**: Super Admin - Toàn quyền
2. **admin**: Admin - Quản lý bệnh viện được giao
3. **staff**: Nhân viên - Quyền hạn cơ bản

## Security Features

- Password hashing với bcrypt
- JWT token authentication
- CORS configuration
- Helmet security headers
- Input validation với Mongoose
- SQL injection protection (NoSQL)

## Monitoring & Logging

- Health check endpoint: `GET /health`
- Error handling middleware
- Request logging
- Database connection monitoring

## Development

### Scripts
```bash
npm start          # Khởi động production
npm run dev        # Khởi động development với nodemon
npm run seed       # Chạy seed data
npm test           # Chạy tests
```

### Environment Variables
```env
MONGODB_URI=mongodb://localhost:27017/hospital_management
DB_NAME=hospital_management
PORT=3000
NODE_ENV=development
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=7d
ADMIN_EMAIL=admin@hospital.com
ADMIN_PASSWORD=admin123
```

## Contributing

1. Fork repository
2. Tạo feature branch
3. Commit changes
4. Push to branch
5. Tạo Pull Request

## License

MIT License