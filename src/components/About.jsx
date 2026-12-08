import React from 'react';
import { motion } from 'framer-motion';
import { Database, BrainCircuit, Code, Laptop, Rocket, Sparkles } from 'lucide-react';

const focusAreas = [
  {
    icon: BrainCircuit,
    title: "Artificial Intelligence",
    description: "Building a foundation in AI and machine learning, with interests in language models and natural language processing.",
    color: "text-cyan-400",
    bg: "bg-cyan-500/10"
  },
  {
    icon: Sparkles,
    title: "Generative & Agentic AI",
    description: "Exploring prompt engineering, retrieval-augmented generation, generative AI, and agentic AI concepts.",
    color: "text-indigo-400",
    bg: "bg-indigo-500/10"
  },
  {
    icon: Code,
    title: "Software Development",
    description: "Strengthening Python, JavaScript, web development, Node.js, Electron, and Git through practical work.",
    color: "text-purple-400",
    bg: "bg-purple-500/10"
  },
  {
    icon: Database,
    title: "Data Analytics",
    description: "Building on completed data analytics learning with Python libraries, data exploration, and visualization.",
    color: "text-pink-400",
    bg: "bg-pink-500/10"
  },
  {
    icon: Laptop,
    title: "Developer Tools",
    description: "Exploring how an IDE can make project work, debugging, and AI-assisted development feel more connected.",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10"
  },
  {
    icon: Rocket,
    title: "Entrepreneurship",
    description: "Learning how to turn technology ideas into useful products and grow them into sustainable businesses.",
    color: "text-amber-400",
    bg: "bg-amber-500/10"
  }
];

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-slate-950">
      {/* Decorative gradients */}
      <div className="absolute top-1/2 left-full -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-cyan-200">01 / About</h2>
            <p className="mt-2 text-3xl font-extrabold text-white sm:text-4xl font-sans">
              From analytics foundations to AI product building
            </p>
            <div className="mt-4 h-1 w-20 bg-indigo-500 mx-auto rounded-full" />
          </motion.div>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Main Biography Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 text-left"
          >
            <h3 className="text-2xl font-bold text-white mb-6">
              My path into technology
            </h3>
            <div className="space-y-6 text-gray-400 leading-relaxed">
              <p>
                I am pursuing a Bachelor of Technology and have completed learning in data analytics. I’m continuing to strengthen my programming, mathematics, and computer science fundamentals as I work toward AI engineering.
              </p>
              <p>
                My current interests include <strong className="font-semibold text-gray-200">AI and machine learning</strong>, generative and agentic AI, large language models, natural language processing, and software development.
              </p>
              <p>
                I learn best by building. My long-term goal is to create practical technology products and grow into a technology entrepreneur.
              </p>
            </div>
            
            <dl className="mt-8 divide-y divide-white/10 rounded-2xl border border-white/10 bg-slate-900/40 px-5">
              <div className="grid grid-cols-[7rem_1fr] gap-3 py-4 text-sm">
                <dt className="text-gray-500">Education</dt>
                <dd className="font-medium text-gray-200">B.Tech student · pursuing</dd>
              </div>
              <div className="grid grid-cols-[7rem_1fr] gap-3 py-4 text-sm">
                <dt className="text-gray-500">Experience</dt>
                <dd className="font-medium text-gray-200">Market Analyst · BoloSite</dd>
              </div>
              <div className="grid grid-cols-[7rem_1fr] gap-3 py-4 text-sm">
                <dt className="text-gray-500">Completed</dt>
                <dd className="font-medium text-gray-200">Data analytics learning</dd>
              </div>
              <div className="grid grid-cols-[7rem_1fr] gap-3 py-4 text-sm">
                <dt className="text-gray-500">Current focus</dt>
                <dd className="font-medium text-gray-200">AI · machine learning · software development</dd>
              </div>
            </dl>
          </motion.div>

          {/* Focus Areas Cards Column */}
          <div className="lg:col-span-7">
            <h3 className="text-2xl font-bold text-white text-left mb-6 lg:pl-4">
              Areas I’m exploring
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pl-0 lg:pl-4">
              {focusAreas.map((item, idx) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="glass glass-hover p-6 rounded-2xl text-left"
                >
                  <div className={`h-10 w-10 ${item.color} ${item.bg} rounded-lg flex items-center justify-center mb-4`}>
                    <item.icon className="h-5 w-5" />
                  </div>
                  <h4 className="text-lg font-bold text-white mb-2">{item.title}</h4>
                  <p className="text-sm text-gray-400 leading-relaxed">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
