require('dotenv').config();
const bcrypt = require('bcryptjs');
const connectDB = require('../config/db');
const userModel = require('../models/userModel');
const doctorModel = require('../models/doctorModel');

/**
 * Seeds CarePoint with sample doctors matching the frontend mock list.
 * Images are served from the Vite public folder: /doctors/docN.png
 * Run: npm run seed  (from backend/)
 */

const sampleDoctors = [
  {
    name: 'Dr. Richard James',
    email: 'richard.james@carepoint.com',
    image: '/doctors/doc1.png',
    speciality: 'General physician',
    degree: 'MBBS',
    experience: '4 Years',
    about: 'Dr. Richard has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
    fees: 50,
    address: { line1: '17th Cross, Richmond', line2: 'Circle, Ring Road, London' },
    location: 'London'
  },
  {
    name: 'Dr. Emily Larson',
    email: 'emily.larson@carepoint.com',
    image: '/doctors/doc2.png',
    speciality: 'Gynecologist',
    degree: 'MBBS',
    experience: '3 Years',
    about: 'Dr. Emily has a strong commitment to delivering comprehensive medical care.',
    fees: 60,
    address: { line1: '27th Cross, Richmond', line2: 'Circle, Ring Road, London' },
    location: 'London'
  },
  {
    name: 'Dr. Sarah Patel',
    email: 'sarah.patel@carepoint.com',
    image: '/doctors/doc3.png',
    speciality: 'Dermatologist',
    degree: 'MBBS',
    experience: '1 Years',
    about: 'Dr. Sarah focuses on skincare and dermatology treatments.',
    fees: 30,
    address: { line1: '37th Cross, Richmond', line2: 'Circle, Ring Road, London' },
    location: 'London'
  },
  {
    name: 'Dr. Christopher Lee',
    email: 'christopher.lee@carepoint.com',
    image: '/doctors/doc4.png',
    speciality: 'Pediatricians',
    degree: 'MBBS',
    experience: '2 Years',
    about: 'Dr. Christopher loves working with children and toddlers.',
    fees: 40,
    address: { line1: '47th Cross, Richmond', line2: 'Circle, Ring Road, London' },
    location: 'London'
  },
  {
    name: 'Dr. Olivia Carter',
    email: 'olivia.carter@carepoint.com',
    image: '/doctors/doc5.png',
    speciality: 'Neurologist',
    degree: 'MBBS, MD',
    experience: '6 Years',
    about: 'Dr. Olivia is an expert in diagnosing and treating disorders of the nervous system.',
    fees: 80,
    address: { line1: '55th Avenue, Health City', line2: 'East Wing, London' },
    location: 'London'
  },
  {
    name: 'Dr. Andrew Williams',
    email: 'andrew.williams@carepoint.com',
    image: '/doctors/doc6.png',
    speciality: 'Gastroenterologist',
    degree: 'MBBS, MS',
    experience: '5 Years',
    about: 'Dr. Andrew provides comprehensive care for digestive system disorders.',
    fees: 70,
    address: { line1: '12th Block, Medcenter', line2: 'West Wing, London' },
    location: 'London'
  },
  {
    name: 'Dr. Michael Brown',
    email: 'michael.brown@carepoint.com',
    image: '/doctors/doc7.png',
    speciality: 'General physician',
    degree: 'MBBS',
    experience: '8 Years',
    about: 'Dr. Michael ensures you maintain optimal health with preventive checkups.',
    fees: 55,
    address: { line1: '21st Street, Kingsway', line2: 'Central Park, London' },
    location: 'London'
  },
  {
    name: 'Dr. Anthony Green',
    email: 'anthony.green@carepoint.com',
    image: '/doctors/doc8.png',
    speciality: 'Neurologist',
    degree: 'MBBS, MD',
    experience: '10 Years',
    about: 'Dr. Anthony is a seasoned neurologist specializing in complex brain conditions.',
    fees: 90,
    address: { line1: 'Park Avenue, Queen St', line2: 'Sector 5, London' },
    location: 'London'
  },
  {
    name: 'Dr. Sophia Miller',
    email: 'sophia.miller@carepoint.com',
    image: '/doctors/doc9.png',
    speciality: 'Gynecologist',
    degree: 'MBBS, DGO',
    experience: '7 Years',
    about: 'Dr. Sophia specializes in women\'s health and prenatal care.',
    fees: 75,
    address: { line1: 'Baker Street, North', line2: 'Suite 2B, London' },
    location: 'London'
  },
  {
    name: 'Dr. James Wilson',
    email: 'james.wilson@carepoint.com',
    image: '/doctors/doc10.png',
    speciality: 'Dermatologist',
    degree: 'MBBS, MD',
    experience: '5 Years',
    about: 'Dr. James is dedicated to providing advanced skincare solutions and cosmetic treatments.',
    fees: 65,
    address: { line1: '9th Lane, Greenfield', line2: 'West End, London' },
    location: 'London'
  },
  {
    name: 'Dr. Laura Mitchell',
    email: 'laura.mitchell@carepoint.com',
    image: '/doctors/doc11.png',
    speciality: 'Gynecologist',
    degree: 'MBBS, DGO',
    experience: '4 Years',
    about: 'Dr. Laura specializes in women health and reproductive medicine.',
    fees: 55,
    address: { line1: '14th Cross, Oakwood', line2: 'South Park, London' },
    location: 'London'
  },
  {
    name: 'Dr. Arjun Mehta',
    email: 'arjun.mehta@carepoint.com',
    image: '/doctors/doc12.png',
    speciality: 'Pediatricians',
    degree: 'MBBS, DCH',
    experience: '3 Years',
    about: 'Dr. Arjun is passionate about child healthcare and early development.',
    fees: 45,
    address: { line1: '3rd Block, Sunrise', line2: 'North Gate, London' },
    location: 'London'
  },
  {
    name: 'Dr. Daniel Martinez',
    email: 'daniel.martinez@carepoint.com',
    image: '/doctors/doc13.png',
    speciality: 'General physician',
    degree: 'MBBS',
    experience: '6 Years',
    about: 'Dr. Daniel provides holistic primary care with a focus on patient wellness.',
    fees: 50,
    address: { line1: 'Elm Street, Downtown', line2: 'Block A, London' },
    location: 'London'
  },
  {
    name: 'Dr. Priya Sharma',
    email: 'priya.sharma@carepoint.com',
    image: '/doctors/doc14.png',
    speciality: 'Gastroenterologist',
    degree: 'MBBS, DM',
    experience: '9 Years',
    about: 'Dr. Priya is an expert in diagnosing and treating gastrointestinal conditions.',
    fees: 85,
    address: { line1: 'Maple Road, Central', line2: 'Tower B, London' },
    location: 'London'
  }
];

const DEFAULT_DOCTOR_PASSWORD = 'Doctor@123';

const seed = async () => {
  try {
    await connectDB();

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(DEFAULT_DOCTOR_PASSWORD, salt);

    let created = 0;
    let skipped = 0;

    for (const doc of sampleDoctors) {
      const existingDoc = await doctorModel.findOne({ email: doc.email });
      if (existingDoc) {
        skipped += 1;
        continue;
      }

      let user = await userModel.findOne({ email: doc.email });
      if (!user) {
        user = await userModel.create({
          name: doc.name,
          email: doc.email,
          password: hashedPassword,
          role: 'doctor',
          image: doc.image,
          address: doc.address,
          phone: '9000000000'
        });
      }

      await doctorModel.create({
        ...doc,
        userId: user._id,
        available: true,
        slots_booked: {},
        ratings: 0,
        reviewsCount: 0
      });
      created += 1;
    }

    console.log(`CarePoint seed complete. Created: ${created}, Skipped: ${skipped}`);
    console.log(`Default doctor password: ${DEFAULT_DOCTOR_PASSWORD}`);
    process.exit(0);
  } catch (error) {
    console.error('Seed failed:', error);
    process.exit(1);
  }
};

seed();
