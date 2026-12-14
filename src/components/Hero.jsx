import { motion } from 'framer-motion';
import { ArrowDown, Download, Mail, Github, Linkedin, Terminal, Code2, Braces } from 'lucide-react';
import { personalInfo } from '../data/config';
import { projects } from '../data/projects';
import { certifications } from '../data/certifications';
import { useTypingEffect } from '../hooks/useTypingEffect';

const techBadges = [
  { label: 'React.js', color: '#61dafb', bg: 'rgba(97,218,251,0.1)' },
  { label: 'Node.js', color: '#68a063', bg: 'rgba(104,160,99,0.1)' },
  { label: 'MongoDB', color: '#47a248', bg: 'rgba(71,162,72,0.1)' },
  { label: 'Express.js', color: '#2807fa', bg: 'rgba(100, 62, 205, 0.14)' },
  { label: 'JavaScript', color: '#f7df1e', bg: 'rgba(247,223,30,0.1)' },
  { label: 'SQL', color: '#06b6d4', bg: 'rgba(6,182,212,0.1)' },
];

const codeLines = [
  { text: 'const developer = {', color: '#e2e8f0' },
  { text: '  name: "Akash Baraskar",', color: '#a78bfa' },
  { text: '  stack: ["React", "Node", "Mongo"],', color: '#34d399' },
  { text: '  passion: "Building web apps",', color: '#fbbf24' },
  { text: '  status: "Open to opportunities"', color: '#60a5fa' },
  { text: '};', color: '#e2e8f0' },
];

function HeroVisual() {
  return (
    <div className="relative flex flex-col items-center justify-center gap-4">
      {/* Developer Card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.7 }}
        className="float-animation w-full max-w-sm"
      >
        {/* Terminal Card */}
        <div className="terminal shadow-glow-lg">
          {/* Terminal header */}
          <div className="terminal-header px-4 py-3 flex items-center gap-2">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
            </div>
            <span className="text-xs font-mono text-dark-muted ml-2 flex items-center gap-1">
              <Terminal size={11} />
              developer.js
            </span>
          </div>
          {/* Code content */}
          <div className="p-5 space-y-1">
            {codeLines.map((line, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + i * 0.1, duration: 0.3 }}
                className="font-mono text-sm leading-relaxed"
                style={{ color: line.color }}
              >
                <span className="text-dark-muted mr-3 select-none text-xs">{(i + 1).toString().padStart(2, '0')}</span>
                {line.text}
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Tech badges floating around */}
      <div className="flex flex-wrap justify-center gap-2 max-w-sm">
        {techBadges.map((badge, i) => (
          <motion.span
            key={badge.label}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.0 + i * 0.08, duration: 0.3 }}
            className="px-3 py-1.5 rounded-full text-xs font-semibold font-mono border"
            style={{
              color: badge.color,
              background: badge.bg,
              borderColor: badge.color + '30',
            }}
          >
            {badge.label}
          </motion.span>
        ))}
      </div>

      {/* Decorative icon badges */}
      <motion.div
        initial={{ opacity: 0, rotate: -10, scale: 0.8 }}
        animate={{ opacity: 1, rotate: 0, scale: 1 }}
        transition={{ delay: 1.4, duration: 0.5 }}
        className="absolute -top-6 -right-4 w-12 h-12 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center shadow-glow"
      >
        <Code2 size={22} className="text-accent" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, rotate: 10, scale: 0.8 }}
        animate={{ opacity: 1, rotate: 0, scale: 1 }}
        transition={{ delay: 1.6, duration: 0.5 }}
        className="absolute -bottom-4 -left-4 w-10 h-10 rounded-xl bg-violet/10 border border-violet/20 flex items-center justify-center"
      >
        <Braces size={18} className="text-violet-light" />
      </motion.div>
    </div>
  );
}

export default function Hero({ theme }) {
  const typedText = useTypingEffect(personalInfo.typingPhrases, 75, 45, 2200);
  const isDark = theme === 'dark';

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className={`relative min-h-screen flex items-center pt-16 overflow-hidden ${
        isDark ? 'bg-dark-bg' : 'bg-light-bg'
      }`}
      aria-label="Hero section"
    >
      {/* Background decorations */}
      <div className="absolute inset-0 hero-gradient pointer-events-none" aria-hidden="true" />
      <div className="absolute inset-0 dot-grid opacity-40 pointer-events-none" aria-hidden="true" />

      {/* Glowing orb */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 70%)' }}
        aria-hidden="true"
      />

      <div className="section-container relative z-10 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left: Content */}
          <div className="text-center lg:text-left">
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 mb-4"
            >
              <span className="flex h-2 w-2 rounded-full bg-accent animate-pulse" />
              <span className="font-mono text-xs font-medium tracking-widest uppercase text-accent">
                {personalInfo.eyebrow}
              </span>
            </motion.div>

            {/* Main heading */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className={`text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight mb-3 ${
                isDark ? 'text-dark-text' : 'text-light-text'
              }`}
            >
              Hi, I&apos;m{' '}
              <span className="gradient-text">{personalInfo.name.split(' ')[0]}</span>
              <br />
              <span className={isDark ? 'text-dark-text' : 'text-light-text'}>
                {personalInfo.name.split(' ')[1]}.
              </span>
            </motion.h1>

            {/* Typing animation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.6 }}
              className="h-8 flex items-center justify-center lg:justify-start mb-4"
              aria-live="polite"
              aria-label={`Currently: ${typedText}`}
            >
              <span className={`text-lg sm:text-xl font-semibold ${isDark ? 'text-dark-muted' : 'text-light-muted'}`}>
                {typedText}
                <span className="typing-cursor" aria-hidden="true" />
              </span>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.6 }}
              className={`text-sm sm:text-base leading-relaxed max-w-xl mx-auto lg:mx-0 mb-6 ${
                isDark ? 'text-dark-muted' : 'text-light-muted'
              }`}
            >
              I build responsive web applications using modern JavaScript technologies,
              enjoy solving technical problems, and continuously work on projects that
              turn ideas into practical solutions.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.6 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 mb-6"
            >
              <button
                onClick={scrollToProjects}
                className="btn-primary w-full sm:w-auto focus-ring"
              >
                <Code2 size={16} />
                Explore My Projects
              </button>

              {personalInfo.resumeAvailable ? (
                <a
                  href={personalInfo.resumePath}
                  download
                  className="btn-secondary w-full sm:w-auto focus-ring"
                >
                  <Download size={16} />
                  Download Resume
                </a>
              ) : (
                <button
                  className="btn-secondary w-full sm:w-auto focus-ring"
                  title="Resume"
                  
                >
                  <Download size={16} />
                  Resume
                </button>
              )}

              <button
                onClick={scrollToContact}
                className="btn-secondary w-full sm:w-auto focus-ring"
              >
                <Mail size={16} />
                Contact Me
              </button>
            </motion.div>

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.6 }}
              className="flex items-center gap-4 justify-center lg:justify-start"
            >
              <span className={`text-xs font-mono ${isDark ? 'text-dark-muted' : 'text-light-muted'}`}>
                Find me on
              </span>
              <div className="flex items-center gap-2">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-1.5 text-sm font-medium px-3 py-2 rounded-lg border transition-all duration-200 focus-ring ${
                    isDark
                      ? 'border-dark-border text-dark-muted hover:text-dark-text hover:border-accent/40 bg-dark-card'
                      : 'border-light-border text-light-muted hover:text-light-text hover:border-accent/40 bg-light-card'
                  }`}
                  aria-label="GitHub profile (opens in new tab)"
                >
                  <Github size={15} />
                  GitHub
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-1.5 text-sm font-medium px-3 py-2 rounded-lg border transition-all duration-200 focus-ring ${
                    isDark
                      ? 'border-dark-border text-dark-muted hover:text-dark-text hover:border-accent/40 bg-dark-card'
                      : 'border-light-border text-light-muted hover:text-light-text hover:border-accent/40 bg-light-card'
                  }`}
                  aria-label="LinkedIn profile (opens in new tab)"
                >
                  <Linkedin size={15} />
                  LinkedIn
                </a>
              </div>
            </motion.div>

            {/* Quick Metrics */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65, duration: 0.6 }}
              className={`mt-6 pt-5 border-t grid grid-cols-2 sm:grid-cols-4 gap-4 text-center lg:text-left ${
                isDark ? 'border-dark-border/60' : 'border-light-border'
              }`}
            >
              <div>
                <p className="text-xl sm:text-2xl font-bold font-mono text-accent">{projects.length}+</p>
                <p className={`text-xs ${isDark ? 'text-dark-muted' : 'text-light-muted'}`}>Built Projects</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-bold font-mono text-accent">{certifications.length}</p>
                <p className={`text-xs ${isDark ? 'text-dark-muted' : 'text-light-muted'}`}>Certifications</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-bold font-mono text-accent">MERN</p>
                <p className={`text-xs ${isDark ? 'text-dark-muted' : 'text-light-muted'}`}>Core Stack</p>
              </div>
              {/* <div>
                <p className="text-xl sm:text-2xl font-bold font-mono text-accent">2027</p>
                <p className={`text-xs ${isDark ? 'text-dark-muted' : 'text-light-muted'}`}>B.Tech</p>
              </div> */}
            </motion.div>
          </div>

          {/* Right: Visual */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="hidden lg:flex justify-center items-center relative"
          >
            <HeroVisual />
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2"
          aria-hidden="true"
        >
          <span className={`text-xs font-mono ${isDark ? 'text-dark-muted' : 'text-light-muted'}`}>
            scroll
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ArrowDown size={16} className={isDark ? 'text-dark-muted' : 'text-light-muted'} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
