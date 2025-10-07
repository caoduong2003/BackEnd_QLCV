# Database Schema Documentation

## Tổng quan

Database NoSQL được thiết kế cho hệ thống quản lý bệnh viện kết hợp to-do task và CRM. Sử dụng MongoDB với Mongoose ODM.

## ERD (Entity Relationship Diagram)

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│    Hospitals    │    │      Users      │    │     Devices     │
├─────────────────┤    ├─────────────────┤    ├─────────────────┤
│ _id             │    │ _id             │    │ _id             │
│ name            │    │ username        │    │ name            │
│ code            │    │ email           │    │ code            │
│ address         │    │ password        │    │ type            │
│ contact         │    │ personalInfo    │    │ specifications  │
│ type            │    │ role            │    │ location        │
│ level           │    │ permissions     │    │ status          │
│ capacity        │    │ assignedHospitals│   │ healthStatus    │
│ status          │    │ workStatus      │    │ maintenanceHist │
│ devices[]       │    │ isActive        │    │ software[]      │
│ assignedUsers[] │    │ ...             │    │ networkInfo     │
│ ...             │    │                 │    │ warranty        │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │
         │                       │                       │
         │              ┌────────┴────────┐              │
         │              │                 │              │
         │              ▼                 ▼              │
         │    ┌─────────────────┐    ┌─────────────────┐ │
         │    │  WorkStatus     │    │  WorkHistory    │ │
         │    ├─────────────────┤    ├─────────────────┤ │
         │    │ _id             │    │ _id             │ │
         │    │ user            │    │ user            │ │
         │    │ hospital        │    │ hospital        │ │
         │    │ currentStatus   │    │ workType        │ │
         │    │ workType        │    │ title           │ │
         │    │ description     │    │ description     │ │
         │    │ priority        │    │ status          │ │
         │    │ startTime       │    │ priority        │ │
         │    │ endTime         │    │ startTime       │ │
         │    │ relatedTasks[]  │    │ endTime         │ │
         │    │ relatedDevices[]│    │ participants[]  │ │
         │    │ ...             │    │ attachments[]   │ │
         │    └─────────────────┘    │ outcome         │ │
         │                           │ feedback        │ │
         │                           │ tags[]          │ │
         │                           │ ...             │ │
         │                           └─────────────────┘ │
         │                                              │
         │              ┌───────────────────────────────┘
         │              │
         │              ▼
         │    ┌─────────────────┐
         │    │   DevTasks      │
         │    ├─────────────────┤
         │    │ _id             │
         │    │ title           │
         │    │ description     │
         │    │ code            │
         │    │ type            │
         │    │ priority        │
         │    │ status          │
         │    │ hospital        │
         │    │ assignedTo      │
         │    │ createdBy       │
         │    │ relatedDevices[]│
         │    │ estimatedHours  │
         │    │ actualHours     │
         │    │ dueDate         │
         │    │ progress        │
         │    │ subtasks[]      │
         │    │ comments[]      │
         │    │ attachments[]   │
         │    │ testing         │
         │    │ deployment      │
         │    │ acceptanceCrit[]│
         │    │ timeTracking[]  │
         │    │ ...             │
         │    └─────────────────┘
         │
         └─────────────────────────────┐
                                       │
                                       ▼
                              ┌─────────────────┐
                              │  Relationships  │
                              ├─────────────────┤
                              │ Hospital 1:N User│
                              │ Hospital 1:N Device│
                              │ User 1:N WorkStatus│
                              │ User 1:N WorkHistory│
                              │ User 1:N DevTask│
                              │ Device 1:N WorkStatus│
                              │ Device 1:N WorkHistory│
                              │ Device 1:N DevTask│
                              │ DevTask 1:N Comment│
                              │ DevTask 1:N Attachment│
                              │ DevTask 1:N TimeTracking│
                              └─────────────────┘
```

## Chi tiết Schema

### 1. Hospitals Collection

**Mục đích**: Quản lý thông tin các bệnh viện trong hệ thống

```javascript
{
  _id: ObjectId,
  name: String, // required, max 200 chars
  code: String, // required, unique, max 20 chars, uppercase
  address: {
    street: String, // required
    ward: String,
    district: String, // required
    city: String, // required
    postalCode: String
  },
  contact: {
    phone: String, // required
    email: String, // required, lowercase
    website: String
  },
  type: String, // enum: ['public', 'private', 'military', 'university']
  level: String, // enum: ['1', '2', '3', 'special']
  capacity: Number, // min: 0
  establishedYear: Number, // min: 1800
  description: String, // max 1000 chars
  status: String, // enum: ['active', 'inactive', 'maintenance', 'closed']
  coordinates: {
    latitude: Number, // -90 to 90
    longitude: Number // -180 to 180
  },
  devices: [ObjectId], // ref: Device
  assignedUsers: [{
    user: ObjectId, // ref: User
    role: String, // enum: ['sp_admin', 'admin', 'staff']
    assignedAt: Date
  }],
  createdBy: ObjectId, // ref: User, required
  updatedBy: ObjectId, // ref: User
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes**:
- `{ code: 1 }` - Unique
- `{ name: "text", description: "text" }` - Text search
- `{ "address.city": 1, "address.district": 1 }` - Compound
- `{ status: 1 }` - Single field

**Virtuals**:
- `fullAddress`: Tạo địa chỉ đầy đủ từ các trường address

### 2. Users Collection

**Mục đích**: Quản lý người dùng với hệ thống phân quyền

```javascript
{
  _id: ObjectId,
  username: String, // required, unique, 3-50 chars
  email: String, // required, unique, lowercase, email format
  password: String, // required, min 6 chars, hashed
  personalInfo: {
    firstName: String, // required, max 50 chars
    lastName: String, // required, max 50 chars
    phone: String, // required
    avatar: String,
    dateOfBirth: Date,
    gender: String // enum: ['male', 'female', 'other']
  },
  role: String, // enum: ['sp_admin', 'admin', 'staff'], required
  permissions: [String], // enum: various permissions
  assignedHospitals: [{
    hospital: ObjectId, // ref: Hospital, required
    role: String, // enum: ['sp_admin', 'admin', 'staff'], required
    assignedAt: Date,
    isActive: Boolean // default: true
  }],
  workStatus: String, // enum: ['available', 'busy', 'offline', 'on_break']
  lastActive: Date,
  isActive: Boolean, // default: true
  isEmailVerified: Boolean, // default: false
  emailVerificationToken: String,
  passwordResetToken: String,
  passwordResetExpires: Date,
  createdBy: ObjectId, // ref: User
  updatedBy: ObjectId, // ref: User
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes**:
- `{ email: 1 }` - Unique
- `{ username: 1 }` - Unique
- `{ role: 1 }` - Single field
- `{ "assignedHospitals.hospital": 1 }` - Compound

**Virtuals**:
- `fullName`: Kết hợp firstName và lastName

**Methods**:
- `comparePassword(candidatePassword)`: So sánh mật khẩu
- `hasPermission(permission)`: Kiểm tra quyền hạn
- `isAssignedToHospital(hospitalId)`: Kiểm tra gán bệnh viện

### 3. Devices Collection

**Mục đích**: Quản lý thiết bị phần cứng trong hệ thống

```javascript
{
  _id: ObjectId,
  name: String, // required, max 100 chars
  code: String, // required, unique, max 20 chars, uppercase
  type: String, // enum: ['KIOSK_32INCH', 'KIOSK_27INCH', 'TABLET', 'DESKTOP', 'LAPTOP', 'OTHER']
  specifications: {
    screenSize: String, // required for KIOSK/TABLET
    resolution: String, // required for KIOSK/TABLET
    operatingSystem: String, // required, enum: ['Windows', 'Android', 'iOS', 'Linux', 'macOS']
    processor: String,
    memory: String,
    storage: String,
    network: String // enum: ['WiFi', 'Ethernet', 'Both']
  },
  location: {
    hospital: ObjectId, // ref: Hospital, required
    building: String,
    floor: String,
    room: String,
    position: String
  },
  status: String, // enum: ['active', 'inactive', 'maintenance', 'repair', 'retired']
  healthStatus: String, // enum: ['excellent', 'good', 'fair', 'poor', 'critical']
  lastMaintenance: Date,
  nextMaintenance: Date,
  maintenanceHistory: [{
    date: Date, // required
    type: String, // enum: ['routine', 'repair', 'upgrade', 'replacement'], required
    description: String, // required
    performedBy: ObjectId, // ref: User, required
    cost: Number, // min: 0
    notes: String
  }],
  software: [{
    name: String, // required
    version: String, // required
    installedDate: Date,
    lastUpdated: Date,
    isActive: Boolean // default: true
  }],
  networkInfo: {
    ipAddress: String, // IP format validation
    macAddress: String, // MAC format validation
    hostname: String
  },
  warranty: {
    startDate: Date,
    endDate: Date,
    provider: String,
    contactInfo: {
      phone: String,
      email: String
    }
  },
  purchaseInfo: {
    purchaseDate: Date,
    supplier: String,
    price: Number, // min: 0
    invoiceNumber: String
  },
  assignedTo: ObjectId, // ref: User
  createdBy: ObjectId, // ref: User, required
  updatedBy: ObjectId, // ref: User
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes**:
- `{ code: 1 }` - Unique
- `{ type: 1 }` - Single field
- `{ "location.hospital": 1 }` - Compound
- `{ status: 1 }` - Single field
- `{ "networkInfo.ipAddress": 1 }` - Single field

**Virtuals**:
- `fullLocation`: Tạo vị trí đầy đủ
- `warrantyStatus`: Trạng thái bảo hành (valid/expired/unknown)

### 4. WorkStatus Collection

**Mục đích**: Quản lý trạng thái làm việc hiện tại

```javascript
{
  _id: ObjectId,
  user: ObjectId, // ref: User, required
  hospital: ObjectId, // ref: Hospital, required
  currentStatus: String, // enum: ['working_with_dev', 'working_with_hospital', 'available', 'busy', 'offline'], required
  workType: String, // enum: ['development', 'support', 'maintenance', 'training', 'meeting', 'other']
  description: String, // max 500 chars
  priority: String, // enum: ['low', 'medium', 'high', 'urgent']
  estimatedDuration: Number, // in minutes, min: 0
  actualDuration: Number, // in minutes, min: 0
  startTime: Date, // required for working statuses
  endTime: Date, // must be after startTime
  relatedTasks: [ObjectId], // ref: DevTask
  relatedDevices: [ObjectId], // ref: Device
  location: String,
  notes: String, // max 1000 chars
  isActive: Boolean, // default: true
  createdBy: ObjectId, // ref: User, required
  updatedBy: ObjectId, // ref: User
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes**:
- `{ user: 1, hospital: 1 }` - Compound
- `{ currentStatus: 1 }` - Single field
- `{ startTime: 1, endTime: 1 }` - Compound
- `{ workType: 1 }` - Single field
- `{ priority: 1 }` - Single field

**Virtuals**:
- `duration`: Tính thời gian từ startTime và endTime
- `isCompleted`: Kiểm tra đã hoàn thành chưa

### 5. WorkHistory Collection

**Mục đích**: Lưu trữ lịch sử công việc đã thực hiện

```javascript
{
  _id: ObjectId,
  user: ObjectId, // ref: User, required
  hospital: ObjectId, // ref: Hospital, required
  workType: String, // enum: ['development', 'support', 'maintenance', 'training', 'meeting', 'other'], required
  title: String, // required, max 200 chars
  description: String, // required, max 2000 chars
  status: String, // enum: ['completed', 'in_progress', 'cancelled', 'on_hold'], required
  priority: String, // enum: ['low', 'medium', 'high', 'urgent'], required
  startTime: Date, // required
  endTime: Date, // must be after startTime
  estimatedDuration: Number, // in minutes, min: 0
  actualDuration: Number, // in minutes, min: 0
  relatedTasks: [ObjectId], // ref: DevTask
  relatedDevices: [{
    device: ObjectId, // ref: Device, required
    action: String, // enum: ['used', 'maintained', 'repaired', 'configured', 'installed', 'removed'], required
    description: String
  }],
  location: String,
  participants: [{
    user: ObjectId, // ref: User, required
    role: String // enum: ['leader', 'member', 'observer', 'client']
  }],
  attachments: [{
    filename: String, // required
    originalName: String, // required
    mimeType: String, // required
    size: Number, // required
    url: String, // required
    uploadedAt: Date
  }],
  notes: String, // max 2000 chars
  outcome: String, // enum: ['successful', 'partially_successful', 'failed', 'cancelled']
  feedback: {
    rating: Number, // 1-5
    comment: String, // max 1000 chars
    providedBy: ObjectId, // ref: User
    providedAt: Date
  },
  tags: [String], // max 50 chars each
  createdBy: ObjectId, // ref: User, required
  updatedBy: ObjectId, // ref: User
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes**:
- `{ user: 1, hospital: 1 }` - Compound
- `{ workType: 1 }` - Single field
- `{ status: 1 }` - Single field
- `{ priority: 1 }` - Single field
- `{ startTime: 1, endTime: 1 }` - Compound
- `{ tags: 1 }` - Array
- `{ "participants.user": 1 }` - Compound

**Virtuals**:
- `duration`: Tính thời gian từ startTime và endTime
- `isCompleted`: Kiểm tra status === 'completed'
- `isOverdue`: Kiểm tra quá hạn

### 6. DevTasks Collection

**Mục đích**: Quản lý yêu cầu task cho developer

```javascript
{
  _id: ObjectId,
  title: String, // required, max 200 chars
  description: String, // required, max 2000 chars
  code: String, // required, unique, max 20 chars, uppercase
  type: String, // enum: ['bug_fix', 'feature', 'enhancement', 'maintenance', 'documentation', 'testing', 'deployment'], required
  priority: String, // enum: ['low', 'medium', 'high', 'urgent', 'critical'], required
  status: String, // enum: ['pending', 'in_progress', 'review', 'testing', 'completed', 'cancelled', 'on_hold'], required
  hospital: ObjectId, // ref: Hospital, required
  assignedTo: ObjectId, // ref: User, required
  createdBy: ObjectId, // ref: User, required
  relatedDevices: [ObjectId], // ref: Device
  estimatedHours: Number, // min: 0
  actualHours: Number, // min: 0
  dueDate: Date, // required
  startDate: Date,
  completedDate: Date,
  progress: Number, // 0-100, default: 0
  tags: [String], // max 50 chars each
  dependencies: [ObjectId], // ref: DevTask
  subtasks: [{
    title: String, // required, max 200 chars
    description: String, // max 1000 chars
    status: String, // enum: ['pending', 'in_progress', 'completed', 'cancelled']
    assignedTo: ObjectId, // ref: User
    dueDate: Date,
    completedDate: Date
  }],
  comments: [{
    user: ObjectId, // ref: User, required
    content: String, // required, max 1000 chars
    createdAt: Date,
    isInternal: Boolean // default: false
  }],
  attachments: [{
    filename: String, // required
    originalName: String, // required
    mimeType: String, // required
    size: Number, // required
    url: String, // required
    uploadedBy: ObjectId, // ref: User, required
    uploadedAt: Date
  }],
  testing: {
    testCases: [{
      description: String, // required
      expectedResult: String, // required
      actualResult: String,
      status: String, // enum: ['pending', 'passed', 'failed', 'blocked']
      testedBy: ObjectId, // ref: User
      testedAt: Date
    }],
    testEnvironment: String, // enum: ['development', 'staging', 'production', 'local']
    testNotes: String
  },
  deployment: {
    environment: String, // enum: ['development', 'staging', 'production']
    deployedAt: Date,
    deployedBy: ObjectId, // ref: User
    version: String,
    rollbackInfo: {
      canRollback: Boolean,
      rollbackSteps: String,
      rollbackDate: Date
    }
  },
  acceptanceCriteria: [{
    description: String, // required
    isMet: Boolean, // default: false
    verifiedBy: ObjectId, // ref: User
    verifiedAt: Date
  }],
  timeTracking: [{
    user: ObjectId, // ref: User, required
    startTime: Date, // required
    endTime: Date, // required
    description: String, // max 500 chars
    billable: Boolean // default: true
  }],
  updatedBy: ObjectId, // ref: User
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes**:
- `{ code: 1 }` - Unique
- `{ status: 1 }` - Single field
- `{ priority: 1 }` - Single field
- `{ type: 1 }` - Single field
- `{ hospital: 1 }` - Single field
- `{ assignedTo: 1 }` - Single field
- `{ createdBy: 1 }` - Single field
- `{ dueDate: 1 }` - Single field
- `{ tags: 1 }` - Array

**Virtuals**:
- `isOverdue`: Kiểm tra quá hạn
- `daysRemaining`: Số ngày còn lại
- `subtaskCompletion`: Phần trăm hoàn thành subtask

## Relationships

### One-to-Many Relationships

1. **Hospital → Users**: Một bệnh viện có nhiều người dùng được giao
2. **Hospital → Devices**: Một bệnh viện có nhiều thiết bị
3. **User → WorkStatus**: Một người dùng có nhiều trạng thái làm việc
4. **User → WorkHistory**: Một người dùng có nhiều lịch sử công việc
5. **User → DevTasks**: Một người dùng có nhiều task được giao
6. **Device → WorkStatus**: Một thiết bị có thể liên quan đến nhiều trạng thái làm việc
7. **Device → WorkHistory**: Một thiết bị có thể liên quan đến nhiều lịch sử công việc
8. **Device → DevTasks**: Một thiết bị có thể liên quan đến nhiều task

### Many-to-Many Relationships

1. **Users ↔ Hospitals**: Nhiều người dùng có thể được giao cho nhiều bệnh viện
2. **DevTasks ↔ Devices**: Một task có thể liên quan đến nhiều thiết bị và ngược lại

## Data Validation

### Built-in Validations
- Required fields validation
- String length limits
- Number range validation
- Enum value validation
- Email format validation
- Date comparison validation
- Array length validation

### Custom Validations
- Password strength (min 6 characters)
- IP address format validation
- MAC address format validation
- Unique constraint validation
- Cross-reference validation

## Performance Optimizations

### Indexing Strategy
- Single field indexes for frequently queried fields
- Compound indexes for multi-field queries
- Text indexes for search functionality
- Unique indexes for data integrity
- Sparse indexes for optional fields

### Query Optimization
- Use projection to limit returned fields
- Implement pagination for large datasets
- Use aggregation pipeline for complex queries
- Leverage virtual fields for computed properties
- Implement proper error handling

## Security Considerations

### Data Protection
- Password hashing with bcrypt
- JWT token authentication
- Input sanitization and validation
- SQL injection prevention (NoSQL)
- CORS configuration
- Helmet security headers

### Access Control
- Role-based permissions
- Hospital-specific data isolation
- User activity tracking
- Audit trail maintenance

## Backup and Recovery

### Backup Strategy
- Regular automated backups
- Point-in-time recovery capability
- Cross-region backup replication
- Backup integrity verification

### Recovery Procedures
- Database restoration process
- Data consistency checks
- Service recovery protocols
- Rollback procedures

## Monitoring and Maintenance

### Performance Monitoring
- Query performance tracking
- Index usage analysis
- Memory usage monitoring
- Connection pool management

### Maintenance Tasks
- Regular index optimization
- Data cleanup procedures
- Schema migration management
- Performance tuning

## Future Enhancements

### Planned Features
- Real-time notifications
- Advanced reporting
- Data analytics integration
- Mobile API optimization
- Caching layer implementation
- Microservices architecture