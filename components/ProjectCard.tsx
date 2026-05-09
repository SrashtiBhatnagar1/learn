"use client";
import { motion } from 'framer-motion';
import { Project } from '../types';

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.article
      whileHover={{ y: -6 }}
      className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
      <h4 className="text-xl font-semibold mb-2 text-slate-900">{project.title}</h4>
      <p className="text-slate-700 mb-4 text-sm">{project.description}</p>

      <div className="flex flex-wrap gap-2 mb-4">
        {project.stack.map((t, i) => (
          <span key={i} className="text-xs px-3 py-1 rounded-full bg-gray-100 text-slate-800">
            {t}
          </span>
        ))}
      </div>

      <div className="flex gap-2">
        <a className="text-sm px-3 py-2 rounded-md bg-gradient-to-r from-accent to-accent2 text-white">GitHub</a>
        <button className="text-sm px-3 py-2 rounded-md border border-accent text-accent bg-white">Demo</button>
      </div>
    </motion.article>
  );
}
