import { Project, Profile, Mentor } from '../types';

export const projects: Project[] = [
  {
    id: '1',
    title: 'AI-Powered Learning Platform',
    description: 'Building an intelligent tutoring system using machine learning',
    domain: 'Artificial Intelligence',
    duration: '3 months',
    level: 'Advanced',
    skills: ['Python', 'TensorFlow', 'React'],
    coverImage: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5'
  },
  {
    id: '2',
    title: 'Sustainable Energy Monitor',
    description: 'IoT system for tracking renewable energy usage',
    domain: 'IoT',
    duration: '4 months',
    level: 'Intermediate',
    skills: ['Arduino', 'React', 'Node.js'],
    coverImage: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e'
  }
];

export const profiles: Profile[] = [
  {
    id: '1',
    name: 'Alex Chen',
    email: 'alex.chen@example.com',
    github: 'alexchen',
    linkedin: 'alexchen',
    domain: 'Web Development',
    level: 'Intermediate',
    skills: ['React', 'Node.js', 'TypeScript'],
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e'
  },
  {
    id: '2',
    name: 'Sarah Johnson',
    email: 'sarah.j@example.com',
    github: 'sarahj',
    linkedin: 'sarahjohnson',
    domain: 'Data Science',
    level: 'Advanced',
    skills: ['Python', 'Machine Learning', 'SQL'],
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80'
  }
];

export const mentors: Mentor[] = [
  {
    id: '1',
    name: 'Dr. Michael Brown',
    domain: 'Machine Learning',
    experience: '10+ years',
    rate: '$50/hour',
    achievements: ['PhD in AI', 'Published 20+ papers', 'Tech Lead at AI Corp'],
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e'
  },
  {
    id: '2',
    name: 'Emily White',
    domain: 'Web Development',
    experience: '8+ years',
    rate: '$40/hour',
    achievements: ['Senior Dev at Tech Co', 'Open Source Contributor', '50+ Projects Delivered'],
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330'
  }
];