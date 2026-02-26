
export enum Role {
  STUDENT = 'STUDENT',
  ADMIN = 'ADMIN'
}

export interface User {
  id: string;
  name: string;
  role: Role;
  email: string;
  avatar: string;
  major: string;
  bio: string;
  xp: number;
  level: number;
  nextLevelXp: number;
  // Extended Details
  gpa: number;
  standing: string;
  skills: string[];
  phone: string;
  location: string;
  joinedDate: string;
  socials: {
    linkedin?: string;
    github?: string;
    website?: string;
  };
  // Personal Details
  fatherName: string;
  motherName: string;
  nativePlace: string;
  age: number;
  rollNo: string;
  clubs: string[];
  password?: string;
}

export interface Achievement {
  id: string;
  title: string;
  category: 'Sports' | 'Arts' | 'Tech' | 'Leadership' | 'Community';
  date: string;
  description: string;
  studentId: string;
  status: 'Verified' | 'Pending';
  badgeId?: string;
}

export interface Badge {
  id: string;
  name: string;
  icon: string;
  color: string;
  requirement: string;
}

export interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  organizer: string;
  type: string;
  description: string;
  benefits: string[];
  attendeesCount: number;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  date: string;
  priority: 'Low' | 'Medium' | 'High';
}

export interface Recommendation {
  id: string;
  fromName: string;
  toId: string;
  content: string;
  date: string;
}
