// Central skills data file — update to add, remove, or reorder skills

export const skillCategories = [
  {
    id: "frontend",
    label: "Frontend",
    icon: "Monitor",
    color: "#6366f1",
    skills: [
      { name: "HTML5", icon: "html5", level: "Proficient" },
      { name: "CSS3", icon: "css3", level: "Proficient" },
      { name: "JavaScript", icon: "javascript", level: "Proficient" },
      { name: "React.js", icon: "react", level: "Proficient" },
      { name: "Tailwind CSS", icon: "tailwind", level: "Proficient" },
      { name: "Bootstrap", icon: "bootstrap", level: "Familiar" },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    icon: "Server",
    color: "#22c55e",
    skills: [
      { name: "Node.js", icon: "nodejs", level: "Proficient" },
      { name: "Express.js", icon: "express", level: "Proficient" },
      { name: "REST APIs", icon: "api", level: "Proficient" },
    ],
  },
  {
    id: "database",
    label: "Database",
    icon: "Database",
    color: "#f59e0b",
    skills: [
      { name: "MongoDB", icon: "mongodb", level: "Proficient" },
      { name: "SQL", icon: "sql", level: "Familiar" },
    ],
  },
  {
    id: "tools",
    label: "Tools & Concepts",
    icon: "Wrench",
    color: "#06b6d4",
    skills: [
      { name: "Git", icon: "git", level: "Proficient" },
      { name: "GitHub", icon: "github", level: "Proficient" },
      { name: "Postman", icon: "postman", level: "Familiar" },
      { name: "Responsive Design", icon: "responsive", level: "Proficient" },
      { name: "Authentication", icon: "auth", level: "Familiar" },
      { name: "API Integration", icon: "integration", level: "Proficient" },
      { name: "Problem Solving", icon: "problem", level: "Proficient" },
      { name: "DSA", icon: "dsa", level: "Learning" },
    ],
  },
];
