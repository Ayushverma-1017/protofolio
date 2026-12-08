import React from 'react';
import { motion } from 'framer-motion';
import { Target, CheckCircle2, TrendingUp, Sparkles, Database } from 'lucide-react';

const shortTermGoals = [
  "Strengthen Python and programming fundamentals",
  "Build stronger mathematics and computer science foundations",
  "Study AI, machine learning, and generative AI",
  "Advance the THE BUG IDE product vision through focused, practical milestones"
];

const longTermGoals = [
  "Grow into an AI engineer and technology entrepreneur",
  "Build useful AI-powered software products",
  "Create intelligent developer tools",
  "Build a technology company with products for global users"
];

const valueProps = [
  { text: "Curious and growth-oriented", desc: "I enjoy learning new technologies and strengthening my fundamentals." },
  { text: "Focused on practical implementation", desc: "I prefer hands-on projects and real-world applications." },
  { text: "Product-minded", desc: "I want to turn ideas into tools that solve useful problems." },
  { text: "Comfortable experimenting", desc: "I like exploring new ideas and improving them through practice." },
  { text: "Entrepreneurial outlook", desc: "I’m interested in taking technology products from idea to market." }
];

export default function Goals() {
  return (
    <section id="goals" className="py-24 relative overflow-hidden bg-slate-950">
      {/* Background decorations */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-cyan-200">06 / Direction</h2>
            <p className="mt-2 text-3xl font-extrabold text-white sm:text-4xl font-sans">
              AI Engineering & Entrepreneurial Vision
            </p>
            <div className="mt-4 h-1 w-20 bg-indigo-500 mx-auto rounded-full" />
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Goals Section (Col 7) */}
          <div className="lg:col-span-7 space-y-8">
            <h3 className="text-2xl font-bold text-white text-left mb-6 flex items-center gap-2">
              <Target className="h-6 w-6 text-indigo-400" />
              My Goals
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Short Term */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="glass p-6 rounded-3xl text-left border-l-4 border-l-indigo-500"
              >
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp className="h-5 w-5 text-indigo-400" />
                  <h4 className="text-lg font-bold text-white">Current Development Goals</h4>
                </div>
                <ul className="space-y-3">
                  {shortTermGoals.map((goal, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-gray-400">
                      <div className="h-1.5 w-1.5 rounded-full bg-indigo-400 mt-2 shrink-0" />
                      <span>{goal}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Long Term */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="glass p-6 rounded-3xl text-left border-l-4 border-l-cyan-500"
              >
                <div className="flex items-center gap-2 mb-4">
                  <Database className="h-5 w-5 text-cyan-400" />
                  <h4 className="text-lg font-bold text-white">Long-Term Vision</h4>
                </div>
                <ul className="space-y-3">
                  {longTermGoals.map((goal, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-gray-400">
                      <div className="h-1.5 w-1.5 rounded-full bg-cyan-400 mt-2 shrink-0" />
                      <span>{goal}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

            </div>
          </div>

          {/* Why Hire Me Section (Col 5) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 text-left"
          >
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-cyan-400" />
              How I Work
            </h3>
            
            <div className="glass p-6 sm:p-8 rounded-3xl space-y-6">
              {valueProps.map((prop, idx) => (
                <div key={idx} className="flex gap-4 items-start">
                  <CheckCircle2 className="h-5 w-5 text-emerald-400 mt-0.5 shrink-0" />
                  <div>
                    <h4 className="text-sm font-bold text-white leading-tight">{prop.text}</h4>
                    <p className="text-xs text-gray-500 mt-1 leading-relaxed">{prop.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
