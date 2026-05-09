"use client";
import { motion } from 'framer-motion';
import Link from 'next/link';

const concepts = [
  {
    title: 'OOPS',
    subtitle: 'Core Java Concepts',
    topics: 'Inheritance • Polymorphism • Abstraction'
  },
  {
    title: 'DBMS',
    subtitle: 'Database Systems',
    topics: 'SQL • Joins • Indexing • Normalization'
  },
  {
    title: 'OS',
    subtitle: 'Operating Systems',
    topics: 'Threads • Memory • Scheduling • Deadlocks'
  },
  {
    title: 'CN',
    subtitle: 'Computer Networks',
    topics: 'TCP/IP • HTTP • DNS • Routing'
  },
  {
    title: 'System Design',
    subtitle: 'Scalable Architecture',
    topics: 'Load Balancer • Cache • Microservices'
  }
];

export default function CSConceptsGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {concepts.map((c, i) => (
        <motion.div
          key={i}
          whileHover={{ scale: 1.02 }}
          className="relative bg-white rounded-2xl p-6 min-h-[140px] flex flex-col justify-between border border-gray-200 shadow-sm overflow-hidden">
          <div>
            <h3 className="text-lg font-semibold text-slate-900">{c.title}</h3>
            <div className="mt-2 text-sm font-medium text-accent">{c.subtitle}</div>
            <div className="mt-3 text-xs text-slate-500">{c.topics}</div>
          </div>

          <div className="flex items-center justify-end">
            {c.title && c.title.toLowerCase() === 'oops' ? (
              <Link href="/cs/oops" className="text-sm px-3 py-2 rounded-md bg-gradient-to-r from-accent to-accent2 text-white">OOPS</Link>
            ) : c.title && c.title.toLowerCase() === 'dbms' ? (
              <Link href="/cs/dbms" className="text-sm px-3 py-2 rounded-md bg-gradient-to-r from-accent to-accent2 text-white">DBMS</Link>
            ) : c.title && c.title.toLowerCase() === 'os' ? (
              <Link href="/cs/os" className="text-sm px-3 py-2 rounded-md bg-gradient-to-r from-accent to-accent2 text-white">OS</Link>
            ) : (
              <button className="text-sm px-3 py-2 rounded-md bg-gradient-to-r from-accent to-accent2 text-white">Explore</button>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
