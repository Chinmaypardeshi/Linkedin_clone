export type UserRole = 'USER' | 'RECRUITER' | 'ADMIN';

export interface Experience {
  id: string;
  title: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface Education {
  id: string;
  school: string;
  degree: string;
  field: string;
  years: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  headline: string;
  company?: string;
  location: string;
  about: string;
  avatarInitials: string;
  connectionsCount: number;
  profileViews: number;
  skills: string[];
  experiences: Experience[];
  education: Education[];
}

export interface Post {
  id: string;
  authorId: string;
  authorName: string;
  authorHeadline: string;
  content: string;
  createdAt: string;
  likesCount: number;
  commentsCount: number;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: 'Full-time' | 'Internship' | 'Contract' | 'Remote';
  salary: string;
  postedAt: string;
  skills: string[];
  description: string;
}

export interface ConnectionPerson {
  id: string;
  name: string;
  headline: string;
  mutualConnections: number;
  status: 'PENDING_RECEIVED' | 'SUGGESTED' | 'CONNECTED';
}

export interface Company {
  id: string;
  name: string;
  tagline: string;
  industry: string;
  companySize: string;
  location: string;
  website: string;
  about: string;
  followersCount: number;
  openJobsCount: number;
  updates: { id: string; text: string; date: string }[];
}
