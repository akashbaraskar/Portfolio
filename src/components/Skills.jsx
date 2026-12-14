import { motion } from 'framer-motion';
import {
  Monitor, Server, Database, Wrench,
  Code, Globe, Layers, Terminal,
  Shield, Cpu, Zap, Hash,
} from 'lucide-react';
import { skillCategories } from '../data/skills';
import { useInView } from '../hooks/useInView';

// Skill icon SVGs (inline for license-safe usage)
function SkillIcon({ icon, color }) {
  const icons = {
    html5: () => (
      <svg viewBox="0 0 24 24" width="18" height="18" fill={color || '#e44d26'}>
        <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z"/>
      </svg>
    ),
    css3: () => (
      <svg viewBox="0 0 24 24" width="18" height="18" fill={color || '#264de4'}>
        <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0zm17.09 4.413L5.41 4.41l.213 2.622 10.125.002-.255 2.716h-6.64l.24 2.573h6.182l-.366 3.523-2.91.804-2.956-.81-.188-2.11h-2.61l.29 3.855L12 19.288l5.373-1.53L18.59 4.414z"/>
      </svg>
    ),
    javascript: () => (
      <svg viewBox="0 0 24 24" width="18" height="18" fill={color || '#f7df1e'}>
        <path d="M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z"/>
      </svg>
    ),
    react: () => (
      <svg viewBox="0 0 24 24" width="18" height="18" fill={color || '#61dafb'}>
        <path d="M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09c.133 0 .26.028.37.09 1.515.875 2.06 3.77 1.154 7.23l-.242.306a8.34 8.34 0 0 0-.67-.137c-.364-1.6-.928-3.1-1.666-4.474-.54-1.06-1.154-2.054-1.83-2.967.458-.098.933-.148 1.884-.048zm-9.63.04c.924-.1 1.412-.033 1.9.078-.674.9-1.29 1.887-1.832 2.944-.74 1.377-1.306 2.88-1.67 4.485-.23.044-.462.097-.67.144l-.218-.277c-.892-3.45-.35-6.33 1.15-7.22.11-.063.236-.097.34-.154zm4.56.89c.456.52.908 1.12 1.35 1.792.432.658.82 1.35 1.16 2.06a18.74 18.74 0 0 0-2.514 0c.344-.718.73-1.41 1.168-2.068.438-.67.887-1.27 1.343-1.79l-.507.006zm0 3.88c.63.034 1.244.096 1.83.19.19.64.34 1.303.44 1.99.1.69.15 1.36.15 2.01 0 .63-.05 1.28-.15 1.94-.103.7-.264 1.38-.456 2.04-.585.1-1.2.16-1.83.196-.63.034-1.244.05-1.86.05s-1.23-.016-1.86-.05a17.3 17.3 0 0 1-1.83-.196 15.6 15.6 0 0 1-.46-2.04c-.1-.66-.15-1.3-.15-1.94 0-.65.05-1.32.15-2.01.1-.687.255-1.35.44-1.99.59-.095 1.2-.156 1.83-.19.625-.035 1.24-.05 1.856-.05s1.23.015 1.856.05zm-6.78 1.266c-.19.71-.3 1.43-.35 2.146-.37.023-.73.055-1.077.098l-.16-.32c-.49-.94-.82-1.99-.83-2.854l.062-.066.025-.027c.228.155.48.304.742.44.48.254.98.48 1.59.583zm13.56 0c.608-.102 1.11-.33 1.59-.583.26-.135.515-.285.742-.44l.025.027.063.066c-.012.864-.342 1.914-.83 2.854l-.16.32a16.41 16.41 0 0 0-1.078-.098 17.4 17.4 0 0 0-.35-2.146zm-13.56 5.3c-.19-.71-.3-1.43-.35-2.147-.37-.022-.73-.054-1.077-.097l-.16.32c-.49.94-.82 1.99-.83 2.853l.062.066.025.027c.228-.154.48-.303.742-.44.48-.253.98-.48 1.59-.582zm13.56 0c.608.103 1.11.33 1.59.582.26.137.515.286.742.44l.025-.027.063-.066c-.012-.864-.342-1.914-.83-2.854l-.16-.32a16.41 16.41 0 0 0-1.078.097 17.4 17.4 0 0 0-.35 2.147zm-7.44 2.75c-.632-.035-1.24-.097-1.83-.19a15.6 15.6 0 0 1-.46 2.04c-.1.7-.26 1.375-.456 2.04.59.098 1.2.158 1.83.192.63.035 1.24.05 1.856.05s1.23-.015 1.856-.05c.63-.034 1.244-.094 1.83-.192a17.4 17.4 0 0 1-.456-2.04 15.4 15.4 0 0 1-.44-2.04c-.59.093-1.2.155-1.83.19-.625.034-1.24.05-1.856.05s-1.23-.016-1.856-.05z"/>
      </svg>
    ),
    tailwind: () => <Zap size={18} color={color || '#06b6d4'} />,
    bootstrap: () => <Layers size={18} color={color || '#7952b3'} />,
    nodejs: () => (
      <svg viewBox="0 0 24 24" width="18" height="18" fill={color || '#339933'}>
        <path d="M11.998 24c-.321 0-.641-.084-.922-.247l-2.936-1.737c-.438-.245-.224-.332-.08-.383.585-.203.703-.25 1.328-.604.065-.037.151-.023.218.017l2.256 1.339c.082.045.198.045.275 0l8.795-5.076c.082-.047.134-.141.134-.238V6.921c0-.099-.052-.19-.137-.24l-8.791-5.073c-.081-.047-.189-.047-.271 0L3.075 6.68c-.087.05-.141.144-.141.242v10.15c0 .097.054.189.139.235l2.409 1.392c1.307.654 2.108-.116 2.108-.891V7.787c0-.142.114-.253.256-.253h1.115c.139 0 .255.111.255.253v10.021c0 1.745-.95 2.745-2.604 2.745-.508 0-.909 0-2.026-.551L2.28 18.675c-.57-.329-.922-.943-.922-1.598V6.921c0-.658.352-1.27.922-1.6l8.795-5.082c.557-.315 1.296-.315 1.848 0l8.794 5.082c.57.33.924.942.924 1.6v10.156c0 .657-.354 1.267-.924 1.598l-8.795 5.082c-.28.161-.6.243-.924.243zm2.718-6.998c-3.848 0-4.652-1.768-4.652-3.252 0-.141.114-.253.256-.253h1.137c.127 0 .233.092.253.217.172 1.161.685 1.748 3.006 1.748 1.85 0 2.635-.418 2.635-1.399 0-.566-.224-.986-3.097-1.268-2.403-.238-3.888-.768-3.888-2.693 0-1.774 1.494-2.831 4.001-2.831 2.815 0 4.208 .978 4.384 3.073.008.07-.018.138-.065.189a.265.265 0 0 1-.187.079h-1.142c-.12 0-.225-.084-.249-.2-.27-1.15-.923-1.521-2.741-1.521-2.019 0-2.254.703-2.254 1.228 0 .638.278.824 3.001 1.183 2.698.356 3.984.859 3.984 2.762-.005 1.916-1.597 3.018-4.381 3.018z"/>
      </svg>
    ),
    express: () => <Server size={18} color={color || '#888'} />,
    api: () => <Globe size={18} color={color || '#6366f1'} />,
    mongodb: () => (
      <svg viewBox="0 0 24 24" width="18" height="18" fill={color || '#47a248'}>
        <path d="M17.193 9.555c-1.264-5.58-4.252-7.414-4.573-8.115-.28-.394-.53-.954-.735-1.44-.036.495-.055.685-.523 1.184-.723.566-4.438 3.682-4.74 10.02-.282 5.912 4.27 9.435 4.888 9.884l.07.05A73.49 73.49 0 0 1 11.91 24h.481c.114-1.032.284-2.056.51-3.07.417-.296.604-.463.85-.693a11.342 11.342 0 0 0 3.639-8.464c.01-.814-.103-1.662-.197-2.218zm-5.336 8.195s0-8.291.275-8.29c.213 0 .49 10.695.49 10.695-.381-.045-.765-1.76-.765-2.405z"/>
      </svg>
    ),
    sql: () => <Database size={18} color={color || '#f59e0b'} />,
    git: () => (
      <svg viewBox="0 0 24 24" width="18" height="18" fill={color || '#f05032'}>
        <path d="M23.546 10.93L13.067.452c-.604-.603-1.582-.603-2.188 0L8.708 2.627l2.76 2.76c.645-.215 1.379-.07 1.889.441.516.515.658 1.258.438 1.9l2.658 2.66c.645-.223 1.387-.078 1.9.435.721.72.721 1.884 0 2.604-.719.719-1.881.719-2.6 0-.539-.541-.674-1.337-.404-1.996L12.86 8.955v6.525c.176.086.342.203.488.348.713.721.713 1.883 0 2.6-.719.721-1.889.721-2.609 0-.719-.719-.719-1.879 0-2.598.182-.18.387-.316.605-.406V8.835c-.217-.091-.424-.222-.6-.401-.545-.545-.676-1.342-.396-2.009L7.636 3.734 3.455 7.789l.01-.013c.603.612.603 1.592 0 2.199L.092 17.463c-.61.6-.61 1.586 0 2.196l2.882 2.88c.604.6 1.586.6 2.19 0L13.076 14.53c.603-.603.603-1.585 0-2.19-.608-.608-1.59-.608-2.195 0"/>
      </svg>
    ),
    github: () => (
      <svg viewBox="0 0 24 24" width="18" height="18" fill={color || '#888'}>
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
      </svg>
    ),
    postman: () => <Terminal size={18} color={color || '#ef5b25'} />,
    responsive: () => <Monitor size={18} color={color || '#6366f1'} />,
    auth: () => <Shield size={18} color={color || '#22c55e'} />,
    integration: () => <Zap size={18} color={color || '#f59e0b'} />,
    problem: () => <Cpu size={18} color={color || '#06b6d4'} />,
    dsa: () => <Hash size={18} color={color || '#a78bfa'} />,
  };

  const IconComponent = icons[icon];
  return IconComponent ? <IconComponent /> : <Code size={18} color={color} />;
}

const levelColors = {
  Proficient: { bg: 'rgba(34,197,94,0.1)', text: '#22c55e' },
  Familiar: { bg: 'rgba(251,191,36,0.1)', text: '#fbbf24' },
  Learning: { bg: 'rgba(99,102,241,0.1)', text: '#818cf8' },
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function Skills({ theme }) {
  const [ref, inView] = useInView({ threshold: 0.05 });
  const isDark = theme === 'dark';

  const CategoryIcon = ({ name }) => {
    const icons = { Monitor, Server, Database, Wrench };
    const Icon = icons[name] || Code;
    return <Icon size={18} />;
  };

  return (
    <section
      id="skills"
      className={`py-14 lg:py-16 ${isDark ? 'bg-dark-bg' : 'bg-light-bg'}`}
      aria-labelledby="skills-heading"
    >
      <div className="section-container">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {/* Header */}
          <motion.div variants={itemVariants} className="mb-8 text-center">
            <p className="section-label justify-center">
              <span className="w-8 h-px bg-accent inline-block" />
              Technical Skills
              <span className="w-8 h-px bg-accent inline-block" />
            </p>
            <h2 id="skills-heading" className="section-title mb-2">
              Technologies I Work With
            </h2>
            <p className={`max-w-xl mx-auto text-sm sm:text-base ${isDark ? 'text-dark-muted' : 'text-light-muted'}`}>
              A focused set of technologies I&apos;ve used in projects and can discuss and demonstrate during an interview.
            </p>
          </motion.div>

          {/* Skill categories */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-6xl mx-auto">
            {skillCategories.map((category) => (
              <motion.div
                key={category.id}
                variants={itemVariants}
                className={`p-4 sm:p-5 rounded-2xl border transition-colors duration-200 ${
                  isDark
                    ? 'bg-dark-card border-dark-border hover:border-accent/30'
                    : 'bg-light-card border-light-border hover:border-accent/30'
                }`}
              >
                {/* Category header */}
                <div className="flex items-center gap-2.5 mb-3">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{ background: category.color + '18', color: category.color }}
                  >
                    <CategoryIcon name={category.icon} />
                  </div>
                  <div className="flex items-baseline gap-2">
                    <h3 className={`font-semibold text-sm sm:text-base ${isDark ? 'text-dark-text' : 'text-light-text'}`}>
                      {category.label}
                    </h3>
                    <span className={`text-xs ${isDark ? 'text-dark-muted' : 'text-light-muted'}`}>
                      ({category.skills.length})
                    </span>
                  </div>
                </div>

                {/* Skills grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {category.skills.map((skill) => {
                    const level = levelColors[skill.level] || levelColors.Familiar;
                    return (
                      <div
                        key={skill.name}
                        className={`flex items-center gap-2 px-2.5 py-2 rounded-xl border transition-all duration-200 group cursor-default ${
                          isDark
                            ? 'bg-dark-surface border-dark-border hover:border-accent/30'
                            : 'bg-light-surface border-light-border hover:border-accent/30'
                        }`}
                        title={`${skill.name} — ${skill.level}`}
                      >
                        <SkillIcon icon={skill.icon} color={category.color} />
                        <div className="flex-1 min-w-0">
                          <p className={`text-xs font-medium truncate ${isDark ? 'text-dark-text' : 'text-light-text'}`}>
                            {skill.name}
                          </p>
                          <span
                            className="text-[10px] leading-none font-medium"
                            style={{ color: level.text }}
                          >
                            {skill.level}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Level legend */}
          <motion.div
            variants={itemVariants}
            className={`mt-5 flex flex-wrap items-center justify-center gap-5 text-xs ${isDark ? 'text-dark-muted' : 'text-light-muted'}`}
          >
            <span className="font-mono uppercase tracking-wider">Proficiency Legend:</span>
            {Object.entries(levelColors).map(([level, { text }]) => (
              <div key={level} className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full" style={{ background: text }} />
                <span>{level}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
