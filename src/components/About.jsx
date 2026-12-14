import { motion } from 'framer-motion';
import { GraduationCap, MapPin, BookOpen, Target, Lightbulb, Code } from 'lucide-react';
import { personalInfo, education } from '../data/config';
import { useInView } from '../hooks/useInView';

const interests = [
  { icon: Code, label: 'Full Stack Development', color: '#6366f1' },
  { icon: Lightbulb, label: 'Problem Solving', color: '#f59e0b' },
  { icon: BookOpen, label: 'Continuous Learning', color: '#22c55e' },
  { icon: Target, label: 'Clean Code Practices', color: '#06b6d4' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function About({ theme }) {
  const [ref, inView] = useInView({ threshold: 0.1 });
  const isDark = theme === 'dark';

  return (
    <section
      id="about"
      className={`py-14 lg:py-20 ${isDark ? 'bg-dark-surface' : 'bg-light-surface'}`}
      aria-labelledby="about-heading"
    >
      <div className="section-container">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {/* Section header */}
          <motion.div variants={itemVariants} className="mb-10 text-center">
            <p className="section-label justify-center">
              <span className="w-8 h-px bg-accent inline-block" />
              About Me
              <span className="w-8 h-px bg-accent inline-block" />
            </p>
            <h2 id="about-heading" className="section-title">
              A Little About Me
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-start">
            {/* Text column */}
            <motion.div variants={itemVariants} className="lg:col-span-3 space-y-4">
              {personalInfo.about.map((para, i) => (
                <p
                  key={i}
                  className={`text-sm sm:text-base leading-relaxed ${isDark ? 'text-dark-muted' : 'text-light-muted'}`}
                >
                  {para}
                </p>
              ))}

              {/* Interests grid */}
              <div className="mt-8">
                <h3 className={`text-sm font-semibold font-mono uppercase tracking-wider mb-4 ${isDark ? 'text-dark-muted' : 'text-light-muted'}`}>
                  Areas of Interest
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {interests.map(({ icon: Icon, label, color }) => (
                    <div
                      key={label}
                      className={`flex items-center gap-3 p-3 rounded-xl border transition-colors duration-200 ${
                        isDark
                          ? 'bg-dark-card border-dark-border hover:border-accent/30'
                          : 'bg-light-card border-light-border hover:border-accent/30'
                      }`}
                    >
                      <div
                        className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ background: color + '18', color }}
                      >
                        <Icon size={18} />
                      </div>
                      <span className={`text-sm font-medium ${isDark ? 'text-dark-text' : 'text-light-text'}`}>
                        {label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Current focus */}
              <div
                className={`mt-4 p-4 rounded-xl border-l-2 border-accent ${
                  isDark ? 'bg-accent/5 text-dark-muted' : 'bg-accent/5 text-light-muted'
                }`}
              >
                <p className="text-sm font-mono text-accent mb-1">// Currently working on</p>
                <p className={`text-sm ${isDark ? 'text-dark-text' : 'text-light-text'}`}>
                  Strengthening my DSA foundations, deepening React and Node.js expertise,
                  and building projects that solve real-world problems.
                </p>
              </div>
            </motion.div>

            {/* Info card column */}
            <motion.div variants={itemVariants} className="lg:col-span-2 space-y-4">
              {/* Education card */}
              <div
                className={`p-6 rounded-2xl border ${
                  isDark ? 'bg-dark-card border-dark-border' : 'bg-light-card border-light-border'
                }`}
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <GraduationCap size={20} className="text-accent" />
                  </div>
                  <div>
                    <h3 className={`font-semibold ${isDark ? 'text-dark-text' : 'text-light-text'}`}>
                      Education
                    </h3>
                    <p className={`text-xs ${isDark ? 'text-dark-muted' : 'text-light-muted'}`}>
                      Academic Background
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <p className={`font-semibold text-sm ${isDark ? 'text-dark-text' : 'text-light-text'}`}>
                      {education.degree}
                    </p>
                    <p className="text-accent text-sm font-medium">{education.field}</p>
                  </div>

                  <div className={`text-sm ${isDark ? 'text-dark-muted' : 'text-light-muted'}`}>
                    <div className="flex items-start gap-2 mb-1">
                      <MapPin size={13} className="mt-0.5 flex-shrink-0 text-accent" />
                      <div>
                        <p className="font-medium">{education.institution}</p>
                        <p>{education.location}</p>
                      </div>
                    </div>
                    <p className="ml-5 text-xs">{education.university}</p>
                  </div>

                  <div className={`pt-2 border-t ${isDark ? 'border-dark-border' : 'border-light-border'}`}>
                    <div className="flex justify-between text-xs">
                      <span className={isDark ? 'text-dark-muted' : 'text-light-muted'}>Graduation</span>
                      <span className={`font-semibold ${isDark ? 'text-dark-text' : 'text-light-text'}`}>
                        {education.graduationYear}
                      </span>
                    </div>
                    {education.cgpa && (
                      <div className="flex justify-between text-xs mt-1">
                        <span className={isDark ? 'text-dark-muted' : 'text-light-muted'}>CGPA</span>
                        <span className={`font-semibold ${isDark ? 'text-dark-text' : 'text-light-text'}`}>
                          {education.cgpa}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Quick stats */}
              <div
                className={`p-6 rounded-2xl border ${
                  isDark ? 'bg-dark-card border-dark-border' : 'bg-light-card border-light-border'
                }`}
              >
                <h3 className={`font-semibold text-sm mb-4 ${isDark ? 'text-dark-text' : 'text-light-text'}`}>
                  Development Philosophy
                </h3>
                <ul className={`space-y-3 text-sm ${isDark ? 'text-dark-muted' : 'text-light-muted'}`}>
                  {[
                    'Write readable, maintainable code',
                    'Test before shipping',
                    'Learn from every project',
                    'Prioritize user experience',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-accent mt-0.5">→</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
