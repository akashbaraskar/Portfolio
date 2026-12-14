import { motion } from 'framer-motion';
import { ExternalLink, Award, Shield, Cloud, FileText, Eye } from 'lucide-react';
import { certifications } from '../data/certifications';
import { useInView } from '../hooks/useInView';

// Org logo components
function OrgLogo({ logo, color }) {
  const logos = {
    'google-cloud': () => (
      <svg viewBox="0 0 24 24" width="28" height="28">
        <path d="M12.19 2.38a9.344 9.344 0 0 0-9.234 6.893c.053-.02-.055.013 0 0C1.67 10.563 1 12.33 1 14.19c0 5.013 4.006 9.006 9.013 9.006h.137l.82-1.415-1.48-1.48C8.46 20.3 7 17.42 7 14.19c0-2.73 1.16-5.2 3.01-6.95l4.02 4.02A2.55 2.55 0 0 1 12 14.19c0 1.41 1.14 2.55 2.55 2.55s2.55-1.14 2.55-2.55a2.55 2.55 0 0 0-2.55-2.55c-.28 0-.55.04-.8.12L9.73 7.25A9.307 9.307 0 0 1 12.19 6.8c1.53 0 2.97.37 4.24 1.02l1.42-1.42A11.27 11.27 0 0 0 12.19 4.8v-.01a9.25 9.25 0 0 1 8.42 5.41h2.08A11.27 11.27 0 0 0 12.19 2.38z" fill="#4285f4"/>
        <path d="M17.5 14.19c0 2.93-2.38 5.3-5.3 5.3a5.28 5.28 0 0 1-3.79-1.6l-1.45 1.45A7.27 7.27 0 0 0 12.2 21.5c4.03 0 7.3-3.27 7.3-7.3 0-3.8-2.91-6.92-6.62-7.26v2.02c2.59.33 4.62 2.53 4.62 5.23z" fill="#0f9d58"/>
        <path d="M5.13 14.19c0-1.17.27-2.28.76-3.26L4.28 9.32A9.25 9.25 0 0 0 3.1 14.19c0 2.54.97 4.85 2.55 6.59l1.46-1.46a7.23 7.23 0 0 1-1.98-5.13z" fill="#fbbc05"/>
        <path d="M12.19 6.8c1.53 0 2.97.37 4.24 1.02l1.42-1.42A11.27 11.27 0 0 0 12.19 4.8" fill="#ea4335"/>
      </svg>
    ),
    oracle: () => (
      <svg viewBox="0 0 24 24" width="28" height="28">
        <path d="M16.412 4.412H7.59a7.59 7.59 0 0 0 0 15.176h8.82a7.59 7.59 0 0 0 0-15.176zm-.08 12.502H7.668a4.914 4.914 0 1 1 0-9.827h8.663a4.914 4.914 0 0 1 0 9.827z" fill="#f80000"/>
      </svg>
    ),
    cisco: () => (
      <svg viewBox="0 0 24 24" width="28" height="28">
        <path d="M11.927 0C5.338 0 0 5.338 0 11.927c0 6.588 5.338 11.926 11.927 11.926 6.59 0 11.927-5.338 11.927-11.926C23.854 5.338 18.517 0 11.927 0zm0 2.386c5.266 0 9.541 4.275 9.541 9.541 0 5.265-4.275 9.54-9.541 9.54-5.265 0-9.54-4.275-9.54-9.54 0-5.266 4.275-9.541 9.54-9.541zm-.318 3.819a.954.954 0 0 0-.636 1.66v5.246a.954.954 0 0 0 1.908 0V7.865a.954.954 0 0 0-1.272-1.66zm-3.819 1.908a.954.954 0 1 0 0 1.908.954.954 0 0 0 0-1.908zm7.638 0a.954.954 0 1 0 0 1.908.954.954 0 0 0 0-1.908zM4.457 9.54a.954.954 0 1 0 0 1.909.954.954 0 0 0 0-1.909zm14.94 0a.954.954 0 1 0 0 1.909.954.954 0 0 0 0-1.909zM8.108 13.36a.954.954 0 1 0 0 1.907.954.954 0 0 0 0-1.907zm7.638 0a.954.954 0 1 0 0 1.907.954.954 0 0 0 0-1.907zm-3.819 1.909a.954.954 0 1 0 0 1.908.954.954 0 0 0 0-1.908z" fill="#1ba0d7"/>
      </svg>
    ),
    'research-paper': () => <FileText size={22} style={{ color }} />,
    conference: () => <Award size={22} style={{ color }} />,
  };

  const LogoComponent = logos[logo];
  if (LogoComponent) return <LogoComponent />;

  // Fallback
  return <Award size={22} style={{ color }} />;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Certifications({ theme }) {
  const [ref, inView] = useInView({ threshold: 0.05 });
  const isDark = theme === 'dark';

  const gridColsClass =
    certifications.length === 1
      ? 'grid-cols-1 max-w-md mx-auto'
      : certifications.length === 2
        ? 'grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto'
        : certifications.length === 3
          ? 'grid-cols-1 md:grid-cols-3 max-w-5xl mx-auto'
          : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4';

  return (
    <section
      id="certifications"
      className={`py-14 lg:py-20 ${isDark ? 'bg-dark-bg' : 'bg-light-bg'}`}
      aria-labelledby="certifications-heading"
    >
      <div className="section-container">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {/* Header */}
          <motion.div variants={itemVariants} className="mb-10 text-center">
            <p className="section-label justify-center">
              <span className="w-8 h-px bg-accent inline-block" />
              Credentials
              <span className="w-8 h-px bg-accent inline-block" />
            </p>
            <h2 id="certifications-heading" className="section-title mb-3">
              Certifications
            </h2>
            <p className={`max-w-xl mx-auto text-sm sm:text-base ${isDark ? 'text-dark-muted' : 'text-light-muted'}`}>
              Industry-recognized credentials and academic research presentation certificates.
            </p>
          </motion.div>

          {/* Certification cards */}
          <div className={`grid ${gridColsClass} gap-5`}>
            {certifications.map((cert, i) => {
              const accentColor = cert.color || '#6366f1';
              return (
                <motion.article
                  key={cert.id ?? `${cert.title}-${i}`}
                  variants={itemVariants}
                  className={`p-4 rounded-2xl border flex flex-col gap-3 h-full transition-all duration-200 group hover:-translate-y-1 ${
                    isDark
                      ? 'bg-dark-card border-dark-border hover:border-accent/30'
                      : 'bg-light-card border-light-border hover:border-accent/30'
                  }`}
                  aria-label={`Certification: ${cert.title}`}
                >
                  {/* Icon & year */}
                  <div className="flex items-center justify-between">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center border"
                      style={{ background: accentColor + '12', borderColor: accentColor + '25' }}
                    >
                      <OrgLogo logo={cert.logo} color={accentColor} />
                    </div>
                    {cert.year && (
                      <span
                        className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded-md"
                        style={{ background: accentColor + '12', color: accentColor }}
                      >
                        {cert.year}
                      </span>
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 flex flex-col">
                    <p
                      title={cert.organization}
                      className={`text-[11px] font-semibold uppercase tracking-wider mb-1 line-clamp-1 ${
                        isDark ? 'text-dark-muted' : 'text-light-muted'
                      }`}
                    >
                      {cert.organization}
                    </p>
                    <h3
                      title={cert.title}
                      className={`font-semibold text-sm leading-snug mb-1.5 line-clamp-2 ${
                        isDark ? 'text-dark-text' : 'text-light-text'
                      }`}
                    >
                      {cert.title}
                    </h3>
                    <p
                      title={cert.description}
                      className={`text-xs leading-relaxed line-clamp-3 ${
                        isDark ? 'text-dark-muted' : 'text-light-muted'
                      }`}
                    >
                      {cert.description}
                    </p>
                  </div>

                  {/* Action */}
                  <div className={`pt-2.5 border-t mt-auto ${isDark ? 'border-dark-border' : 'border-light-border'}`}>
                    {cert.verifyUrl ? (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-accent/10 text-accent border border-accent/25 hover:bg-accent/20 hover:border-accent/40 transition-all duration-200 focus-ring"
                        aria-label={`View ${cert.title} certificate (opens in new tab)`}
                      >
                        <Eye size={13} />
                        <span>View Certificate</span>
                        <ExternalLink size={11} />
                      </a>
                    ) : (
                      <div className={`flex items-center justify-center gap-1.5 py-1 text-xs ${isDark ? 'text-dark-muted' : 'text-light-muted'}`}>
                        <Shield size={13} className="text-accent" />
                        <span>Credential verified</span>
                      </div>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* Cloud badge */}
          <motion.div
            variants={itemVariants}
            className={`mt-8 flex items-center justify-center gap-2.5 py-3 px-4 rounded-xl border max-w-md mx-auto ${
              isDark ? 'bg-dark-card border-dark-border' : 'bg-light-card border-light-border'
            }`}
          >
            <Cloud size={16} className="text-accent flex-shrink-0" />
            <p className={`text-xs sm:text-sm ${isDark ? 'text-dark-muted' : 'text-light-muted'}`}>
              Continuing to learn cloud architecture, security, and DevOps
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
