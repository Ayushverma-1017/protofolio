import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BrainCircuit, Code2, Database, Laptop, Sparkles, Wrench } from 'lucide-react';

const categories = [
  { id: 'all', name: 'Everything' },
  { id: 'development', name: 'Development' },
  { id: 'data', name: 'Data & ML' },
  { id: 'ai', name: 'AI & GenAI' },
  { id: 'tools', name: 'Tools' },
];

const skillGroups = [
  {
    id: 'development',
    number: '01',
    title: 'Programming & development',
    description: 'Building software foundations and practical development projects.',
    Icon: Code2,
    skills: ['Python', 'JavaScript', 'HTML', 'CSS', 'Node.js', 'Electron', 'Git', 'GitHub'],
  },
  {
    id: 'data',
    number: '02',
    title: 'Data analytics & machine learning',
    description: 'My completed analytics learning and the tools I use to explore data.',
    Icon: Database,
    skills: ['NumPy', 'Pandas', 'Matplotlib', 'Seaborn', 'Scikit-learn', 'JupyterLab', 'Data analysis', 'Visualization'],
  },
  {
    id: 'ai',
    number: '03',
    title: 'Artificial intelligence',
    description: 'Topics I’m studying as I work toward AI engineering and intelligent products.',
    Icon: BrainCircuit,
    skills: ['Machine learning', 'Generative AI', 'Agentic AI concepts', 'Large language models', 'NLP', 'Prompt engineering', 'LangChain', 'RAG'],
  },
  {
    id: 'tools',
    number: '04',
    title: 'Tools & workflow',
    description: 'The developer tools and environments in my current workflow.',
    Icon: Wrench,
    skills: ['Visual Studio Code', 'GitHub', 'Anaconda', 'JupyterLab', 'npm', 'AI-powered app development'],
  },
];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');
  const visibleGroups = activeCategory === 'all'
    ? skillGroups
    : skillGroups.filter((group) => group.id === activeCategory);

  return (
    <section id="skills" className="relative overflow-hidden bg-slate-900 py-24">
      <div className="pointer-events-none absolute right-1/4 top-0 h-80 w-80 rounded-full bg-cyan-500/5 blur-3xl" />
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-cyan-200">04 / Expertise</h2>
            <h3 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">Skills and learning direction</h3>
            <p className="mt-4 text-gray-400">
              A snapshot of my programming foundation, completed data analytics learning, and current interests in AI and software development.
            </p>
          </motion.div>
        </div>

        <div className="mb-12 grid grid-cols-1 gap-5 border-y border-white/10 py-7 md:grid-cols-3 md:gap-8">
          <div className="flex gap-4">
            <Database className="mt-1 h-5 w-5 shrink-0 text-cyan-200" aria-hidden="true" />
            <div>
              <h4 className="text-sm font-semibold text-white">Completed learning</h4>
              <p className="mt-1 text-sm text-gray-400">Data analytics</p>
            </div>
          </div>
          <div className="flex gap-4">
            <BrainCircuit className="mt-1 h-5 w-5 shrink-0 text-cyan-200" aria-hidden="true" />
            <div>
              <h4 className="text-sm font-semibold text-white">Current interests</h4>
              <p className="mt-1 text-sm text-gray-400">AI, machine learning, GenAI, and agentic AI</p>
            </div>
          </div>
          <div className="flex gap-4">
            <Laptop className="mt-1 h-5 w-5 shrink-0 text-cyan-200" aria-hidden="true" />
            <div>
              <h4 className="text-sm font-semibold text-white">How I learn</h4>
              <p className="mt-1 text-sm text-gray-400">Hands-on projects and practical product building</p>
            </div>
          </div>
        </div>

        <div className="mb-8 flex flex-wrap justify-center gap-2" aria-label="Filter skill groups">
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setActiveCategory(category.id)}
              aria-pressed={activeCategory === category.id}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${activeCategory === category.id
                ? 'border-cyan-200 bg-cyan-200 text-neutral-950'
                : 'border-white/15 text-gray-300 hover:border-white/40 hover:text-white'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        <p className="mb-6 text-center text-xs text-gray-500" aria-live="polite">
          Showing {visibleGroups.length} {visibleGroups.length === 1 ? 'area' : 'areas'}
        </p>

        <motion.div layout className="grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visibleGroups.map((group) => (
              <motion.article
                key={group.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{ duration: 0.25 }}
                className="border-t border-white/15 pt-5"
              >
                <div className="flex items-start gap-4">
                  <span className="pt-1 text-xs font-semibold tracking-[0.16em] text-gray-500">{group.number}</span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-3">
                      <group.Icon className="h-5 w-5 shrink-0 text-cyan-200" aria-hidden="true" />
                      <h3 className="text-lg font-semibold text-white">{group.title}</h3>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-gray-400">{group.description}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {group.skills.map((skill) => (
                        <li key={skill} className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-gray-300">
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-14 flex items-center justify-center gap-3 border-t border-white/10 pt-7 text-center text-sm text-gray-400">
          <Sparkles className="h-4 w-4 text-cyan-200" aria-hidden="true" />
          <p>My long-term direction: AI engineering, developer tools, and technology entrepreneurship.</p>
        </div>
      </div>
    </section>
  );
}
