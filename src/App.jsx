import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import FounderVision from './components/FounderVision';
import Certifications from './components/Certifications';
import Goals from './components/Goals';
import Contact from './components/Contact';
import ResumeModal from './components/ResumeModal';

function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <>
      {/* Page Content wrapped in a div that is hidden when printing */}
      <div className="no-print min-h-screen text-slate-100 flex flex-col justify-between selection:bg-indigo-500 selection:text-white">
        <Navbar />
        
        <main className="flex-grow">
          <Hero onOpenResume={() => setIsResumeOpen(true)} />
          <About />
          <Projects />
          <FounderVision />
          <Skills />
          <Certifications />
          <Goals />
          <Contact />
        </main>
      </div>

      {/* Resume modal is printed instead */}
      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </>
  );
}

export default App;
