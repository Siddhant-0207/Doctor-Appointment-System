import React from 'react';
import doc1 from './doc1.png';
import doc2 from './doc2.png';
import doc3 from './doc3.png';
import doc4 from './doc4.png';
import doc5 from './doc5.png';
import doc6 from './doc6.png';
import doc7 from './doc7.png';
import doc8 from './doc8.png';
import doc9 from './doc9.png';
import doc10 from './doc10.png';
import doc11 from './doc11.png';
import doc12 from './doc12.png';
import doc13 from './doc13.png';
import doc14 from './doc14.png';
import hero_doc from './hero_doc.png';
import appointment_img from './appointment_img.png';
import group_doctors from './group_doctors.png';
import { 
  Stethoscope, 
  Brain, 
  Baby, 
  Eye, 
  Heart, 
  Activity 
} from 'lucide-react';

export const assets = {
  hero_doc,
  appointment_img,
  group_doctors
};

export const specialityData = [
  { speciality: 'General physician', icon: <Stethoscope className="w-10 h-10 text-primary mb-2" /> },
  { speciality: 'Gynecologist', icon: <Baby className="w-10 h-10 text-primary mb-2" /> },
  { speciality: 'Dermatologist', icon: <Activity className="w-10 h-10 text-primary mb-2" /> },
  { speciality: 'Pediatricians', icon: <Baby className="w-10 h-10 text-primary mb-2" /> },
  { speciality: 'Neurologist', icon: <Brain className="w-10 h-10 text-primary mb-2" /> },
  { speciality: 'Gastroenterologist', icon: <Heart className="w-10 h-10 text-primary mb-2" /> },
];

export const doctors = [
  {
    _id: 'doc1',
    name: 'Dr. Rajesh Sharma',
    image: doc1,
    speciality: 'General physician',
    degree: 'MBBS, MD',
    experience: '4 Years',
    about: 'Dr. Rajesh has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
    fees: 350,
    address: { line1: '17th Cross, Indiranagar', line2: 'Near Metro Station, Bengaluru' }
  },
  {
    _id: 'doc2',
    name: 'Dr. Ananya Iyer',
    image: doc2,
    speciality: 'Gynecologist',
    degree: 'MBBS, MS (OB-GYN)',
    experience: '5 Years',
    about: 'Dr. Ananya is dedicated to comprehensive women\'s health, reproductive wellness, and advanced prenatal care.',
    fees: 450,
    address: { line1: 'Linking Road, Bandra West', line2: 'Opposite National College, Mumbai' }
  },
  {
    _id: 'doc3',
    name: 'Dr. Sneha Patel',
    image: doc3,
    speciality: 'Dermatologist',
    degree: 'MBBS, MD (Dermatology)',
    experience: '3 Years',
    about: 'Dr. Sneha specializes in modern dermatology, clinical skincare therapies, and hair restoration.',
    fees: 400,
    address: { line1: 'C-Scheme, Ashok Marg', line2: 'Near Statue Circle, Jaipur' }
  },
  {
    _id: 'doc4',
    name: 'Dr. Rohan Verma',
    image: doc4,
    speciality: 'Pediatricians',
    degree: 'MBBS, DCH',
    experience: '4 Years',
    about: 'Dr. Rohan loves working with children and toddlers, ensuring compassionate pediatric and adolescent care.',
    fees: 350,
    address: { line1: 'Sector 17-C, City Centre', line2: 'Near Parade Ground, Chandigarh' }
  },
  {
    _id: 'doc5',
    name: 'Dr. Meera Nambiar',
    image: doc5,
    speciality: 'Neurologist',
    degree: 'MBBS, DM (Neurology)',
    experience: '6 Years',
    about: 'Dr. Meera is an expert in diagnosing and treating complex neurological disorders, epilepsy, and migraines.',
    fees: 500,
    address: { line1: 'Panampilly Nagar, Main Avenue', line2: 'Near Regional Office, Kochi' }
  },
  {
    _id: 'doc6',
    name: 'Dr. Alok Mukherjee',
    image: doc6,
    speciality: 'Gastroenterologist',
    degree: 'MBBS, DM (Gastroenterology)',
    experience: '5 Years',
    about: 'Dr. Alok provides comprehensive medical diagnosis and care for digestive, liver, and gut disorders.',
    fees: 450,
    address: { line1: 'Ballygunge Circular Road', line2: 'Near Phari, South Kolkata' }
  },
  {
    _id: 'doc7',
    name: 'Dr. Manoj Kumar',
    image: doc7,
    speciality: 'General physician',
    degree: 'MBBS, DNB (Family Medicine)',
    experience: '8 Years',
    about: 'Dr. Manoj ensures patients achieve optimal health through regular preventive checkups and lifestyle counseling.',
    fees: 300,
    address: { line1: 'Hazratganj, MG Marg', line2: 'Near General Post Office, Lucknow' }
  },
  {
    _id: 'doc8',
    name: 'Dr. Amit Deshmukh',
    image: doc8,
    speciality: 'Neurologist',
    degree: 'MBBS, MD, DM',
    experience: '10 Years',
    about: 'Dr. Amit is a senior neurologist specializing in neurovascular interventions and chronic headache management.',
    fees: 500,
    address: { line1: 'Koregaon Park, North Main Road', line2: 'Near Lane 5, Pune' }
  },
  {
    _id: 'doc9',
    name: 'Dr. Shalini Kapoor',
    image: doc9,
    speciality: 'Gynecologist',
    degree: 'MBBS, MS, DGO',
    experience: '7 Years',
    about: 'Dr. Shalini specializes in high-risk pregnancies, adolescent gynecology, and reproductive wellness.',
    fees: 400,
    address: { line1: 'Connaught Place, Barakhamba Road', line2: 'Near Metro Gate 2, New Delhi' }
  },
  {
    _id: 'doc10',
    name: 'Dr. Jayesh Mehta',
    image: doc10,
    speciality: 'Dermatologist',
    degree: 'MBBS, MD (Skin & VD)',
    experience: '5 Years',
    about: 'Dr. Jayesh is dedicated to providing advanced clinical skincare solutions, allergy treatment, and aesthetic care.',
    fees: 450,
    address: { line1: 'CG Road, Navrangpura', line2: 'Opposite Municipal Market, Ahmedabad' }
  },
  {
    _id: 'doc11',
    name: 'Dr. Radhika Sen',
    image: doc11,
    speciality: 'Gynecologist',
    degree: 'MBBS, DGO',
    experience: '4 Years',
    about: 'Dr. Radhika specializes in women\'s health, preventative oncology screenings, and maternal care.',
    fees: 350,
    address: { line1: 'Salt Lake, Sector 2', line2: 'Near Karunamoyee, Kolkata' }
  },
  {
    _id: 'doc12',
    name: 'Dr. Arjun Mehta',
    image: doc12,
    speciality: 'Pediatricians',
    degree: 'MBBS, DCH, DNB',
    experience: '3 Years',
    about: 'Dr. Arjun is passionate about neonatal and child healthcare, developmental milestones, and immunizations.',
    fees: 350,
    address: { line1: 'Vijay Nagar, AB Road', line2: 'Near Scheme No. 54, Indore' }
  },
  {
    _id: 'doc13',
    name: 'Dr. Devendra Rathore',
    image: doc13,
    speciality: 'General physician',
    degree: 'MBBS',
    experience: '6 Years',
    about: 'Dr. Devendra provides holistic primary care with a focus on chronic disease management and wellness.',
    fees: 300,
    address: { line1: 'Jubilee Hills, Road No. 36', line2: 'Near Peddamma Temple, Hyderabad' }
  },
  {
    _id: 'doc14',
    name: 'Dr. Priya Sharma',
    image: doc14,
    speciality: 'Gastroenterologist',
    degree: 'MBBS, DM',
    experience: '9 Years',
    about: 'Dr. Priya is an expert in diagnosing and treating advanced gastrointestinal, pancreatic, and biliary conditions.',
    fees: 500,
    address: { line1: 'Anna Nagar, 2nd Avenue', line2: 'Near Roundtana, Chennai' }
  }
];
