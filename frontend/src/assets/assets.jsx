import React from 'react';
import doc1 from './doc1.png';
import doc2 from './doc2.png';
import doc3 from './doc3.png';
import doc4 from './doc4.png';
import hero_doc from './hero_doc.png';
import { 
  Stethoscope, 
  Brain, 
  Baby, 
  Eye, 
  Heart, 
  Activity 
} from 'lucide-react';

export const assets = {
  hero_doc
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
  }
];
