import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navigation = [
  { name: 'About', href: '#about' },
  { name: 'Work', href: '#projects' },
  { name: 'Vision', href: '#founder-vision' },
  { name: 'Skills', href: '#skills' },
  { name: 'Learning', href: '#certifications' },
  { name: 'Goals', href: '#goals' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
      <header className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${scrolled ? 'border-white/10 bg-[#0b0b0b]/95 py-3 shadow-xl shadow-black/20 backdrop-blur-xl' : 'border-white/5 bg-[#0b0b0b]/70 py-4 backdrop-blur-md'}`}>
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-8" aria-label="Main navigation">
        <div className="flex lg:flex-1">
          <a href="#" className="flex items-center gap-3 -m-1.5 p-1.5 group">
            <span className="flex h-9 w-9 items-center justify-center border border-white/25 text-[11px] font-semibold tracking-[0.12em] text-white transition-colors group-hover:border-cyan-300 group-hover:text-cyan-200">
              AKV
            </span>
            <span className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors group-hover:text-cyan-200 sm:text-sm">
              Ayush Kumar Verma <span className="hidden text-gray-500 sm:inline">/ Portfolio</span>
            </span>
          </a>
        </div>
        <div className="flex lg:hidden">
          <button
            type="button"
              className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-300 hover:text-white"
            onClick={() => setMobileMenuOpen(true)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
          >
            <span className="sr-only">Open main menu</span>
            <Menu className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>
        <div className="hidden lg:flex lg:gap-x-8">
          {navigation.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="relative text-[11px] font-medium uppercase tracking-[0.15em] text-gray-400 transition-colors hover:text-white after:absolute after:bottom-[-7px] after:left-0 after:h-px after:w-0 after:bg-cyan-200 after:transition-all after:duration-300 hover:after:w-full"
            >
              {item.name}
            </a>
          ))}
        </div>
        <div className="hidden lg:flex lg:flex-1 lg:justify-end">
          <a
            href="#contact"
            className="rounded-full border border-white/20 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:border-cyan-200 hover:text-cyan-100"
          >
            Let’s connect <span aria-hidden="true">↗</span>
          </a>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            id="mobile-navigation"
            className="fixed inset-x-0 top-0 z-50 w-full border-b border-white/10 bg-[#101010]/95 px-6 py-6 backdrop-blur-xl lg:hidden sm:max-w-sm sm:ring-1 sm:ring-white/10"
          >
            <div className="flex items-center justify-between">
              <a href="#" className="flex items-center gap-3 -m-1.5 p-1.5">
                <span className="flex h-9 w-9 items-center justify-center border border-white/25 text-[11px] font-semibold tracking-[0.12em] text-white">AKV</span>
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-white">Ayush Kumar Verma</span>
              </a>
              <button
                type="button"
                className="-m-2.5 rounded-md p-2.5 text-gray-400 hover:text-white"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="sr-only">Close menu</span>
                <X className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>
            <div className="mt-6 flow-root">
              <div className="-my-6 divide-y divide-gray-500/10">
                <div className="space-y-2 py-6">
                  {navigation.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                    className="-mx-3 block rounded-lg px-3 py-2 text-sm font-medium uppercase tracking-[0.12em] text-gray-300 transition-all hover:bg-white/5 hover:text-white"
                    >
                      {item.name}
                    </a>
                  ))}
                </div>
                <div className="py-6">
                  <a
                    href="#contact"
                    onClick={() => setMobileMenuOpen(false)}
                    className="-mx-3 block rounded-full border border-white/20 px-3 py-2.5 text-sm font-semibold uppercase tracking-[0.12em] text-white text-center transition-all hover:border-cyan-200 hover:text-cyan-100"
                  >
                    Let’s connect
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
