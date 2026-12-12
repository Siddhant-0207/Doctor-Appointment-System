require('dotenv').config();
const bcrypt = require('bcryptjs');
const connectDB = require('../config/db');
const userModel = require('../models/userModel');
const doctorModel = require('../models/doctorModel');
const appointmentModel = require('../models/appointmentModel');

/**
 * Seeds CarePoint with sample doctors matching the frontend mock list.
 * Images are served from the Vite public folder: /doctors/docN.png
 * Run: npm run seed  (from backend/)
 */

const sampleDoctors = [
  {
    name: 'Dr. Rajesh Sharma',
    email: 'rajesh.sharma@carepoint.in',
    image: '/doctors/doc1.png',
    speciality: 'General physician',
    degree: 'MBBS, MD',
    experience: '4 Years',
    about: 'Dr. Rajesh has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
    fees: 350,
    address: { line1: '17th Cross, Indiranagar', line2: 'Near Metro Station, Bengaluru' },
    location: 'Bengaluru'
  },
  {
    name: 'Dr. Ananya Iyer',
    email: 'ananya.iyer@carepoint.in',
    image: '/doctors/doc2.png',
    speciality: 'Gynecologist',
    degree: 'MBBS, MS (OB-GYN)',
    experience: '5 Years',
    about: 'Dr. Ananya is dedicated to comprehensive women\'s health, reproductive wellness, and advanced prenatal care.',
    fees: 450,
    address: { line1: 'Linking Road, Bandra West', line2: 'Opposite National College, Mumbai' },
    location: 'Mumbai'
  },
  {
    name: 'Dr. Sneha Patel',
    email: 'sneha.patel@carepoint.in',
    image: '/doctors/doc3.png',
    speciality: 'Dermatologist',
    degree: 'MBBS, MD (Dermatology)',
    experience: '3 Years',
    about: 'Dr. Sneha specializes in modern dermatology, clinical skincare therapies, and hair restoration.',
    fees: 400,
    address: { line1: 'C-Scheme, Ashok Marg', line2: 'Near Statue Circle, Jaipur' },
    location: 'Jaipur'
  },
  {
    name: 'Dr. Rohan Verma',
    email: 'rohan.verma@carepoint.in',
    image: '/doctors/doc4.png',
    speciality: 'Pediatricians',
    degree: 'MBBS, DCH',
    experience: '4 Years',
    about: 'Dr. Rohan loves working with children and toddlers, ensuring compassionate pediatric and adolescent care.',
    fees: 350,
    address: { line1: 'Sector 17-C, City Centre', line2: 'Near Parade Ground, Chandigarh' },
    location: 'Chandigarh'
  },
  {
    name: 'Dr. Meera Nambiar',
    email: 'meera.nambiar@carepoint.in',
    image: '/doctors/doc5.png',
    speciality: 'Neurologist',
    degree: 'MBBS, DM (Neurology)',
    experience: '6 Years',
    about: 'Dr. Meera is an expert in diagnosing and treating complex neurological disorders, epilepsy, and migraines.',
    fees: 500,
    address: { line1: 'Panampilly Nagar, Main Avenue', line2: 'Near Regional Office, Kochi' },
    location: 'Kochi'
  },
  {
    name: 'Dr. Alok Mukherjee',
    email: 'alok.mukherjee@carepoint.in',
    image: '/doctors/doc6.png',
    speciality: 'Gastroenterologist',
    degree: 'MBBS, DM (Gastroenterology)',
    experience: '5 Years',
    about: 'Dr. Alok provides comprehensive medical diagnosis and care for digestive, liver, and gut disorders.',
    fees: 450,
    address: { line1: 'Ballygunge Circular Road', line2: 'Near Phari, South Kolkata' },
    location: 'Kolkata'
  },
  {
    name: 'Dr. Manoj Kumar',
    email: 'manoj.kumar@carepoint.in',
    image: '/doctors/doc7.png',
    speciality: 'General physician',
    degree: 'MBBS, DNB (Family Medicine)',
    experience: '8 Years',
    about: 'Dr. Manoj ensures patients achieve optimal health through regular preventive checkups and lifestyle counseling.',
    fees: 300,
    address: { line1: 'Hazratganj, MG Marg', line2: 'Near General Post Office, Lucknow' },
    location: 'Lucknow'
  },
  {
    name: 'Dr. Amit Deshmukh',
    email: 'amit.deshmukh@carepoint.in',
    image: '/doctors/doc8.png',
    speciality: 'Neurologist',
    degree: 'MBBS, MD, DM',
    experience: '10 Years',
    about: 'Dr. Amit is a senior neurologist specializing in neurovascular interventions and chronic headache management.',
    fees: 500,
    address: { line1: 'Koregaon Park, North Main Road', line2: 'Near Lane 5, Pune' },
    location: 'Pune'
  },
  {
    name: 'Dr. Shalini Kapoor',
    email: 'shalini.kapoor@carepoint.in',
    image: '/doctors/doc9.png',
    speciality: 'Gynecologist',
    degree: 'MBBS, MS, DGO',
    experience: '7 Years',
    about: 'Dr. Shalini specializes in high-risk pregnancies, adolescent gynecology, and reproductive wellness.',
    fees: 400,
    address: { line1: 'Connaught Place, Barakhamba Road', line2: 'Near Metro Gate 2, New Delhi' },
    location: 'New Delhi'
  },
  {
    name: 'Dr. Jayesh Mehta',
    email: 'jayesh.mehta@carepoint.in',
    image: '/doctors/doc10.png',
    speciality: 'Dermatologist',
    degree: 'MBBS, MD (Skin & VD)',
    experience: '5 Years',
    about: 'Dr. Jayesh is dedicated to providing advanced clinical skincare solutions, allergy treatment, and aesthetic care.',
    fees: 450,
    address: { line1: 'CG Road, Navrangpura', line2: 'Opposite Municipal Market, Ahmedabad' },
    location: 'Ahmedabad'
  },
  {
    name: 'Dr. Radhika Sen',
    email: 'radhika.sen@carepoint.in',
    image: '/doctors/doc11.png',
    speciality: 'Gynecologist',
    degree: 'MBBS, DGO',
    experience: '4 Years',
    about: 'Dr. Radhika specializes in women\'s health, preventative oncology screenings, and maternal care.',
    fees: 350,
    address: { line1: 'Salt Lake, Sector 2', line2: 'Near Karunamoyee, Kolkata' },
    location: 'Kolkata'
  },
  {
    name: 'Dr. Arjun Mehta',
    email: 'arjun.mehta@carepoint.in',
    image: '/doctors/doc12.png',
    speciality: 'Pediatricians',
    degree: 'MBBS, DCH, DNB',
    experience: '3 Years',
    about: 'Dr. Arjun is passionate about neonatal and child healthcare, developmental milestones, and immunizations.',
    fees: 350,
    address: { line1: 'Vijay Nagar, AB Road', line2: 'Near Scheme No. 54, Indore' },
    location: 'Indore'
  },
  {
    name: 'Dr. Devendra Rathore',
    email: 'devendra.rathore@carepoint.in',
    image: '/doctors/doc13.png',
    speciality: 'General physician',
    degree: 'MBBS',
    experience: '6 Years',
    about: 'Dr. Devendra provides holistic primary care with a focus on chronic disease management and wellness.',
    fees: 300,
    address: { line1: 'Jubilee Hills, Road No. 36', line2: 'Near Peddamma Temple, Hyderabad' },
    location: 'Hyderabad'
  },
  {
    name: 'Dr. Priya Sharma',
    email: 'priya.sharma@carepoint.in',
    image: '/doctors/doc14.png',
    speciality: 'Gastroenterologist',
    degree: 'MBBS, DM',
    experience: '9 Years',
    about: 'Dr. Priya is an expert in diagnosing and treating advanced gastrointestinal, pancreatic, and biliary conditions.',
    fees: 500,
    address: { line1: 'Anna Nagar, 2nd Avenue', line2: 'Near Roundtana, Chennai' },
    location: 'Chennai'
  }
];

const DEFAULT_DOCTOR_PASSWORD = 'Doctor@123';

const seed = async () => {
  try {
    await connectDB();

    // 1. Clean up old/obsolete foreign doctors and their accounts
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

    const delDocs = await doctorModel.deleteMany({
      $or: [
        { email: { $in: obsoleteEmails } },
        { location: 'London' }
      ]
    });

    const delUsers = await userModel.deleteMany({
      email: { $in: obsoleteEmails },
      role: 'doctor'
    });

    await appointmentModel.deleteMany({
      'doctorData.location': 'London'
    });

    if (delDocs.deletedCount > 0 || delUsers.deletedCount > 0) {
      console.log(`Cleaned up obsolete records: ${delDocs.deletedCount} doctors, ${delUsers.deletedCount} user accounts removed.`);
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(DEFAULT_DOCTOR_PASSWORD, salt);

    let created = 0;
    let updated = 0;

    // 2. Insert or update the 14 Indian doctors
    for (const doc of sampleDoctors) {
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
      } else {
        user.name = doc.name;
        user.image = doc.image;
        user.address = doc.address;
        await user.save();
      }

      const existingDoc = await doctorModel.findOne({ email: doc.email });
      if (existingDoc) {
        existingDoc.name = doc.name;
        existingDoc.speciality = doc.speciality;
        existingDoc.degree = doc.degree;
        existingDoc.experience = doc.experience;
        existingDoc.about = doc.about;
        existingDoc.fees = doc.fees;
        existingDoc.address = doc.address;
        existingDoc.location = doc.location;
        existingDoc.image = doc.image;
        existingDoc.userId = user._id;
        await existingDoc.save();
        updated += 1;
      } else {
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
    }

    console.log(`CarePoint sync complete! Created: ${created}, Updated: ${updated}`);
    console.log(`All 14 Indian doctors are now active in MongoDB.`);
    console.log(`Default doctor password: ${DEFAULT_DOCTOR_PASSWORD}`);
    process.exit(0);
  } catch (error) {
    console.error('Seed failed:', error);
    process.exit(1);
  }
};

seed();
