
import { User, Role, Achievement, Badge, Event, Announcement } from './types';

export const MOCK_USER: User = {
  id: '2300032576',
  name: 'Ajay',
  role: Role.STUDENT,
  email: 'ajay@university.edu',
  avatar: 'https://images.unsplash.com/photo-1614283233556-f35b0c801ef1?q=80&w=400&h=400&auto=format&fit=crop',
  major: 'Computer Science',
  bio: 'Passionate about coding, photography, and community leadership. Aspiring full-stack developer and marathon runner.',
  xp: 1250,
  level: 5,
  nextLevelXp: 2000,
  gpa: 3.8,
  standing: 'Good Standing',
  skills: ['React', 'Java', 'Photography'],
  phone: '555-0100',
  fatherName: 'Mr. Sharma',
  motherName: 'Mrs. Sharma',
  nativePlace: 'Mumbai',
  age: 21,
  rollNo: '2300032576',
  clubs: ['Photography Club', 'Tech Guild'],
  location: 'Bangalore, IN',
  joinedDate: '2023-08-01',
  socials: { linkedin: 'https://linkedin.com' }
};

export const MOCK_ADMIN: User = {
  id: 'adm-1',
  name: 'Dr. Sarah Smith',
  role: Role.ADMIN,
  email: 's.smith@university.edu',
  avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=256&h=256&auto=format&fit=crop',
  major: 'Student Affairs',
  bio: 'Head of Student Extracurricular Activities. Committed to fostering student growth outside the classroom.',
  xp: 0,
  level: 99,
  nextLevelXp: 100000,
  gpa: 0,
  standing: 'Staff',
  skills: ['Management'],
  phone: '555-0000',
  fatherName: 'N/A',
  motherName: 'N/A',
  nativePlace: 'N/A',
  age: 40,
  rollNo: 'ADM-001',
  clubs: [],
  location: 'Campus',
  joinedDate: '2010-01-01',
  socials: {}
};

export const BADGES: Badge[] = [
  { id: 'b1', name: 'Code Master', icon: 'Zap', color: 'bg-yellow-500', requirement: 'Complete 5 technical projects' },
  { id: 'b2', name: 'Community Leader', icon: 'Shield', color: 'bg-blue-500', requirement: 'Volunteer 50+ hours' },
  { id: 'b3', name: 'Elite Athlete', icon: 'Star', color: 'bg-purple-500', requirement: 'Win 3 inter-collegiate sports' }
];

export const MOCK_ACHIEVEMENTS: Achievement[] = [
  {
    id: 'a1',
    title: 'Hackathon Winner',
    category: 'Tech',
    date: '2024-03-15',
    description: 'Won 1st place in the Annual University Web3 Hackathon.',
    studentId: '2300032576',
    status: 'Verified',
    badgeId: 'b1'
  },
  {
    id: 'a2',
    title: 'Blood Drive Coordinator',
    category: 'Community',
    date: '2024-02-10',
    description: 'Successfully organized a campus-wide blood drive event with 200+ donors.',
    studentId: '2300032576',
    status: 'Verified',
    badgeId: 'b2'
  },
  {
    id: 'a3',
    title: 'Debate Club President',
    category: 'Leadership',
    date: '2023-11-20',
    description: 'Elected as the president of the University Debate Society.',
    studentId: '2300032576',
    status: 'Verified'
  }
];

export const MOCK_EVENTS: Event[] = [
  {
    id: 'e1',
    title: 'Spring Tech Expo',
    date: '2024-05-20',
    time: '10:00 AM - 04:00 PM',
    location: 'Main Engineering Block, Hall A',
    organizer: 'Tech Innovations Society',
    type: 'Exhibition',
    description: 'A massive showcase where student developers and engineers present their projects to Silicon Valley recruiters.',
    benefits: ['Networking', 'Grants', 'Badges'],
    attendeesCount: 45
  },
  {
    id: 'e2',
    title: 'Inter-Varsity Marathon',
    date: '2024-06-05',
    time: '06:00 AM - 11:00 AM',
    location: 'University Sports Complex',
    organizer: 'Athletics Department',
    type: 'Sports',
    description: 'The annual 10K and Full Marathon event.',
    benefits: ['Medal', 'Qualification'],
    attendeesCount: 120
  }
];

export const MOCK_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'ann-1',
    title: 'System Optimization Complete',
    content: 'The STDEXT backend has been migrated to a high-availability cluster.',
    date: '2024-04-01',
    priority: 'Low'
  },
  {
    id: 'ann-2',
    title: 'Annual Gala Nominations',
    content: 'Nominations for the Student Extracurricular Gala are now open.',
    date: '2024-03-28',
    priority: 'High'
  }
];
