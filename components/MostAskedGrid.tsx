"use client";
import { motion } from 'framer-motion';

const faqs = [
  { title: 'Rest API', subtitle: 'Design & Best Practices', topics: 'Endpoints • Status Codes • Versioning' },
  { title: 'JWT Authentication', subtitle: 'Token-based Auth', topics: 'Signing • Expiry • Refresh Tokens' },
  { title: 'Node.js', subtitle: 'Server-side JavaScript', topics: 'Event Loop • Streams • Async Patterns' },
  { title: 'React.js', subtitle: 'Frontend Framework', topics: 'Hooks • State Management • Rendering' },
  { title: 'JavaScript', subtitle: 'Language Fundamentals', topics: 'Closures • Scope • Hoisting' },
  { title: 'CRUD Operations', subtitle: 'Data Persistence', topics: 'Create • Read • Update • Delete' },
  { title: 'Middleware', subtitle: 'Request Pipeline', topics: 'Authentication • Logging • Error Handling' },
  { title: 'Redis', subtitle: 'In-memory Store', topics: 'Caching • Pub/Sub • TTL' },
  { title: 'Rate Limiting', subtitle: 'Traffic Control', topics: 'Leaky Bucket • Token Bucket • Throttling' },
  { title: 'Load Balancer', subtitle: 'Traffic Distribution', topics: 'Round Robin • Sticky Sessions • Health Checks' },
  { title: 'ML Algorithms', subtitle: 'Model Basics', topics: 'Classification • Regression • Clustering' },
  { title: 'Generative AI', subtitle: 'Content Generation', topics: 'GANs • Diffusion • Prompting' },
  { title: 'LLMs', subtitle: 'Large Language Models', topics: 'Tokenization • Fine-tuning • Context Window' },
  { title: 'Concurrency Control', subtitle: 'Double Booking Prevention', topics: 'Transactions • Locking • Optimistic • Pessimistic' }
];

export default function MostAskedGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {faqs.map((f, i) => (
        <motion.div
          key={i}
          whileHover={{ scale: 1.02 }}
          className="relative bg-white rounded-2xl p-6 min-h-[140px] flex flex-col justify-between border border-gray-200 shadow-sm overflow-hidden">
          <div>
            <h3 className="text-lg font-semibold text-slate-900">{f.title}</h3>
            <div className="mt-2 text-sm font-medium text-accent">{f.subtitle}</div>
            <div className="mt-3 text-xs text-slate-500">{f.topics}</div>
          </div>

          <div className="flex items-center justify-end">
            <button className="text-sm px-3 py-2 rounded-md bg-gradient-to-r from-accent to-accent2 text-white">Explore</button>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
