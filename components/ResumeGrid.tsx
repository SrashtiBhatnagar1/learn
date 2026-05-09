"use client";
import Link from 'next/link';
import { motion } from 'framer-motion';

const resumes = [
  {
    title: 'Resume 1',
    subtitle: 'Full Stack Focused',
    stack: 'Next.js • TypeScript • Node.js'
  },
  {
    title: 'Resume 2',
    subtitle: 'Backend Engineer',
    stack: 'Java • Spring Boot • PostgreSQL'
  },
  {
    title: 'Resume 3',
    subtitle: 'ML & AI Focus',
    stack: 'Python • TensorFlow • Django'
  },
  {
    title: 'Resume 4',
    subtitle: 'Frontend Specialist',
    stack: 'React • Next.js • Tailwind'
  },
  {
    title: 'Resume 5',
    subtitle: 'Data Analysis',
    stack: 'Power BI • Python • SQL • pandas • Excel'
  }
];

export default function ResumeGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {resumes.map((r, i) => (
        <motion.div
          key={i}
          whileHover={{ scale: 1.02 }}
          className="relative bg-white rounded-2xl p-6 min-h-[140px] flex flex-col justify-between border border-gray-200 shadow-sm overflow-hidden">
          <div>
            <h3 className="text-lg font-semibold text-slate-900">{r.title}</h3>
            <div className="mt-2 text-sm font-medium text-accent">{r.subtitle}</div>
            <div className="mt-3 text-xs text-slate-500">{r.stack}</div>
          </div>

          <div className="flex items-center justify-end">
            <Link href={i === 0 ? '/projects/fraud-detection' : `/resume/${i + 1}`} className="text-sm px-3 py-2 rounded-md bg-gradient-to-r from-accent to-accent2 text-white">Explore</Link>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
