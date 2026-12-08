import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Printer, Mail, Download } from 'lucide-react';
import { Github, Linkedin } from './SocialIcons';

export default function ResumeModal({ isOpen, onClose }) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-100 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm no-print"
          />

          {/* Modal Container */}
          <div className="flex min-h-screen items-center justify-center p-4 sm:p-6 lg:p-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-4xl rounded-3xl glass p-6 sm:p-8 text-left shadow-2xl overflow-hidden print:p-0 print:border-none print:shadow-none print:glass-none print:bg-white print:text-black"
            >
              
              {/* Header Actions (hidden on print) */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6 no-print">
                <div>
                  <h3 className="text-xl font-bold text-white">Professional Resume</h3>
                  <p className="text-xs text-indigo-300 font-semibold mt-0.5">Ayush Kumar Verma | Aspiring AI Engineer</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={handlePrint}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-xs font-bold text-white rounded-xl transition-all shadow-md shadow-indigo-500/20"
                  >
                    <Printer className="h-4 w-4" />
                    Print / Save PDF
                  </button>
                  <button
                    onClick={onClose}
                    className="p-2 text-gray-400 hover:text-white rounded-xl bg-slate-900 border border-white/5"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Printable Resume Structure */}
              <div className="bg-slate-950 p-6 sm:p-10 rounded-2xl border border-white/5 text-gray-300 font-sans print:bg-white print:text-black print:p-0 print:border-none print:rounded-none">
                
                {/* Resume Header */}
                <div className="border-b border-gray-800 pb-6 mb-6 print:border-gray-300">
                  <h1 className="text-3xl font-extrabold text-white tracking-tight print:text-black">Ayush Kumar Verma</h1>
                  <h2 className="text-lg font-bold text-indigo-400 mt-1 print:text-indigo-600">B.Tech Student | Aspiring AI Engineer | Entrepreneur</h2>
                  
                  {/* Contact Info Row */}
                  <div className="flex flex-wrap gap-x-6 gap-y-2 mt-4 text-xs text-gray-400 print:text-gray-600">
                    <span className="flex items-center gap-1">
                      <Mail className="h-3.5 w-3.5 text-cyan-400 print:text-indigo-600" />
                      ayushkumarv561@gmail.com
                    </span>
                    <span className="flex items-center gap-1">
                      <Linkedin className="h-3.5 w-3.5 text-cyan-400 print:text-indigo-600" />
                      linkedin.com/in/ayush-kumar-verma
                    </span>
                    <span className="flex items-center gap-1">
                      <Github className="h-3.5 w-3.5 text-cyan-400 print:text-indigo-600" />
                      github.com/Ayushverma-3107
                    </span>
                  </div>
                </div>

                {/* Resume Grid (Two Column) */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                  
                  {/* Column Left (Col 8): Experience & Projects */}
                  <div className="md:col-span-8 space-y-6">
                    {/* Experience */}
                    <div>
                      <h3 className="text-sm font-bold uppercase tracking-widest text-indigo-400 border-b border-gray-800 pb-2 mb-3 print:text-indigo-600 print:border-gray-300">Experience</h3>
                      <div className="flex justify-between items-baseline">
                        <h4 className="text-sm font-bold text-white print:text-black">Market Analyst · BoloSite</h4>
                        <span className="text-xs text-indigo-300 font-semibold print:text-indigo-600">Current</span>
                      </div>
                      <p className="text-xs text-gray-400 print:text-gray-600 mt-1">
                        Bringing a market-focused perspective to product and customer understanding.
                      </p>
                    </div>

                    {/* Education */}
                    <div>
                      <h3 className="text-sm font-bold uppercase tracking-widest text-indigo-400 border-b border-gray-800 pb-2 mb-3 print:text-indigo-600 print:border-gray-300">Education</h3>
                      <div className="text-left">
                        <div className="flex justify-between items-baseline">
                          <h4 className="text-base font-bold text-white print:text-black">B.Tech in Computer Science Engineering</h4>
                          <span className="text-xs text-indigo-300 font-semibold print:text-indigo-600">Pursuing</span>
                        </div>
                        <p className="text-xs text-gray-400 print:text-gray-500 mt-1">Building programming, mathematics, and computer science fundamentals while exploring AI and software development.</p>
                      </div>
                    </div>

                    {/* Projects */}
                    <div>
                      <h3 className="text-sm font-bold uppercase tracking-widest text-indigo-400 border-b border-gray-800 pb-2 mb-3 print:text-indigo-600 print:border-gray-300">Projects & Product Ideas</h3>
                      <div className="space-y-4">
                        {/* Founder project vision */}
                        <div>
                          <div className="flex justify-between items-baseline">
                            <h4 className="text-sm font-bold text-white print:text-black">THE BUG IDE</h4>
                            <span className="text-xs text-gray-500">Founder · Product vision</span>
                          </div>
                          <p className="text-xs text-gray-400 print:text-gray-600 mt-1">
                            A vision for a focused coding workspace that brings project organization, code execution, debugging, and future AI assistance into one approachable experience.
                          </p>
                        </div>

                        <div>
                          <div className="flex justify-between items-baseline">
                            <h4 className="text-sm font-bold text-white print:text-black">Data Analytics Projects</h4>
                            <span className="text-xs text-gray-500">Python | SQL | Power BI</span>
                          </div>
                          <p className="text-xs text-gray-400 print:text-gray-600 mt-1">
                            Completed learning in data analytics and applied it across exploratory analysis, visualization, and dashboard projects.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Column Right (Col 4): Skills & Certifications */}
                  <div className="md:col-span-4 space-y-6">
                    {/* Skills Matrix */}
                    <div>
                      <h3 className="text-sm font-bold uppercase tracking-widest text-indigo-400 border-b border-gray-800 pb-2 mb-3 print:text-indigo-600 print:border-gray-300">Technical Skills</h3>
                      <div className="space-y-3 text-xs">
                        <div>
                          <span className="font-bold text-gray-400 block mb-1 print:text-gray-700">Programming</span>
                          <span className="text-gray-400 print:text-gray-600">Python, JavaScript, HTML, CSS, Node.js, Electron, Git</span>
                        </div>
                        <div>
                          <span className="font-bold text-gray-400 block mb-1 print:text-gray-700">Data & ML</span>
                          <span className="text-gray-400 print:text-gray-600">NumPy, Pandas, Matplotlib, Seaborn, Scikit-learn, JupyterLab</span>
                        </div>
                        <div>
                          <span className="font-bold text-gray-400 block mb-1 print:text-gray-700">AI interests</span>
                          <span className="text-gray-400 print:text-gray-600">Generative AI, Agentic AI concepts, LLMs, NLP, Prompt Engineering, RAG, LangChain</span>
                        </div>
                        <div>
                          <span className="font-bold text-gray-400 block mb-1 print:text-gray-700">Tools</span>
                          <span className="text-gray-400 print:text-gray-600">VS Code, GitHub, Anaconda, JupyterLab, npm</span>
                        </div>
                      </div>
                    </div>

                    {/* Learning interests */}
                    <div>
                      <h3 className="text-sm font-bold uppercase tracking-widest text-indigo-400 border-b border-gray-800 pb-2 mb-3 print:text-indigo-600 print:border-gray-300">Current Direction</h3>
                      <p className="text-xs text-gray-400 print:text-gray-600">AI engineering, software development, developer tools, and technology entrepreneurship.</p>
                    </div>
                  </div>

                </div>

                {/* Closing Statement (Resume footer) */}
                <div className="border-t border-gray-800 pt-6 mt-8 text-center text-[10px] text-gray-500 print:border-gray-300 print:text-gray-500">
                  <p>Ayush Kumar Verma &bull; Aspiring AI Engineer &bull; B.Tech Student</p>
                </div>

              </div>

            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
