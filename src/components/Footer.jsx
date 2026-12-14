import { Github, Linkedin, Mail, Heart, ArrowUp } from 'lucide-react';
import { personalInfo } from '../data/config';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certifications', href: '#certifications' },
  // { label: 'Journey', href: '#journey' },
  { label: 'Contact', href: '#contact' },
];

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer({ theme }) {
  const isDark = theme === 'dark';

  const handleNavClick = (href) => {
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      const navHeight = 80;
      const top = el.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      className={`border-t py-7 ${
        isDark ? 'bg-dark-surface border-dark-border' : 'bg-light-surface border-light-border'
      }`}
      role="contentinfo"
    >
      <div className="section-container">
        <div className="flex flex-col items-center gap-4">
          {/* Logo + tagline */}
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-1.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent to-violet flex items-center justify-center font-bold text-white text-xs">
                AB
              </div>
              <span className={`font-semibold text-sm ${isDark ? 'text-dark-text' : 'text-light-text'}`}>
                Akash Baraskar
              </span>
            </div>
            <p className={`text-xs max-w-xs ${isDark ? 'text-dark-muted' : 'text-light-muted'}`}>
              Building, learning, and improving
            </p>
          </div>

          {/* Nav links */}
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap justify-center gap-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                    className={`px-2.5 py-1 rounded-lg text-xs sm:text-sm transition-colors duration-200 focus-ring ${
                      isDark
                        ? 'text-dark-muted hover:text-accent'
                        : 'text-light-muted hover:text-accent'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social links & Back to top */}
          <div className="flex items-center gap-2.5">
            {[
              { href: personalInfo.github, Icon: Github, label: 'GitHub profile' },
              { href: personalInfo.linkedin, Icon: Linkedin, label: 'LinkedIn profile' },
              { href: `mailto:${personalInfo.email}`, Icon: Mail, label: 'Send email' },
            ].map(({ href, Icon, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('mailto') ? undefined : '_blank'}
                rel={href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 focus-ring ${
                  isDark
                    ? 'border-dark-border text-dark-muted hover:text-accent hover:border-accent/40 bg-dark-card'
                    : 'border-light-border text-light-muted hover:text-accent hover:border-accent/40 bg-light-card'
                }`}
                aria-label={label}
              >
                <Icon size={15} />
              </a>
            ))}

            {/* Back to top button */}
            <button
              onClick={scrollToTop}
              className={`h-9 flex items-center gap-1.5 px-3 rounded-xl border text-xs font-medium transition-all duration-200 hover:-translate-y-0.5 focus-ring ${
                isDark
                  ? 'border-dark-border text-dark-muted hover:text-accent hover:border-accent/40 bg-dark-card'
                  : 'border-light-border text-light-muted hover:text-accent hover:border-accent/40 bg-light-card'
              }`}
              aria-label="Scroll back to top of page"
            >
              <ArrowUp size={13} />
              <span>Back to Top</span>
            </button>
          </div>

          {/* Divider */}
          <div className={`w-full h-px ${isDark ? 'bg-dark-border' : 'bg-light-border'}`} />

          {/* Copyright */}
          <div className={`flex flex-col sm:flex-row items-center gap-2 text-xs ${isDark ? 'text-dark-muted' : 'text-light-muted'}`}>
            <span>© {CURRENT_YEAR} Akash Baraskar. All rights reserved.</span>
            <span className="hidden sm:block">•</span>
            <span className="flex items-center gap-1">
              Built with React & Tailwind CSS
              <Heart size={10} className="text-accent fill-accent" aria-hidden="true" />
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
