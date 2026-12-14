import { useState } from 'react';
import { motion } from 'framer-motion';
import { Github } from 'lucide-react';
import { projects } from '../data/projects';
import { personalInfo } from '../data/config';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';
import { useInView } from '../hooks/useInView';

export default function Projects({ theme }) {
  const [ref, inView] = useInView({ threshold: 0.05 });
  const [selectedProject, setSelectedProject] = useState(null);
  const isDark = theme === 'dark';

  const gridColsClass =
    projects.length === 1
      ? 'grid-cols-1 max-w-md mx-auto'
      : projects.length === 2
        ? 'grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto'
        : projects.length === 3
          ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4';

  return (
    <section
      id="projects"
      className={`py-14 lg:py-20 ${isDark ? 'bg-dark-surface' : 'bg-light-surface'}`}
      aria-labelledby="projects-heading"
    >
      <div className="section-container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Header */}
          <div className="mb-8 text-center">
            <p className="section-label justify-center">
              <span className="w-8 h-px bg-accent inline-block" />
              Featured Work
              <span className="w-8 h-px bg-accent inline-block" />
            </p>
            <h2 id="projects-heading" className="section-title mb-3">
              Projects That Turn Ideas Into Reality
            </h2>
            <p className={`max-w-2xl mx-auto text-sm sm:text-base ${isDark ? 'text-dark-muted' : 'text-light-muted'}`}>
              A selection of projects I&apos;ve built, exploring full-stack development, AI, and computer vision.
              Click any project or case study button to dive into problem statements, architectures, and roadmaps.
            </p>
          </div>

          {/* Category filters */}
          {/* <div className="flex flex-wrap justify-center gap-2 mb-10" role="group" aria-label="Filter projects by category">
            {projectCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-medium border transition-all duration-200 focus-ring ${
                  activeFilter === cat
                    ? 'bg-accent text-white border-accent shadow-glow'
                    : isDark
                      ? 'border-dark-border text-dark-muted hover:border-accent/40 hover:text-accent bg-dark-card'
                      : 'border-light-border text-light-muted hover:border-accent/40 hover:text-accent bg-light-card'
                }`}
                aria-pressed={activeFilter === cat}
              >
                {cat}
              </button>
            ))}
          </div> */}

          {/* Projects grid */}
          {projects.length > 0 ? (
            <div className={`grid ${gridColsClass} gap-5`}>
              {projects.map((project, i) => (
                <ProjectCard
                  key={project.id ?? `${project.title}-${i}`}
                  project={project}
                  theme={theme}
                  index={i}
                  onSelectProject={setSelectedProject}
                />
              ))}
            </div>
          ) : (
            <div className={`text-center py-20 ${isDark ? 'text-dark-muted' : 'text-light-muted'}`}>
              <p className="text-lg">No projects added yet.</p>
              <p className="text-sm mt-1">More coming soon!</p>
            </div>
          )}

          {/* GitHub CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="mt-8 text-center"
          >
            <p className={`text-sm mb-4 ${isDark ? 'text-dark-muted' : 'text-light-muted'}`}>
              Want to see more? Check out my GitHub profile for all repositories.
            </p>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary inline-flex items-center gap-2 focus-ring"
              aria-label="View all projects on GitHub (opens in new tab)"
            >
              <Github size={18} />
              View GitHub Profile
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Deep-dive Project Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
        theme={theme}
      />
    </section>
  );
}
