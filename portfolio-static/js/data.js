/**
 * PORTFOLIO DATA REPOSITORY - YOGITHA CHALLA
 * 
 * Single source of truth for resume-supported content.
 * Strictly adheres to verified credentials and experience.
 */

const PORTFOLIO_DATA = {
  about: {
    title: "About Me",
    subtitle: "Passionate about engineering intuitive, elegant, and accessible digital products.",
    description: [
      "I am Yogitha Challa, a Computer Science Engineering student passionate about web development, software development, and AI-powered applications. I enjoy building responsive, user-friendly digital solutions and exploring modern technologies. I have hands-on experience in developing web applications, AI-powered platforms, and cross-platform mobile applications through academic and internship projects.",
      "Currently pursuing my Bachelor of Technology in Computer Science Engineering at Annamacharya Institute of Science and Technology, Tirupati (Batch 2024–2028), I have gained practical industry exposure as a Software Development Intern at Cloud Data Networks / Alcheminds Solutions Pvt. Ltd., contributing to real-world mobile applications across Android and iOS.",
      "I take pride in writing structured code, maintaining version control with Git and GitHub, and focusing on clean typography, consistent spacing, and intuitive navigation. Driven by continuous learning, I am eager to contribute to forward-thinking teams as a software or web developer."
    ],
    highlights: [
      {
        icon: "graduation-cap",
        label: "CSE Student",
        value: "2024–2028",
        detail: "Annamacharya Institute of Science & Technology"
      },
      {
        icon: "award",
        label: "Academic Record",
        value: "8.0 / 10 CGPA",
        detail: "CGPA up to 2-2 semester"
      },
      {
        icon: "briefcase",
        label: "Software Development Intern",
        value: "Cloud Data Networks",
        detail: "Alcheminds Solutions Pvt. Ltd."
      },
      {
        icon: "layout",
        label: "Core Focus",
        value: "Web Dev & UI/UX",
        detail: "Responsive, clean & accessible interfaces"
      }
    ]
  },

  skills: {
    title: "Technical & Professional Skills",
    subtitle: "A focused skillset developed through academic coursework, internship experience, and hands-on projects.",
    categories: [
      {
        name: "Programming",
        description: "Algorithmic thinking, problem-solving, and core programming fundamentals.",
        skills: [
          { name: "Python", level: "Algorithms, scripting & backend logic", icon: "python" },
          { name: "C Programming", level: "Procedural structures & network protocols", icon: "c" },
          { name: "JavaScript", level: "DOM manipulation, async logic & interactivity", icon: "javascript" }
        ]
      },
      {
        name: "Frontend Development",
        description: "Crafting responsive, semantic markup, modern React apps, and interactive UIs.",
        skills: [
          { name: "HTML", level: "Semantic structure, forms & accessibility", icon: "html5" },
          { name: "CSS", level: "Flexbox, Grid, custom properties & animations", icon: "css3" },
          { name: "React.js", level: "Component-driven UIs, hooks & routing", icon: "react" },
          { name: "TypeScript", level: "Type-safe web & cross-platform mobile code", icon: "typescript" },
          { name: "Responsive Web Design", level: "Fluid layouts across desktop, tablet & mobile", icon: "smartphone" }
        ]
      },
      {
        name: "Backend & APIs",
        description: "Building API-driven services and integrating generative AI capabilities.",
        skills: [
          { name: "Python", level: "Server-side logic & data processing", icon: "python" },
          { name: "FastAPI", level: "High-performance RESTful APIs & endpoints", icon: "zap" },
          { name: "REST API Integration", level: "Client-server requests & JSON handling", icon: "link" },
          { name: "Gemini API Integration", level: "AI chatbot & report analysis workflows", icon: "sparkles" }
        ]
      },
      {
        name: "Database",
        description: "Relational schema design and Structured Query Language (SQL).",
        skills: [
          { name: "MySQL", level: "Relational tables, schema creation & queries", icon: "database" }
        ]
      },
      {
        name: "Tools",
        description: "Version control, team repositories, build tooling, and code editing environments.",
        skills: [
          { name: "Git", level: "Branch management, staging & commit workflows", icon: "git" },
          { name: "GitHub", level: "Pull requests, code reviews & collaboration", icon: "github" },
          { name: "Visual Studio Code", level: "Primary code editor, extensions & terminal", icon: "vscode" },
          { name: "Vite", level: "Fast frontend build tooling & bundling", icon: "box" }
        ]
      },
      {
        name: "Additional Skills",
        description: "Engineering craftsmanship, AI adoption, and collaborative practices.",
        skills: [
          { name: "UI Development", level: "Clean interfaces, theming & component systems", icon: "layout" },
          { name: "AI Integration", level: "Intelligent chatbots & automated analysis", icon: "sparkles" },
          { name: "Debugging", level: "Issue diagnosis, testing & bug fixing", icon: "bug" },
          { name: "Problem Solving", level: "Analytical thinking & structured solutions", icon: "cpu" },
          { name: "Team Collaboration", level: "Active code reviews & team syncs", icon: "users" }
        ]
      }
    ]
  },

  experience: [
    {
      role: "Software Development Intern",
      company: "Cloud Data Networks / Alcheminds Solutions Pvt. Ltd.",
      period: "23 July 2026 – 23 January 2027",
      type: "Internship",
      location: "Hybrid / On-site",
      summary: "Contributed to the development and maintenance of cross-platform mobile applications for Android and iOS using NativeScript, TypeScript, XML, CSS, and JavaScript.",
      achievements: [
        "Developed and maintained Android and iOS mobile application modules.",
        "Worked on the RMA Mobile Application, actively participating in the development and enhancement of its Android and iOS releases.",
        "Implemented UI enhancements and theme customization, ensuring consistent UI/UX styling across Android and iOS platforms.",
        "Contributed to authentication workflows and notification features.",
        "Assisted with debugging, testing, and resolving application defects to ensure smooth functionality.",
        "Used Git and GitHub for version control, feature branching, pull requests, and team collaboration."
      ],
      technologies: ["NativeScript", "TypeScript", "XML", "CSS", "JavaScript", "Git", "GitHub"]
    }
  ],

  projects: [
    {
      id: "mediguide-ai",
      title: "MediGuide AI – AI-Powered Healthcare Assistant",
      category: "AI & Healthcare Web Platform",
      badge: "AI & Full-Stack Web App",
      description: "An AI-powered healthcare platform designed to provide intelligent health assistance and guidance.",
      technologies: ["React.js", "TypeScript", "Python", "FastAPI", "Gemini API", "HTML", "CSS"],
      features: [
        "AI-powered healthcare chatbot",
        "Medical Report Analyzer",
        "Responsive healthcare dashboard",
        "REST API integration",
        "User-friendly healthcare assistance interface"
      ],
      hasLiveDemo: true,
      demoType: null,
      githubUrl: null,
      liveUrl: "https://mediguide-ai-brown.vercel.app/"
    },
    {
      id: "career-nest",
      title: "Career Nest – Job & Internship Opportunity Platform",
      category: "Career Discovery Web Platform",
      badge: "React & TypeScript App",
      description: "A career discovery platform that helps students explore professional opportunities and develop their careers.",
      technologies: ["React.js", "TypeScript", "Vite", "React Router", "CSS", "Framer Motion", "Git & GitHub"],
      features: [
        "Jobs and Internships",
        "Competitions and Hackathons",
        "Courses and Mentorship",
        "Opportunity Search and Filtering",
        "Save and Apply functionality",
        "Personalized Dashboard",
        "Light and Dark Mode"
      ],
      hasLiveDemo: true,
      demoType: null,
      githubUrl: null,
      liveUrl: "https://challayogitha8-debug.github.io/Career-Nest-Web/"
    },
    {
      id: "rma-mobile-app",
      title: "RMA Mobile Application",
      category: "Mobile Application Development",
      badge: "Internship Work",
      internshipNote: "Work contributed to during Software Development Internship at Cloud Data Networks / Alcheminds Solutions Pvt. Ltd.",
      description: "Worked on the development and enhancement of Android and iOS mobile application modules during my Software Development Internship.",
      technologies: ["NativeScript", "TypeScript", "XML", "CSS", "JavaScript", "Git & GitHub"],
      features: [
        "UI Development",
        "Light and Dark Theme Customization",
        "Authentication Features",
        "Notification Features",
        "Responsive UI/UX",
        "Debugging and Bug Fixing"
      ],
      hasLiveDemo: false,
      demoType: null,
      githubUrl: null,
      liveUrl: null
    },
    {
      id: "login-page-ui",
      title: "Login Page UI Design",
      category: "Web Development / UI Design",
      badge: "Web Development / UI Design",
      description: "Responsive login interface with Google, Apple, and Phone authentication options, focusing on clean layout, visual hierarchy, and modern UI design.",
      technologies: ["HTML", "CSS", "Flexbox", "UI/UX"],
      features: [
        "Multiple auth: Google, Apple & Phone options with aligned icons",
        "CSS Flexbox for structured responsive alignment",
        "Box-shadow depth, border-radius, and hover micro-interactions"
      ],
      hasLiveDemo: true,
      demoType: "login",
      githubUrl: null,
      liveUrl: null
    },
    {
      id: "modern-landing-page-ui",
      title: "Modern Landing Page UI Design",
      category: "Web Development / UI Design",
      badge: "Web Development / UI Design",
      description: "Modern responsive dark-themed landing page with navigation, hero section, feature highlights, and call-to-action sections.",
      technologies: ["HTML", "CSS", "Dark Theme", "Responsive"],
      features: [
        "Navigation bar, hero section, feature sections & CTAs",
        "Responsive Flexbox layouts across diverse viewport sizes",
        "Typography customization, cards, buttons & hover interactions"
      ],
      hasLiveDemo: true,
      demoType: "landing",
      githubUrl: null,
      liveUrl: null
    }
  ],

  uiuxShowcase: {
    title: "UI/UX Design & Interface Development",
    subtitle: "Crafting interfaces that bridge clean visual aesthetics with intuitive, frictionless usability.",
    principles: [
      {
        icon: "smartphone",
        title: "Responsive UI",
        description: "Fluid fluid-width layouts that naturally scale from 360px mobile viewports to 1440px desktop displays."
      },
      {
        icon: "layout",
        title: "Clean Layouts",
        description: "Intentional negative space and structured containers that reduce cognitive load for users."
      },
      {
        icon: "tablet",
        title: "Mobile Interfaces",
        description: "Touch-friendly tap targets, thumb-accessible zones, and smooth mobile gestures."
      },
      {
        icon: "shield-check",
        title: "Authentication UI",
        description: "Clear input feedback, social login integration (Google/Apple), and intuitive multi-step forms."
      },
      {
        icon: "moon",
        title: "Dark / Light Themes",
        description: "Balanced contrast ratios that reduce eye strain while preserving brand expression in any lighting."
      },
      {
        icon: "grid",
        title: "Cards & Components",
        description: "Modular, reusable component systems with predictable states: default, hover, active, and focus."
      },
      {
        icon: "type",
        title: "Typography",
        description: "Structured typographic hierarchy with readable line heights, letter spacing, and scalable rem units."
      },
      {
        icon: "maximize-2",
        title: "Spacing & Rhythm",
        description: "Consistent 4px/8px spatial rhythm creating clear visual relationships between elements."
      },
      {
        icon: "compass",
        title: "User-Friendly Navigation",
        description: "Predictable menu patterns, breadcrumb cues, and prominent calls to action."
      }
    ]
  },

  certifications: [
    {
      name: "NxtWave Intensive AI Bootcamp",
      organization: "NxtWave",
      year: "2026",
      tag: "AI & Modern Development",
      credentialType: "Bootcamp Intensive",
      url: PORTFOLIO_CONFIG.certificateUrls.CERTIFICATE_URL_1 || "CERTIFICATE_URL_1"
    },
    {
      name: "SkillQuest – Generative AI Literacy",
      organization: "Simplilearn SkillUp",
      year: "2026",
      tag: "Generative AI",
      credentialType: "Professional Literacy",
      url: PORTFOLIO_CONFIG.certificateUrls.CERTIFICATE_URL_2 || "CERTIFICATE_URL_2"
    },
    {
      name: "Data Analytics Job Simulation",
      organization: "Deloitte – Forage",
      year: "2026",
      tag: "Data Analytics",
      credentialType: "Industry Simulation",
      url: PORTFOLIO_CONFIG.certificateUrls.CERTIFICATE_URL_3 || "CERTIFICATE_URL_3"
    }
  ],

  education: [
    {
      degree: "Bachelor of Technology (B.Tech)",
      major: "Computer Science Engineering",
      institution: "Annamacharya Institute of Science and Technology, Tirupati",
      duration: "2024–2028",
      cgpa: "8.0/10 (up to 2-2 semester)",
      highlights: [
        "Core coursework: Data Structures, Computer Networks, Database Management Systems, Object Oriented Thinking.",
        "Practical laboratory problem-solving in Python (AI algorithms) and C programming (Network Protocols).",
        "Consistent academic excellence with an 8.0 CGPA."
      ]
    }
  ],

  github: {
    heading: "Code, Projects & Continuous Learning",
    description: "I enjoy learning through hands-on development, building projects, and continuously improving my technical skills.",
    profileUrl: PORTFOLIO_CONFIG.personal.github,
    username: "challayogitha8-debug"
  }
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = PORTFOLIO_DATA;
}
