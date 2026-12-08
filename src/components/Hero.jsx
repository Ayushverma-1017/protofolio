import React, { useRef, useState } from 'react';
import { ArrowDownRight, ArrowLeft, ArrowRight, Download, GraduationCap, Mail, Phone } from 'lucide-react';
import { Github, Linkedin } from './SocialIcons';
import { motion } from 'framer-motion';

export default function Hero({ onOpenResume }) {
  const [isProfileFlipped, setIsProfileFlipped] = useState(false);
  const frontButtonRef = useRef(null);
  const backButtonRef = useRef(null);
  const showProfileDetails = () => {
    setIsProfileFlipped(true);
    requestAnimationFrame(() => backButtonRef.current?.focus());
  };
  const showPortrait = () => {
    setIsProfileFlipped(false);
    requestAnimationFrame(() => frontButtonRef.current?.focus());
  };

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-[#0b0b0b] pb-16 pt-28 text-stone-100 sm:pt-32">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="order-2 text-left lg:order-1 lg:col-span-7"
        >
          <div className="mb-8 flex flex-wrap items-center gap-x-5 gap-y-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-gray-400">
            <span className="inline-flex items-center gap-2 text-gray-200">
              <span className="h-2 w-2 rounded-full bg-cyan-300" />
              B.Tech student · aspiring AI engineer
            </span>
            <span>India · Portfolio 2026</span>
          </div>

          <h1 className="max-w-4xl text-[clamp(3.8rem,9vw,7.5rem)] font-semibold leading-[0.88] tracking-[-0.075em] text-white">
            Ayush Kumar
            <span className="mt-2 block text-gray-400">Verma<span className="text-cyan-300">.</span></span>
          </h1>

          <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm font-medium uppercase tracking-[0.14em] text-gray-300 sm:text-base">
            <span>AI &amp; machine learning</span>
            <span className="text-cyan-400">/</span>
            <span>Software development</span>
            <span className="text-cyan-400">/</span>
            <span>Entrepreneurship</span>
          </div>

          <p className="mt-6 max-w-xl text-base leading-8 text-gray-400 sm:text-lg">
            I’m a Computer Science Engineering student who enjoys turning ideas into practical products. I’m building on my data analytics foundation while learning AI, machine learning, and software engineering.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-3 rounded-full bg-stone-100 px-6 py-3.5 text-sm font-semibold text-neutral-950 transition-colors hover:bg-cyan-200"
            >
              Explore selected work
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white/50 hover:bg-white/5"
            >
              <Download className="h-4 w-4" />
              Resume
            </button>
          </div>

          <div className="mt-10 flex items-center gap-3 border-t border-white/10 pt-6">
            <span className="mr-2 text-xs uppercase tracking-[0.18em] text-gray-500">Find me</span>
            <a
              href="https://linkedin.com/in/ayush-kumar-verma"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/15 p-2.5 text-gray-300 transition-colors hover:border-cyan-300/60 hover:text-cyan-200"
              aria-label="LinkedIn profile"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href="https://github.com/Ayushverma-3107"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/15 p-2.5 text-gray-300 transition-colors hover:border-cyan-300/60 hover:text-cyan-200"
              aria-label="GitHub profile"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href="mailto:ayushkumarv561@gmail.com"
              className="rounded-full border border-white/15 p-2.5 text-gray-300 transition-colors hover:border-cyan-300/60 hover:text-cyan-200"
              aria-label="Email Ayush"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
          className="order-1 lg:order-2 lg:col-span-5"
        >
          <div className="mx-auto max-w-[440px] lg:ml-auto">
            <div className={`profile-card${isProfileFlipped ? ' is-flipped' : ''}`}>
              <div className="profile-card__inner">
                <button
                  ref={frontButtonRef}
                  type="button"
                  className="profile-card__face profile-card__front"
                  onClick={showProfileDetails}
                  aria-expanded={isProfileFlipped}
                  aria-controls="ayush-profile-details"
                  aria-hidden={isProfileFlipped}
                  tabIndex={isProfileFlipped ? -1 : 0}
                  aria-label="Turn the profile card to read about Ayush"
                >
                  <span className="profile-card__index">01</span>
                  <span className="profile-card__portrait-ring">
                    <img
                      src={`${import.meta.env.BASE_URL}ayush-portrait.jpg`}
                      alt="Portrait of Ayush Kumar Verma"
                      className="profile-card__image"
                      fetchPriority="high"
                    />
                  </span>
                  <span className="profile-card__front-info">
                    <span className="profile-card__name">Ayush Kumar Verma</span>
                    <span className="profile-card__role">B.Tech · Computer Science &amp; Engineering</span>
                  </span>
                  <span className="profile-card__hint">Tap to know more <ArrowRight className="h-4 w-4" aria-hidden="true" /></span>
                </button>

                <div
                  id="ayush-profile-details"
                  className="profile-card__face profile-card__back"
                  aria-hidden={!isProfileFlipped}
                >
                  <div className="profile-card__identity">
                    <span className="profile-card__monogram" aria-hidden="true">AV</span>
                    <span>
                      <span className="profile-card__back-name">Ayush Kumar Verma</span>
                      <span className="profile-card__back-role">Aspiring AI Engineer</span>
                    </span>
                  </div>
                  <p className="profile-card__bio">
                    B.Tech student exploring AI, data analytics, and software development. I enjoy learning by building practical products.
                  </p>
                  <div className="profile-card__education">
                    <GraduationCap className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <span>B.Tech · Computer Science &amp; Engineering</span>
                  </div>
                  <div className="profile-card__links">
                    <a
                      href="https://www.linkedin.com/in/ayush-kumar-verma-3107/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="profile-card__link profile-card__link--linkedin"
                      tabIndex={isProfileFlipped ? 0 : -1}
                    >
                      <Linkedin className="h-4 w-4" aria-hidden="true" />
                      LinkedIn profile
                    </a>
                    <a
                      href="https://github.com/Ayushverma-3107"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="profile-card__link"
                      tabIndex={isProfileFlipped ? 0 : -1}
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      GitHub
                    </a>
                    <a
                      href="tel:+919142347291"
                      className="profile-card__link"
                      aria-label="Call Ayush at 9142347291"
                      tabIndex={isProfileFlipped ? 0 : -1}
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      9142347291
                    </a>
                    <button
                      ref={backButtonRef}
                      type="button"
                      className="profile-card__link profile-card__link--back"
                      onClick={showPortrait}
                      tabIndex={isProfileFlipped ? 0 : -1}
                    >
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      Back
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
