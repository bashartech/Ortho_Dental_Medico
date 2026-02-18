
import React from 'react';
import { 
  Stethoscope, 
  Smile, 
  Sparkles, 
  Baby, 
  ShieldAlert, 
  AlignJustify,
  CheckCircle,
  Clock,
  HeartPulse,
  Award
} from 'lucide-react';
import { Service, Dentist, Review } from './types';

export const SERVICES: Service[] = [
  {
    id: 'gen-dent',
    title: 'General Dentistry',
    description: 'Comprehensive oral health exams, cleanings, and preventive treatments for all ages.',
    icon: 'Stethoscope',
    longDescription: 'Our general dentistry services focus on maintaining your oral health and preventing issues before they start. We provide thorough cleanings, cavity detection, and gum health assessments.'
  },
  {
    id: 'ortho',
    title: 'Orthodontics',
    description: 'Expert braces and alignment solutions for a perfectly straight, confident smile.',
    icon: 'AlignJustify',
    longDescription: 'Dr. Zaid Ali Shah specializes in modern orthodontic treatments, including traditional braces and clear aligners, tailored for both children and adults in Karachi.'
  },
  {
    id: 'cosmetic',
    title: 'Cosmetic Dentistry',
    description: 'Transform your smile with veneers, bonding, and aesthetic enhancements.',
    icon: 'Sparkles',
    longDescription: 'Enhance your natural beauty with our aesthetic procedures designed to correct chips, gaps, and discoloration for a radiant smile.'
  },
  {
    id: 'whitening',
    title: 'Teeth Whitening',
    description: 'Professional grade whitening for a brighter smile in just one visit.',
    icon: 'Smile',
    longDescription: 'Safe and effective whitening treatments that remove deep stains and dramatically brighten your teeth far beyond over-the-counter kits.'
  },
  {
    id: 'pediatric',
    title: 'Pediatric Dentistry',
    description: 'Gentle and fun dental care specifically designed for children and infants.',
    icon: 'Baby',
    longDescription: 'We create a positive, fear-free environment for our youngest patients, teaching them lifelong habits for a healthy smile.'
  },
  {
    id: 'emergency',
    title: 'Emergency Care',
    description: 'Rapid response for toothaches, accidents, and urgent dental needs.',
    icon: 'ShieldAlert',
    longDescription: 'If you are experiencing severe pain or dental trauma, our clinic prioritizes emergency appointments to provide immediate relief.'
  }
];

export const TRUST_PILLARS = [
  {
    title: 'Qualified Specialists',
    desc: 'Led by Dr. Zaid Ali Shah with years of specialized orthodontic experience.',
    icon: <Award className="w-8 h-8 text-primary-600" />
  },
  {
    title: 'Modern Equipment',
    desc: 'Utilizing the latest digital diagnostic and treatment technology.',
    icon: <Stethoscope className="w-8 h-8 text-primary-600" />
  },
  {
    title: 'Patient-Centered',
    desc: 'Personalized treatment plans tailored to your unique smile goals.',
    icon: <HeartPulse className="w-8 h-8 text-primary-600" />
  },
  {
    title: 'Hygienic Environment',
    desc: 'Strict adherence to international sterilization and safety protocols.',
    icon: <CheckCircle className="w-8 h-8 text-primary-600" />
  }
];

export const DENTISTS: Dentist[] = [
  {
    id: 'dr-zaid',
    name: 'Dr. Zaid Ali Shah',
    role: 'Lead Orthodontist',
    qualification: 'BDS, FCPS (Orthodontics)',
    specialty: 'Orthodontics & Aesthetic Dentistry',
    bio: 'With over a decade of experience, Dr. Zaid is committed to providing world-class orthodontic care in Karachi. He is known for his precision and patient-friendly approach.',
    image: 'https://picsum.photos/seed/doctor1/400/500',
    philosophy: 'A beautiful smile is the shortest distance between two people. My goal is to make that distance as bright as possible.'
  }
];

export const REVIEWS: Review[] = [
  {
    id: '1',
    name: 'Ahmed K.',
    comment: 'Best orthodontic experience in Karachi. Dr. Zaid explained everything clearly and the results are amazing!',
    rating: 5
  },
  {
    id: '2',
    name: 'Sana R.',
    comment: 'Very professional staff and a very clean clinic. My daughter actually looks forward to her dentist visits now.',
    rating: 5
  },
  {
    id: '3',
    name: 'Mustafa J.',
    comment: 'Emergency service was a lifesaver. Had a terrible toothache and they fixed me up in no time. Highly recommend.',
    rating: 5
  }
];

export const CLINIC_INFO = {
  name: 'Orthodontics & Dental Care',
  doctor: 'Dr. Zaid Ali Shah',
  address: 'Suite 204, Professional Center, Karachi, Pakistan',
  phone: '+92 300 1234567',
  email: 'info@drzaidalishah.com',
  whatsapp: '923001234567',
  facebook: 'https://facebook.com/drzaidalishah',
  workingHours: 'Mon - Sat: 11:00 AM - 9:00 PM'
};
