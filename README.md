# BackEnd_QLCV - Hệ thống Quản lý Công việc & CRM

Backend phần mềm quản lý công việc kết hợp to-do task và CRM cho team triển khai và team DEV.

## 📋 Mô tả

Hệ thống quản lý công việc tích hợp CRM được thiết kế để:
- Quản lý thông tin bệnh viện (khách hàng)
- Quản lý thiết bị KIOSK (32 inch, 27 inch)
- Theo dõi công việc của nhân viên (làm việc với DEV, làm việc với viện)
- Quản lý task cho DEV team
- Lưu trữ lịch sử làm việc và báo cáo

## 🗄️ Database Schema

Database sử dụng NoSQL (MongoDB) với các collections chính:

### Collections
1. **hospitals** - Quản lý thông tin bệnh viện
2. **users** - Quản lý người dùng và phân quyền
   - Roles: `sp_admin`, `admin`, `staff`
3. **devices** - Quản lý thiết bị KIOSK
   - Types: `KIOSK_32`, `KIOSK_27`
4. **work_histories** - Lịch sử làm việc
   - Types: `work_with_dev`, `work_with_hospital`
5. **dev_tasks** - Yêu cầu task cho DEV team

Chi tiết về database schema xem tại: [database/README.md](database/README.md)

## 📂 Cấu trúc thư mục

```
/workspace
├── database/
│   ├── schemas/              # Database schemas (JSON format)
│   │   ├── hospital.schema.js
│   │   ├── user.schema.js
│   │   ├── device.schema.js
│   │   ├── work_history.schema.js
│   │   └── dev_task.schema.js
│   ├── models/
│   │   └── mongoose/         # Mongoose models
│   │       ├── Hospital.model.js
│   │       ├── User.model.js
│   │       ├── Device.model.js
│   │       ├── WorkHistory.model.js
│   │       ├── DevTask.model.js
│   │       └── index.js
│   ├── constants/
│   │   └── enums.js          # Constants và enums
│   ├── examples/
│   │   ├── sample_data.js    # Dữ liệu mẫu
│   │   └── mongodb_setup.js  # Script setup database
│   ├── package.json
│   └── README.md             # Chi tiết database schema
└── README.md
```

## 🚀 Cài đặt

### 1. Cài đặt dependencies

```bash
cd database
npm install
```

### 2. Cấu hình MongoDB

Thiết lập biến môi trường:

```bash
export MONGODB_URL="mongodb://localhost:27017"
# Hoặc MongoDB Atlas:
# export MONGODB_URL="mongodb+srv://user:password@cluster.mongodb.net"
```

### 3. Setup Database

```bash
# Tạo database, collections và indexes
npm run db:setup

# Insert dữ liệu mẫu
npm run db:seed

# Hoặc reset toàn bộ database (drop & recreate)
npm run db:reset
```

## 💻 Sử dụng

### Với Mongoose

```javascript
const mongoose = require('mongoose');
const { Hospital, User, Device, WorkHistory, DevTask } = require('./database/models/mongoose');

// Kết nối database
await mongoose.connect(process.env.MONGODB_URL + '/work_management_crm');

// Tạo bệnh viện mới
const hospital = new Hospital({
  code: 'BV003',
  name: 'Bệnh viện 108',
  address: {
    street: '1 Trần Hưng Đạo',
    district: 'Quận 1',
    city: 'TP. Hồ Chí Minh'
  },
  status: 'active'
});
await hospital.save();

// Query
const activeHospitals = await Hospital.find({ status: 'active' });
```

### Với MongoDB Native Driver

```javascript
const { MongoClient } = require('mongodb');

const client = new MongoClient(process.env.MONGODB_URL);
await client.connect();
const db = client.db('work_management_crm');

// Insert
await db.collection('hospitals').insertOne({
  code: 'BV003',
  name: 'Bệnh viện 108',
  // ...
});

// Query
const hospitals = await db.collection('hospitals')
  .find({ status: 'active' })
  .toArray();
```

## 🔧 Scripts

```bash
# Setup database
npm run db:setup

# Insert sample data
npm run db:seed

# Drop database (cẩn thận!)
npm run db:drop

# Reset database (drop + setup + seed)
npm run db:reset
```

## 📊 Các đối tượng chính

### 1. Bệnh viện (Hospital)
- Thông tin bệnh viện
- Địa chỉ, liên hệ
- Thông tin hợp đồng
- Danh sách nhân viên phụ trách
- Danh sách thiết bị lắp đặt

### 2. Người phụ trách (User)
- Thông tin cá nhân
- Phân quyền: `sp_admin`, `admin`, `staff`
- Bệnh viện được phân công
- Quyền hạn chi tiết theo module

### 3. Thiết bị (Device)
- KIOSK 32 inch
- KIOSK 27 inch
- Thông số kỹ thuật
- Vị trí lắp đặt
- Lịch sử bảo trì

### 4. Trạng thái công việc
- **Làm việc với DEV**: Các công việc phối hợp với team development
- **Làm việc với Viện**: Các công việc tại bệnh viện (lắp đặt, bảo trì, hỗ trợ)

### 5. Lịch sử làm việc (Work History)
- Ghi nhận chi tiết công việc đã thực hiện
- Thời gian, địa điểm
- Vấn đề gặp phải
- Kết quả công việc
- File đính kèm

### 6. Task cho DEV (Dev Task)
- Quản lý backlog
- Phân loại: bug fix, feature, enhancement, optimization
- Độ ưu tiên: low, medium, high, critical
- Tracking status: backlog → todo → in_progress → in_review → testing → completed
- Sub-tasks và comments
- Testing notes và deployment info

## 🔐 Security

- Mật khẩu được hash bằng bcrypt
- Password field không được return trong API response (select: false)
- Implement RBAC (Role-Based Access Control)
- Field-level permissions

## 📝 License

[Thêm license của bạn]

## 👥 Contributors

[Thêm thông tin contributors]
