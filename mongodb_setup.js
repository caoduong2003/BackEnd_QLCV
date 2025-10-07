// MongoDB Setup Script
// Chạy script này để tạo database và collections với indexes

// Kết nối đến MongoDB
use work_management_db;

// Tạo collections và indexes

// 1. hospitals collection
db.createCollection("hospitals");
db.hospitals.createIndex({ "hospitalId": 1 }, { unique: true });
db.hospitals.createIndex({ "status": 1 });
db.hospitals.createIndex({ "contractInfo.status": 1 });
db.hospitals.createIndex({ "createdAt": 1 });
db.hospitals.createIndex({ "hospitalInfo.type": 1 });
db.hospitals.createIndex({ "hospitalInfo.level": 1 });

// 2. users collection
db.createCollection("users");
db.users.createIndex({ "userId": 1 }, { unique: true });
db.users.createIndex({ "email": 1 }, { unique: true });
db.users.createIndex({ "username": 1 }, { unique: true });
db.users.createIndex({ "role": 1 });
db.users.createIndex({ "status": 1 });
db.users.createIndex({ "assignedHospitals": 1 });
db.users.createIndex({ "department": 1 });

// 3. devices collection
db.createCollection("devices");
db.devices.createIndex({ "deviceId": 1 }, { unique: true });
db.devices.createIndex({ "serialNumber": 1 }, { unique: true });
db.devices.createIndex({ "deviceType": 1 });
db.devices.createIndex({ "location.hospitalId": 1 });
db.devices.createIndex({ "status": 1 });
db.devices.createIndex({ "assignedTo": 1 });
db.devices.createIndex({ "location.hospitalId": 1, "status": 1 });

// 4. work_statuses collection
db.createCollection("work_statuses");
db.work_statuses.createIndex({ "statusId": 1 }, { unique: true });
db.work_statuses.createIndex({ "userId": 1 });
db.work_statuses.createIndex({ "hospitalId": 1 });
db.work_statuses.createIndex({ "deviceId": 1 });
db.work_statuses.createIndex({ "workType": 1 });
db.work_statuses.createIndex({ "status": 1 });
db.work_statuses.createIndex({ "priority": 1 });
db.work_statuses.createIndex({ "timeline.startDate": 1 });
db.work_statuses.createIndex({ "timeline.endDate": 1 });
db.work_statuses.createIndex({ "userId": 1, "status": 1 });
db.work_statuses.createIndex({ "hospitalId": 1, "status": 1 });

// 5. work_history collection
db.createCollection("work_history");
db.work_history.createIndex({ "historyId": 1 }, { unique: true });
db.work_history.createIndex({ "workStatusId": 1 });
db.work_history.createIndex({ "userId": 1 });
db.work_history.createIndex({ "hospitalId": 1 });
db.work_history.createIndex({ "timestamp": 1 });
db.work_history.createIndex({ "action": 1 });
db.work_history.createIndex({ "userId": 1, "timestamp": -1 });
db.work_history.createIndex({ "workStatusId": 1, "timestamp": -1 });

// 6. dev_tasks collection
db.createCollection("dev_tasks");
db.dev_tasks.createIndex({ "taskId": 1 }, { unique: true });
db.dev_tasks.createIndex({ "status": 1 });
db.dev_tasks.createIndex({ "priority": 1 });
db.dev_tasks.createIndex({ "taskType": 1 });
db.dev_tasks.createIndex({ "assignment.assignedTo": 1 });
db.dev_tasks.createIndex({ "requester.userId": 1 });
db.dev_tasks.createIndex({ "requester.hospitalId": 1 });
db.dev_tasks.createIndex({ "timeline.requestedDate": 1 });
db.dev_tasks.createIndex({ "timeline.expectedCompletionDate": 1 });
db.dev_tasks.createIndex({ "status": 1, "priority": 1 });
db.dev_tasks.createIndex({ "assignment.assignedTo": 1, "status": 1 });
db.dev_tasks.createIndex({ "tags": 1 });

// Compound indexes for common queries
db.work_statuses.createIndex({ "userId": 1, "hospitalId": 1, "status": 1 });
db.work_history.createIndex({ "userId": 1, "hospitalId": 1, "timestamp": -1 });
db.dev_tasks.createIndex({ "requester.hospitalId": 1, "status": 1, "priority": 1 });

print("Database và indexes đã được tạo thành công!");
print("Sử dụng lệnh sau để import dữ liệu mẫu:");
print("mongoimport --db work_management_db --collection hospitals --file sample_data.json --jsonArray");