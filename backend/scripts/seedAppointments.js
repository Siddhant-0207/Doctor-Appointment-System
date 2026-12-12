const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const userModel = require('../models/userModel');
const doctorModel = require('../models/doctorModel');
const appointmentModel = require('../models/appointmentModel');

const seedData = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI;
    if (!mongoUri) {
      console.error('MONGODB_URI not found in .env');
      process.exit(1);
    }

    await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 10000 });
    console.log('Connected to MongoDB Atlas');

    // 1. Get doctors from DB
    const doctors = await doctorModel.find({});
    if (doctors.length === 0) {
      console.log('No doctors found. Please run seedDoctors.js first.');
      process.exit(1);
    }
    console.log(`Found ${doctors.length} doctors`);

    // 2. Clear existing sample appointments if any
    await appointmentModel.deleteMany({});
    console.log('Cleared old appointments');

    // 3. Create or find patient users
    const samplePatients = [
      {
        name: 'Avinash Kumar',
        email: 'avinash.kumar@example.com',
        dob: '1993-06-15', // Age ~31
        gender: 'Male',
        phone: '+91 98765 43210'
      },
      {
        name: 'Neha Sharma',
        email: 'neha.sharma@example.com',
        dob: '2000-03-22', // Age ~24
        gender: 'Female',
        phone: '+91 98112 23344'
      },
      {
        name: 'Rahul Verma',
        email: 'rahul.verma@example.com',
        dob: '1995-11-10', // Age ~29
        gender: 'Male',
        phone: '+91 97234 56789'
      },
      {
        name: 'Pooja Patel',
        email: 'pooja.patel@example.com',
        dob: '1999-08-04', // Age ~25
        gender: 'Female',
        phone: '+91 96543 21098'
      }
    ];

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('Patient@123', salt);

    const savedPatients = [];
    for (const pat of samplePatients) {
      let user = await userModel.findOne({ email: pat.email });
      if (!user) {
        user = await userModel.create({
          name: pat.name,
          email: pat.email,
          password: hashedPassword,
          role: 'patient',
          dob: pat.dob,
          gender: pat.gender,
          phone: pat.phone,
          image: '/doctors/doc1.png'
        });
      } else {
        user.dob = pat.dob;
        user.role = 'patient';
        await user.save();
      }
      savedPatients.push(user);
    }
    console.log(`Ensured ${savedPatients.length} patient accounts in DB`);

    // 4. Create 6 realistic appointments
    const p1 = savedPatients[0]; // Avinash Kumar
    const p2 = savedPatients[1]; // Neha Sharma
    const p3 = savedPatients[2]; // Rahul Verma
    const p4 = savedPatients[3]; // Pooja Patel

    const doc1 = doctors[0]; // Dr. Rajesh Sharma
    const doc2 = doctors[1] || doctors[0]; // Dr. Ananya Iyer
    const doc3 = doctors[2] || doctors[0]; // Dr. Sneha Patel
    const doc4 = doctors[4] || doctors[0]; // Dr. Meera Nambiar

    const appointmentsToInsert = [
      {
        userId: p1._id,
        doctorId: doc1._id,
        slotDate: '5_10_2026',
        slotTime: '12:00 PM',
        userData: {
          _id: p1._id,
          name: p1.name,
          email: p1.email,
          dob: p1.dob,
          gender: p1.gender,
          image: p1.image
        },
        doctorData: {
          _id: doc1._id,
          name: doc1.name,
          email: doc1.email,
          speciality: doc1.speciality,
          image: doc1.image,
          fees: doc1.fees
        },
        amount: doc1.fees,
        date: Date.now() - 1000 * 60 * 60 * 2,
        cancelled: false,
        payment: true,
        isCompleted: false
      },
      {
        userId: p2._id,
        doctorId: doc2._id,
        slotDate: '26_9_2026',
        slotTime: '11:00 AM',
        userData: {
          _id: p2._id,
          name: p2.name,
          email: p2.email,
          dob: p2.dob,
          gender: p2.gender,
          image: p2.image
        },
        doctorData: {
          _id: doc2._id,
          name: doc2.name,
          email: doc2.email,
          speciality: doc2.speciality,
          image: doc2.image,
          fees: doc2.fees
        },
        amount: doc2.fees,
        date: Date.now() - 1000 * 60 * 60 * 24,
        cancelled: true,
        payment: false,
        isCompleted: false
      },
      {
        userId: p3._id,
        doctorId: doc3._id,
        slotDate: '23_9_2026',
        slotTime: '01:00 PM',
        userData: {
          _id: p3._id,
          name: p3.name,
          email: p3.email,
          dob: p3.dob,
          gender: p3.gender,
          image: p3.image
        },
        doctorData: {
          _id: doc3._id,
          name: doc3.name,
          email: doc3.email,
          speciality: doc3.speciality,
          image: doc3.image,
          fees: doc3.fees
        },
        amount: doc3.fees,
        date: Date.now() - 1000 * 60 * 60 * 48,
        cancelled: false,
        payment: false,
        isCompleted: false
      },
      {
        userId: p4._id,
        doctorId: doc1._id,
        slotDate: '25_9_2026',
        slotTime: '02:00 PM',
        userData: {
          _id: p4._id,
          name: p4.name,
          email: p4.email,
          dob: p4.dob,
          gender: p4.gender,
          image: p4.image
        },
        doctorData: {
          _id: doc1._id,
          name: doc1.name,
          email: doc1.email,
          speciality: doc1.speciality,
          image: doc1.image,
          fees: doc1.fees
        },
        amount: doc1.fees,
        date: Date.now() - 1000 * 60 * 60 * 72,
        cancelled: false,
        payment: true,
        isCompleted: true
      },
      {
        userId: p2._id,
        doctorId: doc1._id,
        slotDate: '23_9_2026',
        slotTime: '11:00 AM',
        userData: {
          _id: p2._id,
          name: p2.name,
          email: p2.email,
          dob: p2.dob,
          gender: p2.gender,
          image: p2.image
        },
        doctorData: {
          _id: doc1._id,
          name: doc1.name,
          email: doc1.email,
          speciality: doc1.speciality,
          image: doc1.image,
          fees: doc1.fees
        },
        amount: doc1.fees,
        date: Date.now() - 1000 * 60 * 60 * 96,
        cancelled: false,
        payment: true,
        isCompleted: true
      },
      {
        userId: p1._id,
        doctorId: doc4._id,
        slotDate: '22_9_2026',
        slotTime: '06:00 PM',
        userData: {
          _id: p1._id,
          name: p1.name,
          email: p1.email,
          dob: p1.dob,
          gender: p1.gender,
          image: p1.image
        },
        doctorData: {
          _id: doc4._id,
          name: doc4.name,
          email: doc4.email,
          speciality: doc4.speciality,
          image: doc4.image,
          fees: doc4.fees
        },
        amount: doc4.fees,
        date: Date.now() - 1000 * 60 * 60 * 120,
        cancelled: false,
        payment: true,
        isCompleted: true
      }
    ];

    await appointmentModel.insertMany(appointmentsToInsert);
    console.log(`Successfully seeded ${appointmentsToInsert.length} appointments!`);

    await mongoose.disconnect();
    console.log('Done.');
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
