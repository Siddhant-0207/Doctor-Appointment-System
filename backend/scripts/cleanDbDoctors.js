const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });
const mongoose = require('mongoose');

async function cleanAndSync() {
  try {
    console.log('Connecting to MongoDB Atlas...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected!');

    const db = mongoose.connection.db;

    // 1. Remove obsolete foreign doctors
    const obsoleteEmails = [
      'richard.james@carepoint.com',
      'emily.larson@carepoint.com',
      'sarah.patel@carepoint.com',
      'christopher.lee@carepoint.com',
      'olivia.carter@carepoint.com',
      'andrew.williams@carepoint.com',
      'michael.brown@carepoint.com',
      'anthony.green@carepoint.com',
      'sophia.miller@carepoint.com',
      'james.wilson@carepoint.com',
      'laura.mitchell@carepoint.com',
      'arjun.mehta@carepoint.com',
      'daniel.martinez@carepoint.com',
      'priya.sharma@carepoint.com'
    ];

    const delDoctorsResult = await db.collection('doctors').deleteMany({
      $or: [
        { email: { $in: obsoleteEmails } },
        { location: 'London' }
      ]
    });

    const delUsersResult = await db.collection('users').deleteMany({
      email: { $in: obsoleteEmails },
      role: 'doctor'
    });

    const delApptsResult = await db.collection('appointments').deleteMany({
      $or: [
        { 'doctorData.location': 'London' },
        { 'userData.email': { $in: obsoleteEmails } }
      ]
    });

    console.log(`Deleted obsolete foreign doctors: ${delDoctorsResult.deletedCount}`);
    console.log(`Deleted obsolete foreign doctor users: ${delUsersResult.deletedCount}`);
    console.log(`Deleted obsolete appointments: ${delApptsResult.deletedCount}`);

    const remainingDoctors = await db.collection('doctors').find({}).toArray();
    console.log(`Remaining active doctors in DB: ${remainingDoctors.length}`);
    remainingDoctors.forEach((d, i) => {
      console.log(`${i + 1}. ${d.name} | ${d.email} | ${d.location} | ₹${d.fees}`);
    });

    process.exit(0);
  } catch (err) {
    console.error('Error during cleanup:', err);
    process.exit(1);
  }
}

cleanAndSync();
