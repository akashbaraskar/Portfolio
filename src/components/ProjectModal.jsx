import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Github,
  ExternalLink,
  CheckCircle,
  Clock,
  Layers,
  Sparkles,
  Lightbulb,
  Compass,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';

const statusConfig = {
  Completed: { color: '#22c55e', bg: 'rgba(34,197,94,0.12)', label: 'Completed' },
  'In Development': { color: '#f59e0b', bg: 'rgba(245,158,11,0.12)', label: 'In Development' },
  Planned: { color: '#6366f1', bg: 'rgba(99,102,241,0.12)', label: 'Planned' },
};

export default function ProjectModal({ project, isOpen, onClose, theme }) {
  const isDark = theme === 'dark';

  // Lock body scroll and listen for Escape key
  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!project) return null;

  const status = statusConfig[project.status] || statusConfig.Completed;
  const accentColor = project.color || '#6366f1';
  const features = project.features || [];
  const tags = project.tags || [];
  const roadmap = project.roadmap || [];

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', duration: 0.35, bounce: 0.15 }}
            className={`relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl border shadow-2xl z-10 custom-scrollbar ${
              isDark
                ? 'bg-dark-card border-dark-border text-dark-text shadow-black/60'
                : 'bg-light-card border-light-border text-light-text shadow-slate-300/60'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header / Banner */}
            <div
              className="relative p-6 sm:p-8 rounded-t-3xl border-b overflow-hidden"
              style={{
                borderColor: isDark ? 'rgba(30, 30, 46, 0.8)' : 'rgba(226, 232, 240, 0.8)',
                background: `linear-gradient(135deg, ${accentColor}15 0%, transparent 100%)`,
              }}
            >
              <button
                onClick={onClose}
                className={`absolute top-5 right-5 p-2 rounded-xl border transition-all duration-200 focus-ring ${
                  isDark
                    ? 'border-dark-border bg-dark-surface text-dark-muted hover:text-white hover:border-accent/40'
                    : 'border-light-border bg-light-surface text-light-muted hover:text-black hover:border-accent/40'
                }`}
                aria-label="Close project modal"
              >
                <X size={18} />
              </button>

              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold"
                  style={{ background: status.bg, color: status.color }}
                >
                  {project.status === 'Completed' || !project.status ? <CheckCircle size={12} /> : <Clock size={12} />}
                  {status.label}
                </span>

                {project.category && (
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-accent/15 text-accent border border-accent/25">
                    {project.category}
                  </span>
                )}
              </div>

              <h3 id="modal-title" className="text-2xl sm:text-3xl font-bold tracking-tight mb-1">
                {project.title}
              </h3>
              {project.subtitle && (
                <p className="text-accent text-sm sm:text-base font-medium">
                  {project.subtitle}
                </p>
              )}
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 space-y-6">
              {/* Detailed Description */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-accent mb-2 flex items-center gap-1.5">
                  <Sparkles size={14} /> Project Overview
                </h4>
                <p className={`text-sm sm:text-base leading-relaxed ${isDark ? 'text-dark-muted' : 'text-light-muted'}`}>
                  {project.longDescription || project.description}
                </p>
              </div>

              {/* Problem vs Solution Grid */}
              {(project.problemStatement || project.solutionOverview) && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {project.problemStatement && (
                    <div
                      className={`p-4 rounded-2xl border ${
                        isDark ? 'bg-dark-surface/60 border-dark-border' : 'bg-light-surface/60 border-light-border'
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-2 text-amber-500 font-semibold text-xs uppercase tracking-wider">
                        <Lightbulb size={15} /> Problem Statement
                      </div>
                      <p className={`text-xs sm:text-sm leading-relaxed ${isDark ? 'text-dark-muted' : 'text-light-muted'}`}>
                        {project.problemStatement}
                      </p>
                    </div>
                  )}

                  {project.solutionOverview && (
                    <div
                      className={`p-4 rounded-2xl border ${
                        isDark ? 'bg-dark-surface/60 border-dark-border' : 'bg-light-surface/60 border-light-border'
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-2 text-emerald-500 font-semibold text-xs uppercase tracking-wider">
                        <ShieldCheck size={15} /> Engineering Solution
                      </div>
                      <p className={`text-xs sm:text-sm leading-relaxed ${isDark ? 'text-dark-muted' : 'text-light-muted'}`}>
                        {project.solutionOverview}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* System Architecture */}
              {project.architecture && (
                <div
                  className={`p-4 rounded-2xl border ${
                    isDark ? 'bg-dark-surface/60 border-dark-border' : 'bg-light-surface/60 border-light-border'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-2 text-accent font-semibold text-xs uppercase tracking-wider">
                    <Layers size={15} /> Architecture & Data Flow
                  </div>
                  <p className={`text-xs sm:text-sm leading-relaxed ${isDark ? 'text-dark-muted' : 'text-light-muted'}`}>
                    {project.architecture}
                  </p>
                </div>
              )}

              {/* Key Features */}
              {features.length > 0 && (
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-accent mb-3 flex items-center gap-1.5">
                    <CheckCircle size={14} /> Key Features & Capabilities
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {features.map((feature, i) => (
                      <div
                        key={i}
                        className={`flex items-start gap-2.5 p-2.5 rounded-xl border text-xs sm:text-sm ${
                          isDark ? 'bg-dark-surface/40 border-dark-border/60 text-dark-text' : 'bg-light-surface/40 border-light-border/60 text-light-text'
                        }`}
                      >
                        <span className="text-accent font-bold mt-0.5">•</span>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tech Stack Tags */}
              {tags.length > 0 && (
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-accent mb-2.5 flex items-center gap-1.5">
                    <Layers size={14} /> Technology Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1.5 rounded-lg text-xs font-mono font-medium border"
                        style={{
                          background: accentColor + '12',
                          borderColor: accentColor + '30',
                          color: isDark ? '#e2e8f0' : '#1e293b',
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Future Roadmap */}
              {roadmap.length > 0 && (
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-accent mb-2.5 flex items-center gap-1.5">
                    <Compass size={14} /> Future Roadmap & Enhancements
                  </h4>
                  <ul className="space-y-1.5">
                    {roadmap.map((item, idx) => (
                      <li
                        key={idx}
                        className={`flex items-start gap-2 text-xs sm:text-sm ${isDark ? 'text-dark-muted' : 'text-light-muted'}`}
                      >
                        <ArrowRight size={13} className="text-accent mt-1 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Modal Footer / Actions */}
            <div
              className={`p-6 sm:p-8 rounded-b-3xl border-t flex flex-col sm:flex-row items-center justify-between gap-3 ${
                isDark ? 'bg-dark-surface/50 border-dark-border' : 'bg-light-surface/50 border-light-border'
              }`}
            >
              <div className="text-xs text-center sm:text-left">
                <span className={isDark ? 'text-dark-muted' : 'text-light-muted'}>
                  Interested in discussing this project?
                </span>{' '}
                <a
                  href="#contact"
                  onClick={() => onClose()}
                  className="text-accent font-semibold hover:underline"
                >
                  Reach out directly →
                </a>
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary py-2.5 px-4 text-xs sm:text-sm flex-1 sm:flex-initial justify-center focus-ring"
                  >
                    <Github size={15} />
                    View GitHub Repo
                  </a>
                )}

                {project.demo ? (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary py-2.5 px-4 text-xs sm:text-sm flex-1 sm:flex-initial justify-center focus-ring"
                  >
                    Live Demo
                    <ExternalLink size={14} />
                  </a>
                ) : (
                  <button
                    disabled
                    className="btn-secondary py-2.5 px-4 text-xs sm:text-sm flex-1 sm:flex-initial justify-center opacity-60 cursor-not-allowed"
                    title="Live deployment is currently in development"
                  >
                    Demo Coming Soon
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
