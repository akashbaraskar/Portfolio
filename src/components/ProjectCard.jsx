import { motion } from 'framer-motion';
import { Github, ArrowUpRight, CheckCircle, Clock, BookOpen } from 'lucide-react';

const statusConfig = {
  Completed: { color: '#22c55e', bg: 'rgba(34,197,94,0.1)', label: 'Completed' },
  'In Development': { color: '#f59e0b', bg: 'rgba(245,158,11,0.1)', label: 'In Development' },
  Planned: { color: '#6366f1', bg: 'rgba(99,102,241,0.1)', label: 'Planned' },
};

// SVG visual for projects without screenshots
function ProjectVisual({ color, title }) {
  return (
    <div
      className="w-full h-28 rounded-t-2xl flex items-center justify-center relative overflow-hidden"
      style={{ background: `linear-gradient(135deg, ${color}14 0%, ${color}06 100%)` }}
    >
      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `linear-gradient(${color}30 1px, transparent 1px), linear-gradient(90deg, ${color}30 1px, transparent 1px)`,
          backgroundSize: '20px 20px',
        }}
      />
      {/* Center icon */}
      <div
        className="relative z-10 w-11 h-11 rounded-xl flex items-center justify-center text-xl font-bold shadow-inner"
        style={{ background: color + '20', color }}
      >
        {title?.charAt(0) || 'P'}
      </div>
      {/* Decorative circles */}
      <div
        className="absolute top-3 right-3 w-12 h-12 rounded-full opacity-10"
        style={{ background: color }}
      />
      <div
        className="absolute bottom-4 left-6 w-6 h-6 rounded-full opacity-10"
        style={{ background: color }}
      />
    </div>
  );
}

export default function ProjectCard({ project, theme, index, onSelectProject }) {
  const isDark = theme === 'dark';
  const status = statusConfig[project.status] || statusConfig.Completed;
  const accentColor = project.color || '#6366f1';
  const tags = project.tags || [];

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.08, 0.3) }}
      className={`group project-card rounded-2xl border overflow-hidden flex flex-col h-full ${
        isDark
          ? 'bg-dark-card border-dark-border hover:border-accent/40'
          : 'bg-light-card border-light-border hover:border-accent/40'
      }`}
      aria-label={`Project: ${project.title}`}
    >
      {/* Project visual / image — clickable to open modal */}
      <div
        className="relative overflow-hidden cursor-pointer flex-shrink-0"
        onClick={() => onSelectProject && onSelectProject(project)}
      >
        {project.image ? (
          <img
            src={project.image}
            alt={`Screenshot of ${project.title}`}
            className="w-full h-28 object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
        ) : (
          <div className="group-hover:scale-105 transition-transform duration-300">
            <ProjectVisual color={accentColor} title={project.title} />
          </div>
        )}

        {/* Status badge */}
        <div
          className="absolute top-2.5 left-2.5 flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold backdrop-blur-md"
          style={{ background: status.bg, color: status.color }}
        >
          {project.status === 'Completed' || !project.status ? (
            <CheckCircle size={10} />
          ) : (
            <Clock size={10} />
          )}
          {status.label}
        </div>

        {/* Category badge */}
        {project.category && (
          <div className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full text-[11px] font-medium bg-black/45 text-white backdrop-blur-sm">
            {project.category}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1 gap-2.5">
        {/* Title & subtitle */}
        <div
          className="cursor-pointer"
          onClick={() => onSelectProject && onSelectProject(project)}
        >
          <h3
            title={project.title}
            className={`font-bold text-base leading-snug line-clamp-1 group-hover:text-accent transition-colors ${
              isDark ? 'text-dark-text' : 'text-light-text'
            }`}
          >
            {project.title}
          </h3>
          {project.subtitle && (
            <p title={project.subtitle} className="text-accent text-xs font-medium line-clamp-1 mt-0.5">
              {project.subtitle}
            </p>
          )}
        </div>

        {/* Concise description */}
        <p className={`text-xs leading-relaxed line-clamp-3 flex-1 ${isDark ? 'text-dark-muted' : 'text-light-muted'}`}>
          {project.description}
        </p>

        {/* Compact tech tags */}
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-1 pt-0.5">
            {tags.slice(0, 3).map((tag) => (
              <span key={tag} className="tag-badge !px-2 !py-0.5 !text-[11px]">
                {tag}
              </span>
            ))}
            {tags.length > 3 && (
              <span
                className={`px-2 py-0.5 rounded-md text-[11px] font-medium ${
                  isDark ? 'bg-dark-surface text-dark-muted' : 'bg-light-surface text-light-muted'
                }`}
              >
                +{tags.length - 3}
              </span>
            )}
          </div>
        )}

        {/* Action links */}
        <div className={`flex items-center gap-2 pt-2.5 border-t mt-auto ${isDark ? 'border-dark-border' : 'border-light-border'}`}>
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg flex-1 justify-center border whitespace-nowrap transition-all duration-200 hover:border-accent/40 hover:text-accent focus-ring ${
                isDark
                  ? 'border-dark-border text-dark-muted bg-dark-surface'
                  : 'border-light-border text-light-muted bg-light-surface'
              }`}
              aria-label={`View ${project.title} source code on GitHub (opens in new tab)`}
            >
              <Github size={13} />
              Code
            </a>
          )}

          {/* Deep-dive Case Study Button */}
          <button
            onClick={() => onSelectProject && onSelectProject(project)}
            className={`flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg flex-1 justify-center border whitespace-nowrap transition-all duration-200 hover:border-accent/60 hover:text-accent focus-ring ${
              isDark
                ? 'border-dark-border bg-accent/10 text-accent hover:bg-accent/20'
                : 'border-light-border bg-accent/10 text-accent hover:bg-accent/20'
            }`}
            aria-label={`View case study and details for ${project.title}`}
          >
            <BookOpen size={13} />
            Case Study
          </button>

          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary !py-1.5 !px-2.5 !rounded-lg text-xs flex items-center justify-center whitespace-nowrap focus-ring"
              aria-label={`View ${project.title} live demo (opens in new tab)`}
            >
              Demo
              <ArrowUpRight size={13} />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
