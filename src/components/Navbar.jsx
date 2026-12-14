import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ExternalLink } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { useActiveSection } from '../hooks/useActiveSection';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certifications', href: '#certifications' },
  // { label: 'Journey', href: '#journey' },
  { label: 'Contact', href: '#contact' },
];

const sectionIds = ['home', 'about', 'skills', 'projects', 'certifications', 'journey', 'contact'];

export default function Navbar({ theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeSection = useActiveSection(sectionIds);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Close mobile menu when pressing Escape
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const handleNavClick = (href) => {
    setMobileOpen(false);
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      const navHeight = 80;
      const top = el.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const isDark = theme === 'dark';

  return (
    <>
      <header
        className={`
          fixed top-0 left-0 right-0 z-50 transition-all duration-300
          ${scrolled
            ? isDark
              ? 'bg-dark-bg/90 backdrop-blur-md border-b border-dark-border/60 shadow-lg shadow-black/20'
              : 'bg-light-bg/90 backdrop-blur-md border-b border-light-border shadow-sm'
            : 'bg-transparent'
          }
        `}
        role="banner"
      >
        <nav className="section-container" role="navigation" aria-label="Main navigation">
          <div className="flex items-center justify-between h-16 md:h-18">
            {/* Logo / Monogram */}
            <a
              href="#home"
              onClick={(e) => { e.preventDefault(); handleNavClick('#home'); }}
              className="flex items-center gap-2.5 group focus-ring rounded-lg"
              aria-label="Akash Baraskar — Back to top"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent to-violet flex items-center justify-center font-bold text-white text-sm shadow-glow group-hover:shadow-glow-lg transition-all duration-200">
                AB
              </div>
              <span className={`font-semibold text-sm hidden sm:block ${isDark ? 'text-dark-text' : 'text-light-text'}`}>
                Akash Baraskar
              </span>
            </a>

            {/* Desktop Nav Links */}
            <ul className="hidden md:flex items-center gap-1" role="list">
              {navLinks.map((link) => {
                const id = link.href.replace('#', '');
                const isActive = activeSection === id;
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                      className={`nav-link px-3 py-2 rounded-lg focus-ring ${isActive ? 'active' : ''}`}
                      aria-current={isActive ? 'location' : undefined}
                    >
                      {link.label}
                      {isActive && (
                        <motion.div
                          layoutId="nav-indicator"
                          className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent rounded-full"
                          style={{ position: 'absolute', bottom: '-2px' }}
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>

            {/* Right controls */}
            <div className="flex items-center gap-2">
              <ThemeToggle theme={theme} onToggle={onToggleTheme} />

              {/* CTA button */}
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); handleNavClick('#contact'); }}
                className="hidden md:inline-flex btn-primary text-xs py-2 px-4 focus-ring"
              >
                Let&apos;s Talk
              </a>

              {/* Mobile hamburger */}
              <button
                onClick={() => setMobileOpen(prev => !prev)}
                className={`md:hidden w-10 h-10 rounded-xl flex items-center justify-center border transition-colors duration-200 focus-ring ${
                  isDark
                    ? 'bg-dark-card border-dark-border text-dark-muted hover:text-accent'
                    : 'bg-light-card border-light-border text-light-muted hover:text-accent'
                }`}
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={mobileOpen ? 'close' : 'open'}
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    {mobileOpen ? <X size={18} /> : <Menu size={18} />}
                  </motion.div>
                </AnimatePresence>
              </button>
            </div>
          </div>
        </nav>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2, ease: 'easeInOut' }}
              className={`md:hidden border-t overflow-hidden ${
                isDark
                  ? 'bg-dark-surface border-dark-border'
                  : 'bg-light-surface border-light-border'
              }`}
            >
              <div className="section-container py-4">
                <ul className="space-y-1" role="list">
                  {navLinks.map((link) => {
                    const id = link.href.replace('#', '');
                    const isActive = activeSection === id;
                    return (
                      <li key={link.href}>
                        <a
                          href={link.href}
                          onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                          className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors duration-200 focus-ring ${
                            isActive
                              ? 'bg-accent/10 text-accent'
                              : isDark
                                ? 'text-dark-muted hover:text-dark-text hover:bg-dark-card'
                                : 'text-light-muted hover:text-light-text hover:bg-light-card'
                          }`}
                          aria-current={isActive ? 'location' : undefined}
                        >
                          {link.label}
                        </a>
                      </li>
                    );
                  })}
                </ul>
                <div className="mt-4 pt-4 border-t border-dark-border/40">
                  <a
                    href="#contact"
                    onClick={(e) => { e.preventDefault(); handleNavClick('#contact'); }}
                    className="btn-primary w-full justify-center text-sm focus-ring"
                  >
                    Let&apos;s Talk
                    <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Overlay for mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/50 md:hidden"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>
    </>
  );
}
