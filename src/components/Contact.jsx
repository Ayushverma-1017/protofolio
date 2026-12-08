import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, MessageSquare, Check } from 'lucide-react';
import { Github, Linkedin } from './SocialIcons';

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real application, you would send this to a backend or service like Formspree
    console.log("Form Submitted:", formState);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormState({ name: '', email: '', message: '' });
    }, 3000);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-slate-900">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-cyan-200">07 / Contact</h2>
            <p className="mt-2 text-3xl font-extrabold text-white sm:text-4xl font-sans">
              Get In Touch
            </p>
            <div className="mt-4 h-1 w-20 bg-indigo-500 mx-auto rounded-full" />
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start max-w-6xl mx-auto">
          
          {/* Contact Details (Col 5) */}
          <div className="lg:col-span-5 text-left space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-white mb-4">Let’s Build Something Useful</h3>
              <p className="text-gray-400 leading-relaxed text-sm">
                I’m pursuing a B.Tech and working toward AI engineering while building my software and data foundations. Reach out to discuss AI, developer tools, product ideas, collaboration, or opportunities to learn and build together.
              </p>
            </div>

            {/* Direct Channels */}
            <div className="space-y-4">
              {/* Email */}
              <a
                href="mailto:ayushkumarv561@gmail.com"
                className="flex items-center gap-4 p-4 glass rounded-2xl glass-hover"
              >
                <div className="h-10 w-10 bg-indigo-500/10 text-indigo-400 rounded-lg flex items-center justify-center shrink-0">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-xs text-gray-500 font-semibold block uppercase tracking-wider">Email Address</span>
                  <span className="text-sm font-bold text-white">ayushkumarv561@gmail.com</span>
                </div>
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/ayush-kumar-verma-842807274?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 glass rounded-2xl glass-hover"
              >
                <div className="h-10 w-10 bg-cyan-500/10 text-cyan-400 rounded-lg flex items-center justify-center shrink-0">
                  <Linkedin className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-xs text-gray-500 font-semibold block uppercase tracking-wider">LinkedIn</span>
                  <span className="text-sm font-bold text-white">Ayush Kumar Verma</span>
                </div>
              </a>

              {/* GitHub */}
              <a
                href="https://github.com/Ayushverma-1017"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 glass rounded-2xl glass-hover"
              >
                <div className="h-10 w-10 bg-slate-900 text-gray-400 rounded-lg flex items-center justify-center shrink-0 border border-white/5">
                  <Github className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-xs text-gray-500 font-semibold block uppercase tracking-wider">GitHub</span>
                  <span className="text-sm font-bold text-white">Ayushverma-3107</span>
                </div>
              </a>
            </div>

            {/* Closing Statement */}
            <div className="p-5 bg-indigo-950/20 border border-indigo-500/10 rounded-2xl">
              <span className="text-xs font-bold text-indigo-400 block mb-2 uppercase tracking-wider">Closing Statement</span>
              <p className="text-xs text-gray-400 italic leading-relaxed">
                “I’m curious about how AI and thoughtful software can solve practical problems. I’m learning by building, improving my fundamentals, and exploring ideas that could grow into useful products. Thanks for visiting my portfolio.”
              </p>
            </div>
          </div>

          {/* Form (Col 7) */}
          <div className="lg:col-span-7 w-full">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="glass p-6 sm:p-8 rounded-3xl text-left"
            >
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-indigo-400" />
                Send a Message
              </h3>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="name" className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Name</label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-white/5 text-sm text-white focus:outline-none focus:border-indigo-500/50 transition-colors"
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Email</label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-white/5 text-sm text-white focus:outline-none focus:border-indigo-500/50 transition-colors"
                    placeholder="Enter your email"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Message</label>
                  <textarea
                    id="message"
                    required
                    rows="4"
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-white/5 text-sm text-white focus:outline-none focus:border-indigo-500/50 transition-colors resize-none"
                    placeholder="Describe your message..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitted}
                  className={`w-full inline-flex items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-semibold text-white transition-all shadow-lg ${
                    submitted 
                      ? 'bg-emerald-600 shadow-emerald-500/20' 
                      : 'bg-indigo-600 hover:bg-indigo-500 shadow-indigo-500/20 hover:shadow-indigo-500/30 hover:-translate-y-0.5'
                  }`}
                >
                  {submitted ? (
                    <>
                      <Check className="h-4 w-4" />
                      Message Sent Successfully!
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          </div>

        </div>

        {/* Footer info */}
        <div className="mt-20 pt-8 border-t border-white/5 text-center text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} Ayush Kumar Verma. All rights reserved.</p>
          <p className="mt-1 text-gray-600">Built using React, Tailwind CSS v4, and Framer Motion.</p>
        </div>

      </div>
    </section>
  );
}
