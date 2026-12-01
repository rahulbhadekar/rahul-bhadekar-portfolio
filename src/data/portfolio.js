
// ---------------------------------------------------------------------------
// Rahul Bhadekar - Software Developer Portfolio
// All portfolio content is managed from this file.
// ---------------------------------------------------------------------------

export const profile = {
  name: "Rahul Bhadekar",
  initials: "RB",
  role: "AI Engineer",
  roleAccent: "Python | Generative AI | LLMs",
  location: "Pune, Maharashtra, India",
  yearsExperience: "Project & Internship Experience",
  devopsYears: null,
  intro:
    "Building intelligent applications by combining artificial intelligence, Python, backend engineering, and modern software development. Passionate about Generative AI, LLM-powered applications, and solving real-world problems through intelligent systems.",
  resumeFile: "/Rahul_Bhadekar_Resume.pdf",
};


export const contact = {
  email: "rahulbhadekar2@gmail.com",
  phone: "+91-9691439806",
  whatsapp: "+91-9691439806",

  linkedin: "https://www.linkedin.com/in/rahul-bhadekar",
  github: "https://github.com/rahulbhadekar",
};


// Technologies displayed in the scrolling strip under the hero.
export const coreStack = [
  "Java",
  "Spring Boot",
  "Spring Data JPA",
  "Hibernate",
  "Spring Security",
  "REST APIs",
  "MySQL",
  "PostgreSQL",
  "React.js",
  "JavaScript",
  "Git & GitHub",
  "Maven",
  "Postman",
];

export const navLinks = [
  {
    "id": "about",
    "label": "About"
  },
  {
    "id": "experience",
    "label": "Experience"
  },
  {
    "id": "projects",
    "label": "Projects"
  },
  {
    "id": "skills",
    "label": "Skills"
  },
  {
    "id": "activity",
    "label": "Activity"
  },
  {
    "id": "education",
    "label": "Education"
  },
  {
    "id": "contact",
    "label": "Contact"
  }
];

// ---------------------------------------------------------------------------
// ABOUT SECTION
// ---------------------------------------------------------------------------

export const about = {
  paragraphs: [
    "I build software with intelligence at its core. My interests lie at the intersection of Artificial Intelligence, Python, and modern software engineering, with a focus on creating intelligent and practical applications.",
    "I enjoy working with Generative AI, large language models, prompt engineering, and AI-powered application development. My projects combine AI integration with backend systems and responsive web interfaces to address real-world challenges.",
    "Alongside my AI-focused journey, I bring experience in full stack development using Python, Django, React, Java, Spring Boot, and relational databases. I believe in continuous learning, clean architecture, and building technology that creates meaningful value.",
  ],
  motto: "Think. Engineer. Innovate. Repeat.",
  glance: [
    {
      label: "Professional Focus",
      value: "AI Engineering",
      highlight: true,
    },
    {
      label: "Primary Language",
      value: "Python",
      highlight: true,
    },
    {
      label: "AI Focus",
      value: "Generative AI & LLMs",
    },
    {
      label: "Backend",
      value: "Django & REST APIs",
    },
    {
      label: "Full Stack",
      value: "React, Java & Spring Boot",
    },
    {
      label: "Databases",
      value: "PostgreSQL & MySQL",
    },
    {
      label: "Location",
      value: "Pune, Maharashtra, India",
    },
    {
      label: "Mindset",
      value: "Continuous Learning",
    },
  ],
  stats: [],
  focusAreas: [
    {
      title: "Artificial Intelligence",
      color: "accent",
      icon: "pipeline",
      text: "Exploring Generative AI, large language models, prompt engineering, and intelligent software solutions.",
    },
    {
      title: "Python Engineering",
      color: "blue",
      icon: "container",
      text: "Building Python applications, backend services, APIs, and practical software solutions.",
    },
    {
      title: "Intelligent Applications",
      color: "amber",
      icon: "monitor",
      text: "Integrating AI capabilities with modern applications to solve real-world problems.",
    },
    {
      title: "Full Stack Development",
      color: "coral",
      icon: "cloud",
      text: "Developing web applications using Django, React, Java, Spring Boot, and relational databases.",
    },
  ],
};

// ---------------------------------------------------------------------------
// EXPERIENCE SECTION
// Only the two selected internships are included.
// ---------------------------------------------------------------------------

export const experience = [
  {
    company: "OctaNet Services Pvt. Ltd.",
    role: "Frontend Development Intern",
    location: null,
    period: "August 2024 - September 2024",
    color: "amber",

    points: [
      "Completed a frontend development internship focused on website development and user interface implementation.",
      "Worked with HTML, CSS, and JavaScript to develop responsive web interfaces.",
    ],

    tech: [
      "HTML",
      "CSS",
      "JavaScript",
      "Frontend Development",
    ],
  },

  {
    company: "IBM SkillsBuild (CSRBOX)",
    role: "Front-End Web Development Intern",
    location: null,
    period: "June 2024 - August 2024",
    color: "coral",

    points: [
      "Completed the IBM SkillsBuild Summer Internship in Front-End Web Development through CSRBOX.",
      "Learned and applied HTML, CSS, and JavaScript.",
      "Worked on the Revitalize Waste Management website with Firebase integration.",
    ],

    tech: [
      "HTML",
      "CSS",
      "JavaScript",
      "Firebase",
    ],
  },
];

// ---------------------------------------------------------------------------
// TECHNICAL SKILLS
// ---------------------------------------------------------------------------

export const skills = [
  {
    category: "Programming Languages",
    icon: "git",
    items: [
      "Java",
      "JavaScript",
      "SQL",
    ],
  },

  {
    category: "Backend Development",
    icon: "pipeline",
    items: [
      "Spring Boot",
      "Spring Data JPA",
      "Hibernate",
      "Spring Security",
      "REST API Development",
      "JWT Authentication",
    ],
  },

  {
    category: "Frontend Development",
    icon: "container",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React.js",
      "Bootstrap",
    ],
  },

  {
    category: "Databases",
    icon: "monitor",
    items: [
      "MySQL",
      "PostgreSQL",
      "Database Design",
      "SQL Joins",
    ],
  },

  {
    category: "Tools & Computer Science",
    icon: "cloud",
    items: [
      "Git",
      "GitHub",
      "Maven",
      "Postman",
      "IntelliJ IDEA",
      "VS Code",
      "OOP",
      "DSA",
      "DBMS",
      "Computer Networks",
    ],
  },
];

// ---------------------------------------------------------------------------
// PROJECTS
// ---------------------------------------------------------------------------

export const projects = [
  {
    id: "rahultechnotes",
    title: "RahulTechNotes",
    subtitle: "AI-Powered Learning Platform",
    category: "Artificial Intelligence",
    art: "ai-learning",
    featured: true,
    color: "#22d3ee",
    description:
      "An AI-powered learning platform designed to transform traditional studying into an intelligent and interactive experience. It combines digital learning resources, document intelligence, and AI assistance within a modern full stack application.",
    features: [
      "AI-powered PDF study assistant",
      "Intelligent document summarization",
      "Interactive AI question answering",
      "User authentication and learning workspace",
      "Responsive learning experience",
    ],
    tech: [
      "Python",
      "Django",
      "Django REST Framework",
      "React.js",
      "Generative AI",
      "REST APIs",
    ],
    github: "https://github.com/rahulbhadekar/RahulTechNotes",
    live: "https://rahultechnotes.pages.dev",
    repositories: [],
  },
  {
    id: "hiresmart",
    title: "HireSmart",
    subtitle: "AI-Powered Recruitment Platform",
    category: "Artificial Intelligence",
    art: "ai-recruitment",
    featured: true,
    color: "#a78bfa",
    description:
      "An intelligent recruitment platform that connects candidates and recruiters through AI-assisted resume analysis, personalized job recommendations, skill-gap identification, and candidate matching. Built to simplify the recruitment experience.",
    features: [
      "AI resume analysis",
      "Intelligent candidate matching",
      "Skill gap identification",
      "Personalized job recommendations",
      "Candidate and recruiter dashboards",
      "Job search and application management",
    ],
    tech: [
      "Python",
      "Django",
      "Django REST Framework",
      "React.js",
      "AI APIs",
      "REST APIs",
    ],
    github: "https://github.com/rahulbhadekar/HireSmart",
    live: "https://hiresmart-careers.netlify.app/",
    repositories: [],
  },
  {
    id: "clickstore",
    title: "ClickStore",
    subtitle: "Full Stack E-commerce Platform",
    category: "Full Stack",
    art: "ecommerce",
    featured: false,
    color: "#34d399",
    description:
      "A modern full stack e-commerce application combining a responsive shopping interface with Spring Boot backend services, secure authentication, product management, and relational database integration.",
    features: [
      "Product catalog and management",
      "Secure authentication",
      "REST API architecture",
      "Bulk product import",
      "Automated product image uploads",
    ],
    tech: [
      "Java",
      "Spring Boot",
      "React.js",
      "PostgreSQL",
      "Spring Security",
      "REST APIs",
    ],
    github: null,
    live: null,
    repositories: [{"label":"Frontend","url":"https://github.com/rahulbhadekar/ClickStore-Frontend"},{"label":"Backend","url":"https://github.com/rahulbhadekar/ClickStore-Backend"}],
  },
  {
    id: "gotrip",
    title: "GoTrip",
    subtitle: "Full Stack Travel Platform",
    category: "Full Stack",
    art: "travel",
    featured: false,
    color: "#60a5fa",
    description:
      "A full stack travel management application designed to provide an organized digital travel experience through responsive web interfaces, backend services, secure authentication, and structured data management.",
    features: [
      "Travel management interface",
      "JWT-based authentication",
      "Backend service integration",
      "Relational database management",
    ],
    tech: [
      "Java",
      "Spring Boot",
      "MySQL",
      "JWT",
      "HTML5",
      "CSS3",
      "JavaScript",
    ],
    github: "https://github.com/rahulbhadekar/Go-Trip-Full-Stack",
    live: null,
    repositories: [],
  },
  {
    id: "jervis-ai",
    title: "Jarvis AI",
    subtitle: "Generative AI Chat Assistant",
    category: "Artificial Intelligence",
    art: "ai-assistant",
    featured: false,
    color: "#818cf8",
    description:
      "An interactive conversational AI assistant that integrates Gemini AI to generate intelligent responses to user queries. It combines a responsive chat interface with generative AI capabilities to provide a natural conversational experience.",
    features: [
      "Gemini AI API integration",
      "Conversational AI interface",
      "AI-generated responses",
      "Interactive chat experience",
    ],
    tech: [
      "Gemini API",
      "Generative AI",
      "JavaScript",
      "HTML5",
      "CSS3",
    ],
    github: "https://github.com/rahulbhadekar/jarvis-Ai",
    live: null,
    repositories: [],
  },
  {
    id: "revitalize",
    title: "Revitalize",
    subtitle: "Full Stack Waste Management System",
    category: "Full Stack",
    art: "environment",
    featured: false,
    color: "#4ade80",
    description:
      "A full stack MERN waste management platform focused on environmental sustainability. It helps users categorize waste and discover nearby recycling centers through a responsive interface, REST APIs, and database integration.",
    features: [
      "Waste categorization",
      "Recycling center discovery",
      "Full stack MERN architecture",
      "REST API integration",
      "Responsive user interface",
    ],
    tech: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "Tailwind CSS",
      "REST APIs",
    ],
    github: "https://github.com/rahulbhadekar/revitalize---waste-management-system",
    live: null,
    repositories: [],
  },
];

// ---------------------------------------------------------------------------
// EDUCATION
// ---------------------------------------------------------------------------

export const education = [
  {
    degree: "B.Tech in Computer Science & Engineering - 7.5 CGPA",
    institution: "Lakshmi Narain College of Technology & Science (LNCT&S), Bhopal - RGPV",
    year: "2026",
  },
  {
    degree: "Diploma in Computer Science & Engineering - 7.5 CGPA",
    institution: "SV Polytechnic College, Bhopal",
    year: "2023",
  },
];

// ---------------------------------------------------------------------------
// CERTIFICATIONS & COMPLETED LEARNING
// Four selected entries.
// ---------------------------------------------------------------------------

export const certifications = [
  {
    "name": "Python Essentials 1",
    "short": "Python Essentials",
    "issuer": "Cisco Networking Academy - Certificate & Digital Badge",
    "url": null
  },
  {
    "name": "Artificial Intelligence Fundamentals",
    "short": "AI Fundamentals",
    "issuer": "IBM SkillsBuild - Digital Badge",
    "url": null
  },
  {
    "name": "Java Programming",
    "short": "Java",
    "issuer": "Infosys Springboard - Course Completed",
    "url": null
  },
  {
    "name": "AWS Cloud & AI Learning",
    "short": "AWS Cloud & AI",
    "issuer": "AWS Skill Builder - Learning Completed",
    "url": null
  }
];
