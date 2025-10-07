/**
 * MongoDB Setup Script
 * Script để tạo database, collections và indexes
 */

const { MongoClient } = require('mongodb');

// Import schemas
const hospitalSchema = require('../schemas/hospital.schema');
const userSchema = require('../schemas/user.schema');
const deviceSchema = require('../schemas/device.schema');
const workHistorySchema = require('../schemas/work_history.schema');
const devTaskSchema = require('../schemas/dev_task.schema');
const sampleData = require('./sample_data');

// MongoDB connection URL
const MONGODB_URL = process.env.MONGODB_URL || 'mongodb://localhost:27017';
const DB_NAME = 'work_management_crm';

/**
 * Create indexes for a collection
 */
async function createIndexes(db, schema) {
  const collection = db.collection(schema.collection);
  
  console.log(`Creating indexes for ${schema.collection}...`);
  
  for (const index of schema.indexes) {
    try {
      const options = index.unique ? { unique: true } : {};
      await collection.createIndex(index.fields, options);
      console.log(`  ✓ Created index:`, index.fields);
    } catch (error) {
      console.error(`  ✗ Error creating index:`, index.fields, error.message);
    }
  }
}

/**
 * Setup database
 */
async function setupDatabase() {
  const client = new MongoClient(MONGODB_URL);

  try {
    // Connect to MongoDB
    console.log('Connecting to MongoDB...');
    await client.connect();
    console.log('✓ Connected to MongoDB\n');

    const db = client.db(DB_NAME);

    // Create collections (if not exist)
    console.log('Creating collections...');
    const schemas = [
      hospitalSchema,
      userSchema,
      deviceSchema,
      workHistorySchema,
      devTaskSchema
    ];

    for (const schema of schemas) {
      try {
        await db.createCollection(schema.collection);
        console.log(`✓ Created collection: ${schema.collection}`);
      } catch (error) {
        if (error.codeName === 'NamespaceExists') {
          console.log(`- Collection already exists: ${schema.collection}`);
        } else {
          throw error;
        }
      }
    }
    console.log('');

    // Create indexes
    console.log('Creating indexes...');
    for (const schema of schemas) {
      await createIndexes(db, schema);
    }
    console.log('');

    console.log('✓ Database setup completed successfully!');
    console.log(`  Database: ${DB_NAME}`);
    console.log(`  Collections: ${schemas.length}`);

  } catch (error) {
    console.error('✗ Error setting up database:', error);
    throw error;
  } finally {
    await client.close();
    console.log('\n✓ Disconnected from MongoDB');
  }
}

/**
 * Insert sample data
 */
async function insertSampleData() {
  const client = new MongoClient(MONGODB_URL);

  try {
    console.log('Connecting to MongoDB...');
    await client.connect();
    console.log('✓ Connected to MongoDB\n');

    const db = client.db(DB_NAME);

    console.log('Inserting sample data...\n');

    // Insert Users
    console.log('Inserting users...');
    const usersResult = await db.collection('users').insertMany(sampleData.users);
    console.log(`✓ Inserted ${usersResult.insertedCount} users\n`);

    // Insert Hospitals
    console.log('Inserting hospitals...');
    const hospitalsResult = await db.collection('hospitals').insertMany(sampleData.hospitals);
    console.log(`✓ Inserted ${hospitalsResult.insertedCount} hospitals\n`);

    // Insert Devices
    console.log('Inserting devices...');
    const devicesResult = await db.collection('devices').insertMany(sampleData.devices);
    console.log(`✓ Inserted ${devicesResult.insertedCount} devices\n`);

    // Insert Work Histories
    console.log('Inserting work histories...');
    const workHistoriesResult = await db.collection('work_histories').insertMany(sampleData.workHistories);
    console.log(`✓ Inserted ${workHistoriesResult.insertedCount} work histories\n`);

    // Insert Dev Tasks
    console.log('Inserting dev tasks...');
    const devTasksResult = await db.collection('dev_tasks').insertMany(sampleData.devTasks);
    console.log(`✓ Inserted ${devTasksResult.insertedCount} dev tasks\n`);

    console.log('✓ Sample data inserted successfully!');

  } catch (error) {
    console.error('✗ Error inserting sample data:', error);
    throw error;
  } finally {
    await client.close();
    console.log('\n✓ Disconnected from MongoDB');
  }
}

/**
 * Drop database (for testing)
 */
async function dropDatabase() {
  const client = new MongoClient(MONGODB_URL);

  try {
    console.log('Connecting to MongoDB...');
    await client.connect();

    console.log(`Dropping database: ${DB_NAME}...`);
    await client.db(DB_NAME).dropDatabase();
    console.log('✓ Database dropped successfully!');

  } catch (error) {
    console.error('✗ Error dropping database:', error);
    throw error;
  } finally {
    await client.close();
    console.log('✓ Disconnected from MongoDB');
  }
}

// Command line interface
const command = process.argv[2];

switch (command) {
  case 'setup':
    setupDatabase();
    break;
  case 'seed':
    insertSampleData();
    break;
  case 'drop':
    dropDatabase();
    break;
  case 'reset':
    (async () => {
      await dropDatabase();
      await setupDatabase();
      await insertSampleData();
    })();
    break;
  default:
    console.log(`
MongoDB Setup Script

Usage:
  node mongodb_setup.js <command>

Commands:
  setup   - Create database, collections and indexes
  seed    - Insert sample data
  drop    - Drop entire database (WARNING: deletes all data!)
  reset   - Drop database and recreate with sample data

Environment Variables:
  MONGODB_URL - MongoDB connection URL (default: mongodb://localhost:27017)

Examples:
  node mongodb_setup.js setup
  node mongodb_setup.js seed
  MONGODB_URL=mongodb://user:pass@host:27017 node mongodb_setup.js setup
    `);
}

module.exports = {
  setupDatabase,
  insertSampleData,
  dropDatabase
};