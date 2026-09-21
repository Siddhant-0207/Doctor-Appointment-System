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
    name: 'Dr. Richard James',
    image: doc1,
    speciality: 'General physician',
    degree: 'MBBS',
    experience: '4 Years',
    about: 'Dr. Richard has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
    fees: 50,
    address: { line1: '17th Cross, Richmond', line2: 'Circle, Ring Road, London' }
  },
  {
    _id: 'doc2',
    name: 'Dr. Emily Larson',
    image: doc2,
    speciality: 'Gynecologist',
    degree: 'MBBS',
    experience: '3 Years',
    about: 'Dr. Emily has a strong commitment to delivering comprehensive medical care.',
    fees: 60,
    address: { line1: '27th Cross, Richmond', line2: 'Circle, Ring Road, London' }
  },
  {
    _id: 'doc3',
    name: 'Dr. Sarah Patel',
    image: doc3,
    speciality: 'Dermatologist',
    degree: 'MBBS',
    experience: '1 Years',
    about: 'Dr. Sarah focuses on skincare and dermatology treatments.',
    fees: 30,
    address: { line1: '37th Cross, Richmond', line2: 'Circle, Ring Road, London' }
  },
  {
    _id: 'doc4',
    name: 'Dr. Christopher Lee',
    image: doc4,
    speciality: 'Pediatricians',
    degree: 'MBBS',
    experience: '2 Years',
    about: 'Dr. Christopher loves working with children and toddlers.',
    fees: 40,
    address: { line1: '47th Cross, Richmond', line2: 'Circle, Ring Road, London' }
  },
  {
    _id: 'doc5',
    name: 'Dr. Olivia Carter',
    image: doc5,
    speciality: 'Neurologist',
    degree: 'MBBS, MD',
    experience: '6 Years',
    about: 'Dr. Olivia is an expert in diagnosing and treating disorders of the nervous system.',
    fees: 80,
    address: { line1: '55th Avenue, Health City', line2: 'East Wing, London' }
  },
  {
    _id: 'doc6',
    name: 'Dr. Andrew Williams',
    image: doc6,
    speciality: 'Gastroenterologist',
    degree: 'MBBS, MS',
    experience: '5 Years',
    about: 'Dr. Andrew provides comprehensive care for digestive system disorders.',
    fees: 70,
    address: { line1: '12th Block, Medcenter', line2: 'West Wing, London' }
  },
  {
    _id: 'doc7',
    name: 'Dr. Michael Brown',
    image: doc7,
    speciality: 'General physician',
    degree: 'MBBS',
    experience: '8 Years',
    about: 'Dr. Michael ensures you maintain optimal health with preventive checkups.',
    fees: 55,
    address: { line1: '21st Street, Kingsway', line2: 'Central Park, London' }
  },
  {
    _id: 'doc8',
    name: 'Dr. Anthony Green',
    image: doc8,
    speciality: 'Neurologist',
    degree: 'MBBS, MD',
    experience: '10 Years',
    about: 'Dr. Anthony is a seasoned neurologist specializing in complex brain conditions.',
    fees: 90,
    address: { line1: 'Park Avenue, Queen St', line2: 'Sector 5, London' }
  },
  {
    _id: 'doc9',
    name: 'Dr. Sophia Miller',
    image: doc9,
    speciality: 'Gynecologist',
    degree: 'MBBS, DGO',
    experience: '7 Years',
    about: 'Dr. Sophia specializes in women’s health and prenatal care.',
    fees: 75,
    address: { line1: 'Baker Street, North', line2: 'Suite 2B, London' }
  },
  {
    _id: 'doc10',
    name: 'Dr. James Wilson',
    image: doc10,
    speciality: 'Dermatologist',
    degree: 'MBBS, MD',
    experience: '5 Years',
    about: 'Dr. James is dedicated to providing advanced skincare solutions and cosmetic treatments.',
    fees: 65,
    address: { line1: '9th Lane, Greenfield', line2: 'West End, London' }
  },
  {
    _id: 'doc11',
    name: 'Dr. Laura Mitchell',
    image: doc11,
    speciality: 'Gynecologist',
    degree: 'MBBS, DGO',
    experience: '4 Years',
    about: 'Dr. Laura specializes in women health and reproductive medicine.',
    fees: 55,
    address: { line1: '14th Cross, Oakwood', line2: 'South Park, London' }
  },
  {
    _id: 'doc12',
    name: 'Dr. Arjun Mehta',
    image: doc12,
    speciality: 'Pediatricians',
    degree: 'MBBS, DCH',
    experience: '3 Years',
    about: 'Dr. Arjun is passionate about child healthcare and early development.',
    fees: 45,
    address: { line1: '3rd Block, Sunrise', line2: 'North Gate, London' }
  },
  {
    _id: 'doc13',
    name: 'Dr. Daniel Martinez',
    image: doc13,
    speciality: 'General physician',
    degree: 'MBBS',
    experience: '6 Years',
    about: 'Dr. Daniel provides holistic primary care with a focus on patient wellness.',
    fees: 50,
    address: { line1: 'Elm Street, Downtown', line2: 'Block A, London' }
  },
  {
    _id: 'doc14',
    name: 'Dr. Priya Sharma',
    image: doc14,
    speciality: 'Gastroenterologist',
    degree: 'MBBS, DM',
    experience: '9 Years',
    about: 'Dr. Priya is an expert in diagnosing and treating gastrointestinal conditions.',
    fees: 85,
    address: { line1: 'Maple Road, Central', line2: 'Tower B, London' }
  }
];
