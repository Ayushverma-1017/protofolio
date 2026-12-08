import React from 'react';
import { motion } from 'framer-motion';
import { Bug, Code2, FolderOpen, Play, Sparkles } from 'lucide-react';

const visionPillars = [
  {
    number: '01',
    Icon: FolderOpen,
    title: 'A clear home for every project',
    description: 'Keep files and project context organized, so it is easier to focus and pick up where you left off.',
  },
  {
    number: '02',
    Icon: Code2,
    title: 'A focused coding workspace',
    description: 'Bring the core coding flow into one approachable environment that supports learning as well as building.',
  },
  {
    number: '03',
    Icon: Play,
    title: 'Run code and see what happens',
    description: 'Make it natural to try an idea, review the output, and keep moving through the development process.',
  },
  {
    number: '04',
    Icon: Sparkles,
    title: 'Debug with helpful guidance',
    description: 'Shape a future workflow where errors are easier to understand, with thoughtful AI assistance for the next step.',
  },
];

export default function FounderVision() {
  return (
    <section id="founder-vision" className="relative overflow-hidden bg-[#0b0b0b] py-24">
      <div className="pointer-events-none absolute -right-20 top-1/4 h-96 w-96 rounded-full bg-cyan-500/5 blur-3xl" />
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 border-t border-white/10 pt-12 lg:grid-cols-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-cyan-200">03 / Founder vision</p>
            <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
              Building a clearer path from idea to working code.
            </h2>
            <p className="mt-6 text-base leading-8 text-gray-400">
              I’m Ayush Kumar Verma, founder of THE BUG IDE. I want to make software creation feel less fragmented by bringing the everyday steps of development into one focused, approachable workspace.
            </p>
            <p className="mt-4 text-base leading-8 text-gray-400">
              My vision is a tool that helps learners and developers organize a project, write and run code, understand bugs, and get useful guidance as they build.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-slate-800/70 via-slate-900/80 to-[#101112] p-7 sm:p-9">
              <div className="pointer-events-none absolute -right-12 -top-16 h-56 w-56 rounded-full border border-cyan-100/10" />
              <div className="pointer-events-none absolute -right-3 -top-7 h-40 w-40 rounded-full border border-cyan-100/10" />
              <div className="relative flex items-center gap-3 text-cyan-200">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-200/20 bg-cyan-200/10">
                  <Bug className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em]">Founder · Product vision</span>
              </div>
              <h3 className="relative mt-8 text-4xl font-extrabold tracking-[-0.06em] text-white sm:text-5xl">THE BUG IDE</h3>
              <p className="relative mt-3 max-w-xl text-lg leading-8 text-gray-300">
                One connected workspace for the moments that move a project forward: organize, create, run, and improve.
              </p>
              <div className="relative mt-8 flex flex-wrap gap-2">
                {['Project organization', 'Code execution', 'Debugging', 'Future AI assistance'].map((item) => (
                  <span key={item} className="rounded-full border border-white/10 bg-black/20 px-3.5 py-2 text-xs font-medium text-gray-300">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {visionPillars.map(({ number, Icon, title, description }, index) => (
            <motion.article
              key={number}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              className="border-t border-white/15 pt-5"
            >
              <div className="flex items-center justify-between">
                <Icon className="h-5 w-5 text-cyan-200" aria-hidden="true" />
                <span className="text-xs font-semibold tracking-[0.16em] text-gray-600">{number}</span>
              </div>
              <h3 className="mt-5 text-base font-semibold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-400">{description}</p>
            </motion.article>
          ))}
        </div>
        <p className="mt-10 border-t border-white/10 pt-5 text-xs leading-relaxed text-gray-500">
          These are the product goals guiding the vision; I’m shaping the roadmap to grow them into a practical developer tool.
        </p>
      </div>
    </section>
  );
}
