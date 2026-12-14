import { Sun, Moon } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ThemeToggle({ theme, onToggle }) {
  return (
    <motion.button
      onClick={onToggle}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`
        relative w-10 h-10 rounded-xl flex items-center justify-center border transition-colors duration-200 focus-ring
        ${theme === 'dark'
          ? 'bg-dark-card border-dark-border text-dark-muted hover:text-accent hover:border-accent/40'
          : 'bg-light-card border-light-border text-light-muted hover:text-accent hover:border-accent/40'
        }
      `}
      aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
    >
      <motion.div
        key={theme}
        initial={{ rotate: -90, opacity: 0 }}
        animate={{ rotate: 0, opacity: 1 }}
        transition={{ duration: 0.2 }}
      >
        {theme === 'dark' ? (
          <Sun size={16} />
        ) : (
          <Moon size={16} />
        )}
      </motion.div>
    </motion.button>
  );
}
