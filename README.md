# 👨‍💻 Akash Baraskar | Personal Portfolio





A Modern, Responsive \& Production-Ready Developer Portfolio



Showcasing my skills, projects, certifications, and journey as a developer.



Technologies: React 19 | Vite 8 | Tailwind CSS 3 | JavaScript ES6+



Project Status: Active

## 

## 📌 Table of Contents

* [Overview](#-overview)
* [Features](#-features)
* [Tech Stack](#-tech-stack)
* [Project Structure](#-project-structure)
* [Getting Started](#-getting-started)
* [Customization Guide](#-customization-guide)
* [Theme Configuration](#-theme-configuration)
* [Contact Form](#-contact-form)
* [Deployment](#-deployment)
* [Pre-Launch Checklist](#-pre-launch-checklist)
* [Author](#-author)
* [License](#-license)

\---

## 🚀 Overview

This portfolio website is designed to present my technical skills,
development projects, certifications, education, and professional
journey in a clean and interactive way.

Built with React, Vite, and Tailwind CSS, the website focuses on
responsive design, smooth animations, maintainable components, and a
modern user experience.

### What you'll find

* Professional introduction and About section.
* Technical skills organized by category.
* Project showcase with category filters.
* Certifications and achievements.
* Education and learning journey timeline.
* Contact section.
* Dark and Light theme support.



## ✨ Features



Feature                             Description

\---

Responsive Design                   Optimized for desktop, tablet, and
mobile devices.

Dark/Light Mode                     Theme switching with localStorage
persistence.

Typing Animation                    Dynamic developer introduction.

Project Showcase                    Interactive project cards with
category filters.

Skills Section                      Technical skills grouped by
category.

Certifications                      Certification cards with
verification links.

Journey Timeline                    Education and learning milestones.

Contact Form                        Contact functionality with email
fallback.

Scroll Progress                     Visual indicator of page scrolling.





## 🛠️ Tech Stack

### Frontend

* **React 19** --- Component-based user interface.
* **Vite 8** --- Fast development server and build tool.
* **Tailwind CSS 3** --- Utility-first styling.
* **JavaScript (ES6+)** --- Application logic.

### Libraries \& Tools

* **Framer Motion** --- Animations and transitions.
* **Lucide React** --- Modern icon library.
* **React Hooks** --- State and reusable component logic.
* **Git \& GitHub** --- Version control and source-code hosting.

\---

## 📂 Project Structure

``` text
portfolio/
│
├── public/
│   └── resume.pdf
│
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── Certifications.jsx
│   │   ├── Journey.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   ├── ThemeToggle.jsx
│   │   └── ScrollProgress.jsx
│   │
│   ├── data/
│   │   ├── config.js
│   │   ├── projects.js
│   │   ├── skills.js
│   │   └── certifications.js
│   │
│   ├── hooks/
│   │   ├── useTheme.js
│   │   ├── useTypingEffect.js
│   │   ├── useActiveSection.js
│   │   └── useInView.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

\---

## ⚙️ Getting Started

### Prerequisites

Make sure you have the following installed:

* Node.js 18 or later.
* npm (included with Node.js).
* Git.
* Visual Studio Code (recommended).

### 1\. Clone the Repository

``` bash
git clone <YOUR\\\_GITHUB\\\_REPOSITORY\\\_URL>
```

### 2\. Navigate to the Project

``` bash
cd portfolio
```

### 3\. Install Dependencies

``` bash
npm install
```

### 4\. Start the Development Server

``` bash
npm run dev
```

Open the local URL displayed in your terminal. The default Vite URL is:

``` text
http://localhost:5173
```

### 5\. Create a Production Build

``` bash
npm run build
```

### 6\. Preview the Production Build

``` bash
npm run preview
```

\---

## ✏️ Customization Guide

The portfolio uses a data-driven structure, making it easy to update
content without changing the main UI components.

### 1\. Personal Information

Edit `src/data/config.js`.

Update:

* Name and professional introduction.
* GitHub and LinkedIn profile URLs.
* Education details.
* Graduation year.
* Resume availability.
* Journey milestones.

### 2\. Add or Update Projects

Edit `src/data/projects.js`.

Example project object:

``` js
{
  id: 4,
  title: "My New Project",
  subtitle: "Short tagline",
  description: "Brief project description",
  longDescription: "Detailed project explanation",
  category: "Full Stack",
  tags: \\\["React", "Node.js", "MongoDB"],
  features: \\\["Feature 1", "Feature 2"],
  status: "Completed",
  github: "https://github.com/username/project",
  demo: "https://yourapp.com",
  image: null,
  color: "#6366f1",
  featured: true,
}
```

Supported categories:

* Full Stack
* AI/ML
* Frontend
* Backend

Use a unique `id` for every project and update the links and details
with your actual project information.

### 3\. Update Skills

Edit `src/data/skills.js` to add, remove, or update technical skills and
their categories.

### 4\. Update Certifications

Edit `src/data/certifications.js` to manage certification titles,
issuing organizations, dates, and verification URLs.

### 5\. Add Your Resume

1. Place your resume PDF at `public/resume.pdf`.
2. Open `src/data/config.js`.
3. Set `resumeAvailable: true`.

### 6\. Add Project Screenshots

1. Place project screenshots inside `src/assets/`.
2. Import the image in `src/data/projects.js`.

``` js
import krishiSetuImg from '../assets/krishi-setu.png';
```

3. Assign the imported image to the relevant project's `image`
property.

### 7\. Add Certificate Verification Links

Update the `verifyUrl` property in `src/data/certifications.js`.

``` js
verifyUrl: "https://www.credly.com/badges/your-badge-id"
```

### 8\. Update Journey Milestones

Edit the `journey` array inside `src/data/config.js` to update education
and learning milestones.

\---

## 🎨 Theme Configuration

The portfolio supports two visual themes:

* **Dark Mode** --- Default theme.
* **Light Mode** --- Alternative theme.

Theme behavior:

* Theme toggle is available in the navigation bar.
* User preference persists through localStorage.
* System preference is considered on the first visit.

\---

## 📧 Contact Form

The contact form currently uses a `mailto:` fallback to open the
visitor's default email application.

For a production email integration, you can use:

* [EmailJS](https://www.emailjs.com/)
* [Formspree](https://formspree.io/)
* A custom Express.js / Node.js API.

**Security:** Never expose private email service credentials or API
secrets in frontend source code. Use a secure backend or the provider's
recommended public integration.

\---

## 🚢 Deployment

### Vercel (Recommended)

Install the Vercel CLI:

``` bash
npm install -g vercel
```

Deploy:

``` bash
vercel
```

Alternatively, import your GitHub repository directly into Vercel and
configure the project.

### Netlify

Use the following build settings:

Setting             Value

\---

Build command       `npm run build`
Publish directory   `dist`

Connect your GitHub repository to Netlify and deploy.

### GitHub Pages

Configure the repository base path in `vite.config.js`:

``` js
export default defineConfig({
  base: '/your-repo-name/',
});
```

Build the project and deploy the generated `dist` directory using your
preferred GitHub Pages workflow.

\---

## ✅ Pre-Launch Checklist

* \[ ] Update GitHub profile URL.
* \[ ] Update LinkedIn profile URL.
* \[ ] Verify education and graduation details.
* \[ ] Add resume PDF and enable resume availability.
* \[ ] Update project descriptions and technologies.
* \[ ] Verify project GitHub repository links.
* \[ ] Add live demo links where available.
* \[ ] Add certificate verification URLs.
* \[ ] Test all navigation links.
* \[ ] Test contact form behavior.
* \[ ] Test dark and light themes.
* \[ ] Verify mobile responsiveness.
* \[ ] Test on multiple screen sizes.
* \[ ] Run `npm run build` and resolve build errors.
* \[ ] Verify the deployed website.

\---

## 👨‍💻 Author

**Akash Baraskar**

B.Tech --- Computer Science and Information Technology

* **GitHub:** https://github.com/akashbaraskar
* **LinkedIn:** https://www.linkedin.com/in/akash-baraskar-12875323b/
* 

