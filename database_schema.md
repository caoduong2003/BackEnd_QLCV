# Database Schema - Phần mềm quản lý làm việc kết hợp To-Do Task và CRM

## Tổng quan
Database NoSQL (MongoDB) được thiết kế cho hệ thống quản lý làm việc kết hợp To-Do Task và CRM với các đối tượng chính:
- Bệnh viện
- Người phụ trách (với các role khác nhau)
- Thiết bị phần cứng
- Trạng thái làm việc
- Lịch sử làm việc
- Yêu cầu task cho dev

## Collections

### 1. hospitals (Bệnh viện)
```json
{
  "_id": "ObjectId",
  "hospitalId": "string", // Mã bệnh viện duy nhất
  "name": "string", // Tên bệnh viện
  "address": {
    "street": "string",
    "ward": "string",
    "district": "string",
    "city": "string",
    "province": "string",
    "zipCode": "string"
  },
  "contactInfo": {
    "phone": "string",
    "email": "string",
    "website": "string",
    "fax": "string"
  },
  "hospitalInfo": {
    "type": "string", // Loại bệnh viện: "public", "private", "specialized"
    "level": "string", // Hạng bệnh viện: "I", "II", "III", "special"
    "bedCount": "number",
    "departments": ["string"], // Danh sách các khoa
    "establishedDate": "Date",
    "licenseNumber": "string"
  },
  "contractInfo": {
    "contractId": "string",
    "startDate": "Date",
    "endDate": "Date",
    "status": "string", // "active", "expired", "pending", "terminated"
    "servicePackage": "string"
  },
  "technicalContact": {
    "primaryContactId": "ObjectId", // Reference to users collection
    "secondaryContactId": "ObjectId",
    "emergencyContact": "string"
  },
  "status": "string", // "active", "inactive", "maintenance"
  "notes": "string",
  "createdAt": "Date",
  "updatedAt": "Date",
  "createdBy": "ObjectId", // Reference to users collection
  "updatedBy": "ObjectId"
}
```

### 2. users (Người phụ trách)
```json
{
  "_id": "ObjectId",
  "userId": "string", // Mã nhân viên duy nhất
  "username": "string",
  "email": "string",
  "password": "string", // Hashed password
  "personalInfo": {
    "firstName": "string",
    "lastName": "string",
    "fullName": "string",
    "phone": "string",
    "avatar": "string", // URL to avatar image
    "dateOfBirth": "Date",
    "address": {
      "street": "string",
      "ward": "string",
      "district": "string",
      "city": "string",
      "province": "string"
    }
  },
  "role": "string", // "sp_admin", "admin", "employee"
  "permissions": ["string"], // Danh sách quyền cụ thể
  "department": "string",
  "position": "string",
  "employeeInfo": {
    "employeeId": "string",
    "startDate": "Date",
    "endDate": "Date",
    "salary": "number",
    "workingHours": {
      "start": "string", // "08:00"
      "end": "string", // "17:00"
      "workingDays": ["string"] // ["monday", "tuesday", ...]
    }
  },
  "assignedHospitals": ["ObjectId"], // Reference to hospitals collection
  "skills": ["string"],
  "certifications": [
    {
      "name": "string",
      "issuer": "string",
      "issueDate": "Date",
      "expiryDate": "Date"
    }
  ],
  "status": "string", // "active", "inactive", "suspended"
  "lastLogin": "Date",
  "createdAt": "Date",
  "updatedAt": "Date",
  "createdBy": "ObjectId",
  "updatedBy": "ObjectId"
}
```

### 3. devices (Thiết bị phần cứng)
```json
{
  "_id": "ObjectId",
  "deviceId": "string", // Mã thiết bị duy nhất
  "serialNumber": "string",
  "deviceType": "string", // "KIOSK_32INCH", "KIOSK_27INCH"
  "model": "string",
  "manufacturer": "string",
  "specifications": {
    "screenSize": "string", // "32inch", "27inch"
    "resolution": "string",
    "os": "string",
    "cpu": "string",
    "ram": "string",
    "storage": "string",
    "connectivity": ["string"] // ["wifi", "ethernet", "bluetooth"]
  },
  "location": {
    "hospitalId": "ObjectId", // Reference to hospitals collection
    "department": "string",
    "room": "string",
    "floor": "string",
    "coordinates": {
      "x": "number",
      "y": "number"
    }
  },
  "installation": {
    "installedDate": "Date",
    "installedBy": "ObjectId", // Reference to users collection
    "warrantyStartDate": "Date",
    "warrantyEndDate": "Date",
    "maintenanceSchedule": "string" // "monthly", "quarterly", "yearly"
  },
  "status": "string", // "active", "inactive", "maintenance", "error", "offline"
  "healthStatus": {
    "lastPing": "Date",
    "uptime": "number", // in seconds
    "cpuUsage": "number",
    "memoryUsage": "number",
    "diskUsage": "number",
    "temperature": "number"
  },
  "software": {
    "currentVersion": "string",
    "lastUpdate": "Date",
    "availableUpdates": ["string"]
  },
  "assignedTo": "ObjectId", // Reference to users collection
  "notes": "string",
  "createdAt": "Date",
  "updatedAt": "Date",
  "createdBy": "ObjectId",
  "updatedBy": "ObjectId"
}
```

### 4. work_statuses (Trạng thái làm việc)
```json
{
  "_id": "ObjectId",
  "statusId": "string",
  "userId": "ObjectId", // Reference to users collection
  "hospitalId": "ObjectId", // Reference to hospitals collection
  "deviceId": "ObjectId", // Reference to devices collection (optional)
  "workType": "string", // "DEV_WORK", "HOSPITAL_WORK"
  "status": "string", // "working", "completed", "paused", "cancelled", "pending"
  "priority": "string", // "low", "normal", "high", "urgent"
  "workDetails": {
    "title": "string",
    "description": "string",
    "category": "string", // "installation", "maintenance", "repair", "training", "support"
    "estimatedHours": "number",
    "actualHours": "number"
  },
  "timeline": {
    "startDate": "Date",
    "endDate": "Date",
    "estimatedCompletionDate": "Date",
    "actualCompletionDate": "Date"
  },
  "location": {
    "isOnSite": "boolean",
    "address": "string",
    "coordinates": {
      "latitude": "number",
      "longitude": "number"
    }
  },
  "team": {
    "leaderId": "ObjectId", // Reference to users collection
    "memberIds": ["ObjectId"], // Reference to users collection
    "externalContractors": [
      {
        "name": "string",
        "company": "string",
        "contact": "string"
      }
    ]
  },
  "progress": {
    "percentage": "number", // 0-100
    "milestones": [
      {
        "name": "string",
        "description": "string",
        "dueDate": "Date",
        "completedDate": "Date",
        "status": "string" // "pending", "completed", "overdue"
      }
    ]
  },
  "resources": {
    "requiredTools": ["string"],
    "requiredMaterials": [
      {
        "name": "string",
        "quantity": "number",
        "unit": "string"
      }
    ],
    "budget": "number",
    "actualCost": "number"
  },
  "notes": "string",
  "attachments": [
    {
      "fileName": "string",
      "fileUrl": "string",
      "fileType": "string",
      "uploadedBy": "ObjectId",
      "uploadedAt": "Date"
    }
  ],
  "createdAt": "Date",
  "updatedAt": "Date",
  "createdBy": "ObjectId",
  "updatedBy": "ObjectId"
}
```

### 5. work_history (Lịch sử làm việc)
```json
{
  "_id": "ObjectId",
  "historyId": "string",
  "workStatusId": "ObjectId", // Reference to work_statuses collection
  "userId": "ObjectId", // Reference to users collection
  "hospitalId": "ObjectId", // Reference to hospitals collection
  "deviceId": "ObjectId", // Reference to devices collection (optional)
  "action": "string", // "created", "updated", "completed", "cancelled", "paused", "resumed"
  "actionDetails": {
    "previousValue": "object", // Giá trị trước khi thay đổi
    "newValue": "object", // Giá trị sau khi thay đổi
    "changedFields": ["string"], // Danh sách các field đã thay đổi
    "reason": "string" // Lý do thay đổi
  },
  "workSession": {
    "checkInTime": "Date",
    "checkOutTime": "Date",
    "breakTime": "number", // in minutes
    "actualWorkTime": "number", // in minutes
    "location": {
      "checkInLocation": {
        "latitude": "number",
        "longitude": "number",
        "address": "string"
      },
      "checkOutLocation": {
        "latitude": "number",
        "longitude": "number",
        "address": "string"
      }
    }
  },
  "workCompleted": {
    "tasksCompleted": ["string"],
    "issuesEncountered": ["string"],
    "solutionsApplied": ["string"],
    "qualityRating": "number", // 1-5
    "clientFeedback": "string"
  },
  "media": {
    "photos": [
      {
        "url": "string",
        "caption": "string",
        "timestamp": "Date"
      }
    ],
    "videos": [
      {
        "url": "string",
        "caption": "string",
        "duration": "number",
        "timestamp": "Date"
      }
    ],
    "documents": [
      {
        "url": "string",
        "fileName": "string",
        "fileType": "string",
        "timestamp": "Date"
      }
    ]
  },
  "timestamp": "Date",
  "createdBy": "ObjectId",
  "ipAddress": "string",
  "userAgent": "string"
}
```

### 6. dev_tasks (Yêu cầu task cho dev)
```json
{
  "_id": "ObjectId",
  "taskId": "string", // Mã task duy nhất
  "title": "string",
  "description": "string",
  "taskType": "string", // "bug_fix", "feature", "enhancement", "maintenance", "urgent_fix"
  "priority": "string", // "low", "normal", "high", "critical"
  "status": "string", // "open", "in_progress", "testing", "completed", "cancelled", "on_hold"
  "requester": {
    "userId": "ObjectId", // Reference to users collection
    "hospitalId": "ObjectId", // Reference to hospitals collection (optional)
    "requestDate": "Date",
    "contactInfo": {
      "phone": "string",
      "email": "string",
      "preferredContactMethod": "string"
    }
  },
  "assignment": {
    "assignedTo": "ObjectId", // Reference to users collection
    "assignedBy": "ObjectId", // Reference to users collection
    "assignedDate": "Date",
    "teamMembers": ["ObjectId"], // Reference to users collection
    "estimatedHours": "number",
    "actualHours": "number"
  },
  "technical": {
    "affectedSystems": ["string"], // "kiosk_app", "backend_api", "database", "network"
    "affectedDevices": ["ObjectId"], // Reference to devices collection
    "environment": "string", // "development", "staging", "production"
    "reproductionSteps": ["string"],
    "expectedBehavior": "string",
    "actualBehavior": "string",
    "errorMessages": ["string"],
    "logFiles": [
      {
        "fileName": "string",
        "fileUrl": "string",
        "timestamp": "Date"
      }
    ]
  },
  "timeline": {
    "requestedDate": "Date",
    "expectedCompletionDate": "Date",
    "actualStartDate": "Date",
    "actualCompletionDate": "Date",
    "lastUpdated": "Date"
  },
  "testing": {
    "testingRequired": "boolean",
    "testingEnvironment": "string",
    "testCases": [
      {
        "description": "string",
        "expectedResult": "string",
        "actualResult": "string",
        "status": "string", // "pass", "fail", "pending"
        "testedBy": "ObjectId",
        "testedDate": "Date"
      }
    ],
    "userAcceptanceTest": {
      "required": "boolean",
      "status": "string", // "pending", "passed", "failed"
      "testedBy": "ObjectId",
      "testedDate": "Date",
      "feedback": "string"
    }
  },
  "resolution": {
    "solution": "string",
    "codeChanges": [
      {
        "fileName": "string",
        "changeType": "string", // "added", "modified", "deleted"
        "description": "string",
        "commitHash": "string"
      }
    ],
    "deploymentNotes": "string",
    "rollbackPlan": "string"
  },
  "communication": {
    "comments": [
      {
        "commentId": "string",
        "userId": "ObjectId",
        "comment": "string",
        "timestamp": "Date",
        "isInternal": "boolean"
      }
    ],
    "statusUpdates": [
      {
        "previousStatus": "string",
        "newStatus": "string",
        "reason": "string",
        "updatedBy": "ObjectId",
        "timestamp": "Date"
      }
    ]
  },
  "attachments": [
    {
      "fileName": "string",
      "fileUrl": "string",
      "fileType": "string",
      "fileSize": "number",
      "uploadedBy": "ObjectId",
      "uploadedAt": "Date",
      "description": "string"
    }
  ],
  "relatedTasks": ["ObjectId"], // Reference to other dev_tasks
  "tags": ["string"],
  "createdAt": "Date",
  "updatedAt": "Date",
  "createdBy": "ObjectId",
  "updatedBy": "ObjectId"
}
```

## Indexes đề xuất

### hospitals
- `hospitalId` (unique)
- `status`
- `contractInfo.status`
- `createdAt`

### users
- `userId` (unique)
- `email` (unique)
- `username` (unique)
- `role`
- `status`
- `assignedHospitals`

### devices
- `deviceId` (unique)
- `serialNumber` (unique)
- `deviceType`
- `location.hospitalId`
- `status`
- `assignedTo`

### work_statuses
- `statusId` (unique)
- `userId`
- `hospitalId`
- `deviceId`
- `workType`
- `status`
- `priority`
- `timeline.startDate`
- `timeline.endDate`

### work_history
- `workStatusId`
- `userId`
- `hospitalId`
- `timestamp`
- `action`

### dev_tasks
- `taskId` (unique)
- `status`
- `priority`
- `taskType`
- `assignment.assignedTo`
- `requester.userId`
- `requester.hospitalId`
- `timeline.requestedDate`
- `timeline.expectedCompletionDate`

## Quan hệ giữa các Collections

1. **hospitals** ↔ **users**: Many-to-Many (qua assignedHospitals)
2. **hospitals** ↔ **devices**: One-to-Many
3. **users** ↔ **work_statuses**: One-to-Many
4. **devices** ↔ **work_statuses**: One-to-Many (optional)
5. **work_statuses** ↔ **work_history**: One-to-Many
6. **users** ↔ **dev_tasks**: Many-to-Many (requester, assignedTo, teamMembers)
7. **hospitals** ↔ **dev_tasks**: One-to-Many (optional)
8. **devices** ↔ **dev_tasks**: Many-to-Many (affectedDevices)

## Ghi chú
- Tất cả các collection đều có các trường audit: `createdAt`, `updatedAt`, `createdBy`, `updatedBy`
- Sử dụng ObjectId của MongoDB làm khóa chính
- Các reference giữa collections sử dụng ObjectId
- Hỗ trợ soft delete bằng cách thêm field `deletedAt` khi cần
- Tất cả các enum values nên được định nghĩa rõ ràng trong application layer