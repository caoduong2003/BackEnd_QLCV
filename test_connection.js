// Script kiểm tra kết nối MongoDB và truy vấn dữ liệu mẫu
const { MongoClient } = require('mongodb');

const MONGODB_URI = 'mongodb://localhost:27017';
const DATABASE_NAME = 'work_management_db';

async function testConnection() {
    const client = new MongoClient(MONGODB_URI);
    
    try {
        await client.connect();
        console.log('✅ Kết nối MongoDB thành công!');
        
        const db = client.db(DATABASE_NAME);
        
        // Test các truy vấn mẫu
        console.log('\n🔍 Test các truy vấn mẫu:');
        
        // 1. Lấy danh sách bệnh viện active
        const activeHospitals = await db.collection('hospitals')
            .find({ status: 'active' })
            .project({ hospitalId: 1, name: 1, status: 1 })
            .toArray();
        console.log(`\n1. Bệnh viện đang hoạt động (${activeHospitals.length}):`);
        activeHospitals.forEach(h => console.log(`   - ${h.hospitalId}: ${h.name}`));
        
        // 2. Lấy danh sách nhân viên theo role
        const users = await db.collection('users')
            .find({})
            .project({ userId: 1, 'personalInfo.fullName': 1, role: 1, status: 1 })
            .toArray();
        console.log(`\n2. Danh sách nhân viên (${users.length}):`);
        users.forEach(u => console.log(`   - ${u.userId}: ${u.personalInfo.fullName} (${u.role})`));
        
        // 3. Lấy danh sách thiết bị theo trạng thái
        const devices = await db.collection('devices')
            .find({})
            .project({ deviceId: 1, deviceType: 1, status: 1, 'location.hospitalId': 1 })
            .toArray();
        console.log(`\n3. Danh sách thiết bị (${devices.length}):`);
        devices.forEach(d => console.log(`   - ${d.deviceId}: ${d.deviceType} (${d.status})`));
        
        // 4. Lấy công việc đang thực hiện
        const workInProgress = await db.collection('work_statuses')
            .find({ status: 'working' })
            .project({ statusId: 1, 'workDetails.title': 1, status: 1, priority: 1 })
            .toArray();
        console.log(`\n4. Công việc đang thực hiện (${workInProgress.length}):`);
        workInProgress.forEach(w => console.log(`   - ${w.statusId}: ${w.workDetails.title} (${w.priority})`));
        
        // 5. Lấy task dev theo priority
        const devTasks = await db.collection('dev_tasks')
            .find({})
            .project({ taskId: 1, title: 1, status: 1, priority: 1, taskType: 1 })
            .toArray();
        console.log(`\n5. Dev Tasks (${devTasks.length}):`);
        devTasks.forEach(t => console.log(`   - ${t.taskId}: ${t.title} (${t.status} - ${t.priority})`));
        
        // 6. Thống kê theo collection
        console.log('\n📊 Thống kê database:');
        const collections = ['hospitals', 'users', 'devices', 'work_statuses', 'work_history', 'dev_tasks'];
        for (const collectionName of collections) {
            const count = await db.collection(collectionName).countDocuments();
            console.log(`   ${collectionName}: ${count} documents`);
        }
        
        // 7. Test aggregate query - Thống kê công việc theo bệnh viện
        const workByHospital = await db.collection('work_statuses').aggregate([
            {
                $lookup: {
                    from: 'hospitals',
                    localField: 'hospitalId',
                    foreignField: '_id',
                    as: 'hospital'
                }
            },
            {
                $unwind: '$hospital'
            },
            {
                $group: {
                    _id: '$hospital.name',
                    totalWork: { $sum: 1 },
                    workingCount: {
                        $sum: { $cond: [{ $eq: ['$status', 'working'] }, 1, 0] }
                    },
                    completedCount: {
                        $sum: { $cond: [{ $eq: ['$status', 'completed'] }, 1, 0] }
                    }
                }
            }
        ]).toArray();
        
        console.log('\n📈 Thống kê công việc theo bệnh viện:');
        workByHospital.forEach(stat => {
            console.log(`   ${stat._id}: ${stat.totalWork} công việc (${stat.workingCount} đang làm, ${stat.completedCount} hoàn thành)`);
        });
        
    } catch (error) {
        console.error('❌ Lỗi:', error.message);
    } finally {
        await client.close();
        console.log('\n🔌 Đã đóng kết nối MongoDB');
    }
}

// Chạy test
testConnection();