# Database Seed Data

## Mô tả
Thư mục này chứa dữ liệu mẫu (seed data) cho database Task Management CRM.

## Cài đặt

### 1. Install dependencies
```bash
cd database/seeds
npm install
```

### 2. Cấu hình kết nối
Copy file `.env.example` thành `.env` và cập nhật thông tin kết nối:
```bash
cp .env.example .env
```

### 3. Chạy seed data
```bash
# Seed với cấu hình mặc định
npm run seed

# Seed cho môi trường development
npm run seed:dev

# Validate data trước khi seed
npm run validate
```

## Dữ liệu mẫu bao gồm

### 1. Hospitals (2 records)
- Bệnh viện Đa khoa Trung ương Quảng Nam
- Bệnh viện Chuyên khoa Nhi Đà Nẵng

### 2. Users (3 records)
- Admin (sp_admin role)
- Kỹ thuật viên (employee role)
- Developer (employee role)

### 3. Devices (2 records)
- KIOSK 32 inch
- KIOSK 27 inch

### 4. Work Status (1 record)
- Trạng thái triển khai tại bệnh viện

### 5. Dev Tasks (2 records)
- Task phát triển tính năng mới
- Task fix bug

### 6. Work History (4 records)
- Lịch sử lắp đặt thiết bị
- Lịch sử tạo task
- Lịch sử meeting
- Lịch sử báo lỗi

## Lưu ý

### Passwords
Tất cả user passwords trong seed data đã được hash. Default passwords:
- Admin: `Admin@123`
- Kỹ thuật: `Tech@123`
- Developer: `Dev@123`

### ObjectId References
Khi seed data, cần lưu ý update các ObjectId reference giữa các collections.

### Clear Data
Script sẽ xóa toàn bộ dữ liệu cũ trước khi seed. Cẩn thận khi chạy trên production!

## Customize Seed Data

Để thêm/sửa dữ liệu mẫu, edit file `seed-data.js`:

```javascript
const seedData = {
  hospitals: [...],
  users: [...],
  // Thêm dữ liệu mới ở đây
};
```

## Troubleshooting

### Connection refused
- Kiểm tra MongoDB đang chạy
- Kiểm tra connection string trong `.env`

### Authentication failed
- Kiểm tra username/password
- Kiểm tra quyền trên database

### Duplicate key error
- Clear database trước khi seed
- Hoặc update logic để handle duplicates

## Scripts hữu ích

### Export data hiện tại
```bash
mongoexport --db=task_management_crm --collection=hospitals --out=hospitals.json
```

### Import từ JSON file
```bash
mongoimport --db=task_management_crm --collection=hospitals --file=hospitals.json
```

### Backup database
```bash
mongodump --db=task_management_crm --out=./backup
```

### Restore database
```bash
mongorestore --db=task_management_crm ./backup/task_management_crm
```