// Script để import dữ liệu mẫu vào MongoDB
// Chạy: node import_sample_data.js

const { MongoClient } = require('mongodb');
const fs = require('fs');

// Cấu hình kết nối MongoDB
const MONGODB_URI = 'mongodb://localhost:27017';
const DATABASE_NAME = 'work_management_db';

async function importSampleData() {
    const client = new MongoClient(MONGODB_URI);
    
    try {
        await client.connect();
        console.log('Đã kết nối đến MongoDB');
        
        const db = client.db(DATABASE_NAME);
        
        // Đọc dữ liệu mẫu
        const sampleData = JSON.parse(fs.readFileSync('sample_data.json', 'utf8'));
        
        // Import từng collection
        for (const [collectionName, documents] of Object.entries(sampleData)) {
            if (documents && documents.length > 0) {
                const collection = db.collection(collectionName);
                
                // Xóa dữ liệu cũ (nếu có)
                await collection.deleteMany({});
                
                // Insert dữ liệu mới
                const result = await collection.insertMany(documents);
                console.log(`✓ Đã import ${result.insertedCount} documents vào collection '${collectionName}'`);
            }
        }
        
        console.log('\n🎉 Import dữ liệu mẫu thành công!');
        
        // Hiển thị thống kê
        console.log('\n📊 Thống kê dữ liệu:');
        for (const collectionName of Object.keys(sampleData)) {
            const count = await db.collection(collectionName).countDocuments();
            console.log(`   ${collectionName}: ${count} documents`);
        }
        
    } catch (error) {
        console.error('Lỗi khi import dữ liệu:', error);
    } finally {
        await client.close();
        console.log('\nĐã đóng kết nối MongoDB');
    }
}

// Chạy script
importSampleData();