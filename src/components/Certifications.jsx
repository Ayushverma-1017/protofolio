import React from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit, Code2, Database, Rocket, Sparkles } from 'lucide-react';

const learningAreas = [
  {
    title: 'Data Analytics',
    type: 'Completed learning',
    icon: Database,
    description: 'A foundation in data analysis and visualization that informs my work with Python and data tools.',
  },
  {
    title: 'AI & Machine Learning',
    type: 'Current interest',
    icon: BrainCircuit,
    description: 'Developing stronger programming, mathematics, and computer science fundamentals for AI engineering.',
  },
  {
    title: 'Generative & Agentic AI',
    type: 'Current interest',
    icon: Sparkles,
    description: 'Exploring large language models, prompt engineering, retrieval-augmented generation, and agentic AI concepts.',
  },
  {
    title: 'Software Development',
    type: 'Current focus',
    icon: Code2,
    description: 'Strengthening software architecture and development through practical projects and developer tools.',
  },
  {
    title: 'Product & Startup Building',
    type: 'Long-term direction',
    icon: Rocket,
    description: 'Learning how to take a technology idea from early concept toward a useful product and a real market.',
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="relative overflow-hidden bg-slate-900 py-24">
      <div className="pointer-events-none absolute bottom-0 right-1/4 h-80 w-80 rounded-full bg-cyan-600/5 blur-3xl" />
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-cyan-200">05 / Learning</h2>
            <h3 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">What I’m learning and building toward</h3>
            <p className="mt-4 text-gray-400">
              A learning path centered on AI engineering, software development, and turning ideas into products.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 gap-x-10 gap-y-9 md:grid-cols-2 lg:grid-cols-3">
          {learningAreas.map((area, index) => (
            <motion.article
              key={area.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="border-t border-white/15 pt-5"
            >
              <div className="flex items-center justify-between gap-4">
                <area.icon className="h-5 w-5 text-cyan-200" aria-hidden="true" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-gray-500">{area.type}</span>
              </div>
              <h3 className="mt-5 text-lg font-semibold text-white">{area.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-400">{area.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
