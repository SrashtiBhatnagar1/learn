import type { Project } from '../types';

const projects: Project[] = [
  {
    title: 'Secure Education & Learning Content Platform',
    description:
      'Built a full-stack interview preparation platform with secure JWT authentication, protected API routes, and Prisma ORM with PostgreSQL for scalable and type-safe backend development.',
    stack: ['Next.js', 'TypeScript', 'Node.js', 'Prisma ORM', 'PostgreSQL', 'REST API']
  },
  {
    title: 'Snipper Vault (Mini GitHub App)',
    description:
      'Built a secure full-stack platform with Clerk authentication, Prisma ORM, Redis rate limiting, and production-ready deployment on Vercel.',
    stack: ['Next.js', 'TypeScript', 'React', 'Prisma', 'PostgreSQL', 'Clerk', 'Upstash Redis', 'Tailwind CSS']
  },
  {
    title: 'Messaging Platform',
    description:
      'Built a real-time chat application using Next.js App Router and Convex backend with responsive UI and real-time messaging.',
    stack: ['Next.js 14', 'React 19', 'TypeScript', 'Tailwind CSS', 'Convex', 'Clerk']
  },
  {
    title: 'Hotel Management System',
    description:
      'Built a hotel booking and room management system using Spring Boot, H2 database, JDBC, and Thymeleaf.',
    stack: ['Java', 'Spring Boot', 'JDBC', 'H2', 'Thymeleaf']
  },
  {
    title: 'AI-Powered Fraud Detection Payment Gateway',
    description:
      'Developed a secure payment gateway prototype with real-time fraud detection using Random Forest ML models and REST APIs.',
    stack: ['Python', 'Django REST Framework', 'React.js', 'PostgreSQL', 'MongoDB', 'JWT', 'Machine Learning']
  }
];

export default projects;
