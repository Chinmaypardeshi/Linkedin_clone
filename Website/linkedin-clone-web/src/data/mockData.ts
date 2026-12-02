import type { Company, ConnectionPerson, Job, Post, User } from '../types';

export const CURRENT_USER: User = {
  id: 'me',
  name: 'Chinmay Pardeshi',
  email: 'chinmay@example.com',
  role: 'USER',
  headline: 'Full Stack & Backend Developer | Java, Spring Boot, React, Node.js',
  company: 'Independent Software Engineer',
  location: 'Pune, Maharashtra, India',
  about:
    'Building scalable backend systems, offline-first POS applications, and full-stack web/mobile platforms. Experienced with Java 21, Spring Boot, Node.js, PostgreSQL, MySQL, React, and Flutter.',
  avatarInitials: 'CP',
  connectionsCount: 312,
  profileViews: 48,
  skills: ['Java 21', 'Spring Boot', 'React.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Docker'],
  experiences: [
    {
      id: 'exp1',
      title: 'Backend Developer Intern',
      company: 'Zorvyn FinTech Pvt. Ltd.',
      location: 'Pune, India',
      startDate: 'Apr 2026',
      endDate: 'Present',
      description: 'Developing REST APIs, ledger schemas, and financial analytics modules.',
    },
    {
      id: 'exp2',
      title: 'Software Development Intern',
      company: 'Heloix',
      location: 'Remote',
      startDate: 'Oct 2026',
      endDate: 'Nov 2026',
      description: 'Built full-stack mobile and web applications with PostgreSQL, Firebase, and Docker.',
    },
  ],
  education: [
    {
      id: 'edu1',
      school: 'Savitribai Phule Pune University',
      degree: 'Bachelor of Engineering',
      field: 'Computer Engineering',
      years: '2022 - 2026',
    },
  ],
};

export const INITIAL_POSTS: Post[] = [
  {
    id: '1',
    authorId: 'u2',
    authorName: 'Rohan Deshmukh',
    authorHeadline: 'Backend Engineer | Node.js & PostgreSQL',
    content: 'Shipped a cursor-paginated feed endpoint and Redis cache layer today. Query p95 dropped from 240ms to 18ms.',
    createdAt: '2h ago',
    likesCount: 24,
    commentsCount: 3,
  },
  {
    id: '2',
    authorId: 'u3',
    authorName: 'Ananya Kulkarni',
    authorHeadline: 'Product Designer | Web & Mobile Systems',
    content: 'Clean hierarchy and accessible contrast beat flashy animations every time in dense B2B dashboards.',
    createdAt: '5h ago',
    likesCount: 41,
    commentsCount: 6,
  },
];

export const INITIAL_CONNECTIONS: ConnectionPerson[] = [
  {
    id: 'c1',
    name: 'Priyanka Das',
    headline: 'Senior Backend Engineer at Zorvyn FinTech',
    mutualConnections: 14,
    status: 'PENDING_RECEIVED',
  },
  {
    id: 'c2',
    name: 'Hemant Kulkarni',
    headline: 'Full Stack Web & Mobile Developer',
    mutualConnections: 9,
    status: 'PENDING_RECEIVED',
  },
  {
    id: 'c3',
    name: 'Siddharth Joshi',
    headline: 'SDE-2 · Distributed Systems & Cloud',
    mutualConnections: 21,
    status: 'SUGGESTED',
  },
  {
    id: 'c4',
    name: 'Meera Nair',
    headline: 'Technical Recruiter · Hiring Full Stack & Java Devs',
    mutualConnections: 6,
    status: 'SUGGESTED',
  },
  {
    id: 'c5',
    name: 'Rohan Deshmukh',
    headline: 'Backend Engineer | Node.js & PostgreSQL',
    mutualConnections: 18,
    status: 'CONNECTED',
  },
];

export const INITIAL_JOBS: Job[] = [
  {
    id: 'j1',
    title: 'Software Engineer - Full Stack (React & Node.js)',
    company: 'Zorvyn FinTech',
    location: 'Pune, Maharashtra (Hybrid)',
    type: 'Full-time',
    salary: '₹8,00,000 - ₹12,00,000 / yr',
    postedAt: '1 day ago',
    skills: ['React.js', 'TypeScript', 'Node.js', 'PostgreSQL'],
    description:
      'Build high-throughput financial dashboards, real-time notifications, and modular REST APIs.',
  },
  {
    id: 'j2',
    title: 'Java + React Developer',
    company: 'Infosys',
    location: 'Hinjawadi, Pune',
    type: 'Full-time',
    salary: '₹6,50,000 - ₹9,50,000 / yr',
    postedAt: '3 days ago',
    skills: ['Java', 'Spring Boot', 'React.js', 'SQL'],
    description:
      'Design and maintain enterprise web portals and microservices for global banking clients.',
  },
  {
    id: 'j3',
    title: 'Frontend React Native & Web Engineer',
    company: 'CloudPulse Labs',
    location: 'Bengaluru (Remote)',
    type: 'Remote',
    salary: '₹10,00,000 - ₹14,00,000 / yr',
    postedAt: '5 days ago',
    skills: ['React.js', 'React Native', 'Tailwind CSS', 'Socket.IO'],
    description:
      'Own cross-platform UI architecture and real-time WebSocket messaging experiences.',
  },
];

export const INITIAL_COMPANIES: Company[] = [
  {
    id: 'co1',
    name: 'Zorvyn FinTech Pvt. Ltd.',
    tagline: 'Modern financial analytics and ledger infrastructure',
    industry: 'Financial Technology',
    companySize: '51-200 employees',
    location: 'Pune, Maharashtra',
    website: 'https://zorvyn.example.com',
    about:
      'Zorvyn FinTech builds reliable ledger engines, reconciliation pipelines, and real-time financial reporting tools for businesses.',
    followersCount: 1840,
    openJobsCount: 4,
    updates: [
      {
        id: 'up1',
        text: 'We are expanding our backend and full-stack engineering teams in Pune.',
        date: '2d ago',
      },
    ],
  },
  {
    id: 'co2',
    name: 'CloudPulse Labs',
    tagline: 'Real-time collaboration and developer tooling',
    industry: 'Software & Cloud',
    companySize: '201-500 employees',
    location: 'Bengaluru, India',
    website: 'https://cloudpulse.example.com',
    about:
      'CloudPulse Labs creates low-latency web and mobile collaboration tools powered by WebSockets and distributed data stores.',
    followersCount: 5420,
    openJobsCount: 7,
    updates: [
      {
        id: 'up2',
        text: 'Released v2.4 of our real-time messaging SDK with sub-50ms sync.',
        date: '4d ago',
      },
    ],
  },
];
