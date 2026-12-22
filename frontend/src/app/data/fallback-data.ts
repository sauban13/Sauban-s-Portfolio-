import { HobbyStop, Profile, Project, SkillsPayload, TechSpec } from '../models/portfolio.models';

export const FALLBACK_PROFILE: Profile = {
  name: 'Sauban Adil Khan',
  shortName: 'SAK',
  headline: 'Sauban Adil Khan, full-stack engineer',
  subtitle: 'Building scalable Java Spring Boot backends & Angular experiences!',
  bio: 'Java Full Stack Developer based in Bengaluru, India with a B.Tech in Computer Science from RVSCET Jamshedpur (2022–2026) and Full Stack internship experience at KodNest Technologies. I craft reliable Spring Boot APIs, Angular & TypeScript interfaces, and AI-powered web applications.',
  location: 'Bengaluru, India',
  statusEmoji: '🎯',
  avatarUrl: '/assets/sauban-avatar.svg',
  githubUrl: 'https://github.com/sauban13',
  linkedinUrl: 'https://www.linkedin.com/in/sauban-adil-khan-433114256',
  socials: [
    { label: 'GitHub', url: 'https://github.com/sauban13', icon: 'github' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/sauban-adil-khan-433114256', icon: 'linkedin' }
  ],
  highlights: [
    {
      title: 'Full Stack Developer Intern',
      organization: 'KodNest Technologies',
      location: 'Bengaluru, India',
      period: '2025 – 2026',
      type: 'Internship',
      summary: 'Intensive Java & Python full-stack engineering training covering Spring Boot REST APIs, Angular/TypeScript frontends, SQL, DSA, and manual testing.',
      accentColor: '#1e5ba8'
    },
    {
      title: 'B.Tech in Computer Science & Engineering',
      organization: 'RVS College of Engineering & Technology (RVSCET)',
      location: 'Jamshedpur, India',
      period: '2022 – 2026',
      type: 'Education',
      summary: 'Built full-stack web apps, a college Certificate Verification System, and foundational software in Java, C, and JavaScript.',
      accentColor: '#22744a'
    },
    {
      title: 'Java + Spring Boot Backend Architecture',
      organization: 'Core Specialty',
      location: 'REST APIs · Security · AI',
      period: 'Spring Boot 3',
      type: 'Focus',
      summary: 'Designing scalable Spring Boot microservices with Spring Security (JWT/OAuth2), Spring Data JPA, MySQL, Docker, and Spring AI (Gemini).',
      accentColor: '#e2661b'
    },
    {
      title: 'Angular + TypeScript Frontends',
      organization: 'Core Specialty',
      location: 'SPA · RxJS · Three.js',
      period: 'Modern Web',
      type: 'Focus',
      summary: 'Building responsive, strongly typed Angular & TypeScript web applications with reactive state management, clean architecture, and interactive 3D UIs.',
      accentColor: '#edb32a'
    }
  ]
};

export const FALLBACK_PROJECTS: Project[] = [
  {
    slug: 'resume-analyser-ai',
    islandNumber: 1,
    name: 'AI Resume Analyser',
    shortName: 'Resume Analyser',
    summary: 'AI-powered full-stack resume analysis platform built with Spring Boot 3.5, Spring AI (Google Gemini), JWT/OAuth2, MySQL, and Docker.',
    description: 'An intelligent full-stack career tool that parses resumes, extracts technical skills, scores ATS compatibility, recommends tailored improvements using Google Gemini via Spring AI, and fetches matching jobs through the Adzuna API. Features Google Sign-In OAuth2, JWT authentication, Brevo email verification, password reset flows, and containerized deployment.',
    location: 'Bengaluru, India',
    year: 2026,
    role: 'Full Stack Development',
    category: 'Full Stack',
    primaryLanguage: 'Java',
    technologies: ['Java', 'Spring Boot', 'Spring AI', 'MySQL', 'Spring Security', 'Docker', 'JavaScript', 'Maven'],
    githubUrl: 'https://github.com/sauban13/Resume-Analyser-',
    liveUrl: null,
    coverImage: '/assets/project-resume-analyser.svg',
    badgeColor: '#1e5ba8',
    monogram: 'RA',
    highlights: [
      'Integrated Google Gemini via Spring AI 1.0.1 for structured resume critiques and skill gap analysis',
      'Implemented dual authentication with Google OAuth2 Sign-In, JWT tokens, and email verification via Brevo API',
      'Connected Adzuna Jobs API for live role recommendations based on extracted resume skills',
      'Containerized with Dockerfile and Maven for repeatable cloud deployment on Render'
    ],
    island: { x: 0, z: -18, color: '#4f9a5b', roofColor: '#1e5ba8', style: 'tower' }
  },
  {
    slug: 'sauban-3d-portfolio',
    islandNumber: 2,
    name: 'Interactive 3D Portfolio',
    shortName: '3D Portfolio',
    summary: 'This exact neobrutalist sticker-book portfolio engineered with Angular, TypeScript, Three.js, and a Java Spring Boot REST API.',
    description: 'A playful multi-world 3D portfolio featuring an archipelago of project islands, an underwater skills reef with glowing jellyfish, and a waterfront hobbies promenade—complete with a custom procedural 3D avatar modeled after my real photo, radar navigation with autopilot, Web Audio sound effects, and a clean accessible list view backed by Spring Boot.',
    location: 'Bengaluru, India',
    year: 2026,
    role: 'Design + Full Stack',
    category: 'Full Stack',
    primaryLanguage: 'TypeScript',
    technologies: ['Angular', 'TypeScript', 'Three.js', 'Java', 'Spring Boot', 'REST API', 'HTML', 'CSS'],
    githubUrl: 'https://github.com/sauban13',
    liveUrl: null,
    coverImage: '/assets/project-portfolio-3d.svg',
    badgeColor: '#edb32a',
    monogram: 'SP',
    highlights: [
      'Built three interactive Three.js 3D worlds with adaptive quality tiers and keyboard/touch controls',
      'Designed a procedural low-poly 3D avatar matching my glasses, wavy side-parted hair, beard, and navy check shirt',
      'Powered project, skill, and contact workflows with a validated Java 17 + Spring Boot 3.4 REST API'
    ],
    island: { x: 18, z: -10, color: '#5fa65a', roofColor: '#edb32a', style: 'lighthouse' }
  },
  {
    slug: 'desi-etsy',
    islandNumber: 3,
    name: 'Desi-Etsy Marketplace',
    shortName: 'Desi-Etsy',
    summary: 'Full-stack artisan e-commerce marketplace inspired by Etsy for South Asian handcrafted goods with Stripe checkout and admin dashboard.',
    description: 'A complete multi-role marketplace built for discovering and selling South Asian artisan products. Includes user auth, product catalog search & filtering, shopping cart, Stripe payment checkout, order tracking, profile management, Multer image uploads, Nodemailer email alerts, and a full seller/admin management panel.',
    location: 'India',
    year: 2026,
    role: 'Full Stack Development',
    category: 'Full Stack',
    primaryLanguage: 'JavaScript',
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Stripe', 'TailwindCSS', 'JWT'],
    githubUrl: 'https://github.com/sauban13/Desi-Etsy-',
    liveUrl: null,
    coverImage: '/assets/project-desi-etsy.svg',
    badgeColor: '#e2661b',
    monogram: 'DE',
    highlights: [
      'Built complete storefront, cart, Stripe checkout flow, and order confirmation emails with Nodemailer',
      'Implemented JWT & Bcrypt authentication with role-based admin inventory management',
      'Styled responsive artisan cards and animations using TailwindCSS, Framer Motion, and React Slick'
    ],
    island: { x: -19, z: -9, color: '#6aa84f', roofColor: '#e2661b', style: 'market' }
  },
  {
    slug: 'certificate-verification-system',
    islandNumber: 4,
    name: 'Certificate Verification System',
    shortName: 'Cert Verify',
    summary: 'Tamper-evident digital certificate generation, storage, and instant verification portal built for RVSCET Jamshedpur.',
    description: 'Designed to replace manual paper-based academic verification at RVS College of Engineering & Technology. Authorized admins generate and store digital certificates in Firebase while students and employers can instantly download and verify authenticity online.',
    location: 'Jamshedpur, India',
    year: 2026,
    role: 'Design + Development',
    category: 'Web Apps',
    primaryLanguage: 'React',
    technologies: ['React', 'TypeScript', 'Firebase', 'TailwindCSS', 'Vite', 'Vercel'],
    githubUrl: 'https://github.com/sauban13/Certificate-Verification-System-',
    liveUrl: 'https://certificate-verification-system-eight.vercel.app/',
    coverImage: '/assets/project-certificate-verifier.svg',
    badgeColor: '#22744a',
    monogram: 'CV',
    highlights: [
      'Live production deployment hosted on Vercel for RVSCET certificate verification',
      'Cloud Firestore, Storage, and Authentication back instant tamper-evident lookups',
      'Clean responsive verification UI with zero-friction lookup workflow'
    ],
    island: { x: 22, z: 12, color: '#4a9160', roofColor: '#22744a', style: 'hall' }
  },
  {
    slug: 'connect-4dot-game',
    islandNumber: 5,
    name: 'Connect 4-Dot AI Game',
    shortName: 'Connect 4',
    summary: 'Interactive browser Connect Four game featuring both local two-player mode and an intelligent AI opponent.',
    description: 'A crisp, responsive web implementation of the classic Connect Four strategy game with win-direction detection across rows, columns, and diagonals, animated piece drops, turn tracking, and a solo play-vs-AI mode.',
    location: 'Jamshedpur, India',
    year: 2024,
    role: 'Frontend Development',
    category: 'Frontend',
    primaryLanguage: 'JavaScript',
    technologies: ['JavaScript', 'HTML', 'CSS'],
    githubUrl: 'https://github.com/sauban13/connect-4Dot-game',
    liveUrl: null,
    coverImage: '/assets/project-connect4.svg',
    badgeColor: '#1e5ba8',
    monogram: 'C4',
    highlights: [
      'Supports both head-to-head local multiplayer and computer AI opponent modes',
      'Accurate 4-in-a-row win detection for horizontal, vertical, and diagonal combinations'
    ],
    island: { x: -23, z: 14, color: '#579e5e', roofColor: '#1e5ba8', style: 'arcade' }
  },
  {
    slug: 'blog-website',
    islandNumber: 6,
    name: 'Interactive Blog Platform',
    shortName: 'Blog Web',
    summary: 'Clean multi-page blogging site supporting article reading views and dynamic new-post publishing.',
    description: 'A multi-page web publishing platform featuring a homepage feed, individual article reader views, and a dedicated post composer interface with responsive CSS layout and modular JavaScript.',
    location: 'Jamshedpur, India',
    year: 2024,
    role: 'Frontend Development',
    category: 'Web Apps',
    primaryLanguage: 'CSS',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    githubUrl: 'https://github.com/sauban13/Blog-website',
    liveUrl: null,
    coverImage: '/assets/project-blog.svg',
    badgeColor: '#e2661b',
    monogram: 'BW',
    highlights: [
      'Dedicated reader and post-creation views with consistent editorial styling',
      'Modular JavaScript handlers powering post rendering and navigation'
    ],
    island: { x: 10, z: 27, color: '#63a358', roofColor: '#d97736', style: 'cottage' }
  },
  {
    slug: 'registration-form',
    islandNumber: 7,
    name: 'Registration & Auth Form',
    shortName: 'Auth Form',
    summary: 'Full-stack user login and registration flow connecting frontend validation to MongoDB storage.',
    description: 'A practical authentication module demonstrating form validation, password handling, and MongoDB database persistence with clean responsive HTML, CSS, and JavaScript.',
    location: 'Jamshedpur, India',
    year: 2024,
    role: 'Full Stack Development',
    category: 'Web Apps',
    primaryLanguage: 'JavaScript',
    technologies: ['JavaScript', 'MongoDB', 'HTML', 'CSS'],
    githubUrl: 'https://github.com/sauban13/Registration-form',
    liveUrl: null,
    coverImage: '/assets/project-auth.svg',
    badgeColor: '#22744a',
    monogram: 'RF',
    highlights: [
      'Client-side validation paired with MongoDB document persistence',
      'Smooth toggle between Sign Up and Sign In user flows'
    ],
    island: { x: -12, z: 29, color: '#529b5b', roofColor: '#22744a', style: 'kiosk' }
  },
  {
    slug: 'atm-interface',
    islandNumber: 8,
    name: 'Java ATM Interface',
    shortName: 'ATM Java',
    summary: 'Core Java banking simulator implementing PIN verification, deposits, withdrawals, transfers, and transaction history.',
    description: 'An object-oriented Java application modeling real-world ATM banking operations including account balance tracking, safe input validation, transaction ledger history, and modular service logic.',
    location: 'Jamshedpur, India',
    year: 2024,
    role: 'Software Development',
    category: 'Java & C',
    primaryLanguage: 'Java',
    technologies: ['Java'],
    githubUrl: 'https://github.com/sauban13/ATM-Interface',
    liveUrl: null,
    coverImage: '/assets/project-java-atm.svg',
    badgeColor: '#1e5ba8',
    monogram: 'AT',
    highlights: [
      'Clean OOP design modeling banking workflows in Core Java',
      'Handles balance checks, deposits, withdrawals, and invalid-input guards'
    ],
    island: { x: 33, z: -3, color: '#4d9857', roofColor: '#1e5ba8', style: 'bank' }
  },
  {
    slug: 'contact-management',
    islandNumber: 9,
    name: 'Contact Management System',
    shortName: 'Contacts C',
    summary: 'Fast procedural C program for adding, searching, editing, and deleting structured contact records.',
    description: 'A systems-programming exercise in C demonstrating structured record management with full CRUD operations (create, list, search, update, delete) and clean CLI menus.',
    location: 'Jamshedpur, India',
    year: 2024,
    role: 'Software Development',
    category: 'Java & C',
    primaryLanguage: 'C',
    technologies: ['C'],
    githubUrl: 'https://github.com/sauban13/Contact-management',
    liveUrl: null,
    coverImage: '/assets/project-c-contacts.svg',
    badgeColor: '#23252a',
    monogram: 'CM',
    highlights: [
      'Implements full CRUD operations over structured contact records in C',
      'Fast terminal menu interface with clean search and update flows'
    ],
    island: { x: -34, z: -2, color: '#5b9e59', roofColor: '#3a4556', style: 'kiosk' }
  },
  {
    slug: 'temperature-converter',
    islandNumber: 10,
    name: 'Java Temperature Converter',
    shortName: 'Temp Conv',
    summary: 'Precision Java utility converting cleanly across Celsius, Fahrenheit, and Kelvin scales.',
    description: 'A foundational Java utility reinforcing clean control flow, numeric precision, formula encapsulation, and user-friendly input prompts across all three major temperature scales.',
    location: 'Jamshedpur, India',
    year: 2024,
    role: 'Software Development',
    category: 'Java & C',
    primaryLanguage: 'Java',
    technologies: ['Java'],
    githubUrl: 'https://github.com/sauban13/Temperature-converter',
    liveUrl: null,
    coverImage: '/assets/project-temp.svg',
    badgeColor: '#e2661b',
    monogram: 'TC',
    highlights: [
      'Accurate bidirectional conversions across Celsius, Fahrenheit, and Kelvin',
      'Simple, readable Java architecture built for maintainability'
    ],
    island: { x: 2, z: -37, color: '#64a75c', roofColor: '#e2661b', style: 'tower' }
  },
  {
    slug: 'to-do-list-and-calc',
    islandNumber: 11,
    name: 'To-Do List & Calculator Suite',
    shortName: 'Task & Calc',
    summary: 'Everyday productivity web mini-apps featuring persistent task tracking and an expression calculator.',
    description: 'Combines two crisp vanilla web utilities from my GitHub profile: To-Do-List for organizing daily tasks cleanly, and calci-project for fast arithmetic evaluation with graceful error handling.',
    location: 'Jamshedpur, India',
    year: 2024,
    role: 'Frontend Development',
    category: 'Frontend',
    primaryLanguage: 'HTML',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    githubUrl: 'https://github.com/sauban13/To-Do-List',
    liveUrl: null,
    coverImage: '/assets/project-todo.svg',
    badgeColor: '#edb32a',
    monogram: 'TD',
    highlights: [
      'Task creation, completion toggles, and deletion with crisp CSS feedback',
      'Includes calci-project arithmetic calculator with error handling'
    ],
    island: { x: -29, z: 27, color: '#56a05e', roofColor: '#edb32a', style: 'cottage' }
  }
];

export const FALLBACK_SKILLS: SkillsPayload = {
  plaques: [
    { title: 'KodNest Technologies', organization: 'Full Stack Developer Intern', location: 'Bengaluru', period: '2025–2026', type: 'Experience', summary: 'Java & Spring Boot, Angular, TypeScript, SQL, DSA & Testing', accentColor: '#1e5ba8' },
    { title: 'RVSCET Jamshedpur', organization: 'B.Tech Computer Science', location: 'Jamshedpur', period: '2022–2026', type: 'Education', summary: 'Core CS, OOP, DBMS, Web Development & Software Engineering', accentColor: '#22744a' },
    { title: 'AI Resume Analyser', organization: 'Flagship Spring Boot Project', location: 'Java 21 + Gemini', period: '2026', type: 'Project', summary: 'Spring AI, OAuth2 Google Sign-In, JWT, MySQL & Docker', accentColor: '#e2661b' },
    { title: 'Desi-Etsy Marketplace', organization: 'Full-Stack E-Commerce', location: 'MERN + Stripe', period: '2026', type: 'Project', summary: 'Artisan marketplace with Stripe checkout & admin dashboard', accentColor: '#edb32a' },
    { title: 'Certificate Verification', organization: 'RVSCET Digital Portal', location: 'React + Firebase', period: '2026', type: 'Project', summary: 'Live Vercel app replacing manual paper verification', accentColor: '#22744a' },
    { title: 'Java + Angular Stack', organization: 'Primary Engineering Focus', location: 'Full Stack', period: '2026', type: 'Stack', summary: 'Clean REST APIs, typed SPAs, and interactive web apps', accentColor: '#1e5ba8' }
  ],
  categories: [
    {
      id: 'frontend',
      label: 'Frontend (Angular & TypeScript)',
      color: '#edb32a',
      skills: [
        { name: 'Angular', category: 'frontend', level: 'Core', color: '#dd0031', icon: 'angular' },
        { name: 'TypeScript', category: 'frontend', level: 'Core', color: '#3178c6', icon: 'typescript' },
        { name: 'RxJS', category: 'frontend', level: 'Proficient', color: '#b7178c', icon: 'rxjs' },
        { name: 'Three.js', category: 'frontend', level: 'Creative', color: '#23252a', icon: 'threejs' },
        { name: 'HTML5', category: 'frontend', level: 'Core', color: '#e34f26', icon: 'html' },
        { name: 'CSS3 / SCSS', category: 'frontend', level: 'Core', color: '#1572b6', icon: 'css' },
        { name: 'JavaScript (ES6+)', category: 'frontend', level: 'Core', color: '#d4a600', icon: 'javascript' },
        { name: 'React', category: 'frontend', level: 'Proficient', color: '#087ea4', icon: 'react' },
        { name: 'TailwindCSS', category: 'frontend', level: 'Proficient', color: '#06b6d4', icon: 'tailwind' }
      ]
    },
    {
      id: 'backend',
      label: 'Backend (Java & Spring Boot)',
      color: '#1e5ba8',
      skills: [
        { name: 'Java (17/21)', category: 'backend', level: 'Core', color: '#e76f00', icon: 'java' },
        { name: 'Spring Boot', category: 'backend', level: 'Core', color: '#6db33f', icon: 'springboot' },
        { name: 'Spring Security', category: 'backend', level: 'Proficient', color: '#4d8c2a', icon: 'security' },
        { name: 'Spring Data JPA', category: 'backend', level: 'Core', color: '#599e2d', icon: 'jpa' },
        { name: 'REST APIs', category: 'backend', level: 'Core', color: '#1e5ba8', icon: 'api' },
        { name: 'Hibernate', category: 'backend', level: 'Proficient', color: '#59666c', icon: 'hibernate' },
        { name: 'Python & Django', category: 'backend', level: 'Proficient', color: '#3776ab', icon: 'python' },
        { name: 'Node.js & Express', category: 'backend', level: 'Proficient', color: '#339933', icon: 'node' }
      ]
    },
    {
      id: 'data',
      label: 'Data & Persistence',
      color: '#22744a',
      skills: [
        { name: 'MySQL', category: 'data', level: 'Core', color: '#4479a1', icon: 'mysql' },
        { name: 'SQL', category: 'data', level: 'Core', color: '#00618a', icon: 'sql' },
        { name: 'MongoDB', category: 'data', level: 'Proficient', color: '#47a248', icon: 'mongodb' },
        { name: 'Firebase Firestore', category: 'data', level: 'Proficient', color: '#f5820d', icon: 'firebase' }
      ]
    },
    {
      id: 'ai',
      label: 'AI & Cloud Integrations',
      color: '#e2661b',
      skills: [
        { name: 'Spring AI', category: 'ai', level: 'Proficient', color: '#6db33f', icon: 'ai' },
        { name: 'Google Gemini API', category: 'ai', level: 'Proficient', color: '#1e5ba8', icon: 'gemini' },
        { name: 'OAuth2 & JWT', category: 'ai', level: 'Core', color: '#23252a', icon: 'lock' },
        { name: 'Stripe Checkout', category: 'ai', level: 'Proficient', color: '#635bff', icon: 'stripe' }
      ]
    },
    {
      id: 'devops',
      label: 'Build, DevOps & Tools',
      color: '#3b6e8c',
      skills: [
        { name: 'Maven', category: 'devops', level: 'Core', color: '#c71a36', icon: 'maven' },
        { name: 'Docker', category: 'devops', level: 'Proficient', color: '#2496ed', icon: 'docker' },
        { name: 'Git & GitHub', category: 'devops', level: 'Core', color: '#23252a', icon: 'git' },
        { name: 'Vercel & Render', category: 'devops', level: 'Proficient', color: '#23252a', icon: 'cloud' },
        { name: 'Postman', category: 'devops', level: 'Core', color: '#ff6c37', icon: 'postman' }
      ]
    },
    {
      id: 'mobile',
      label: 'Mobile & Foundations',
      color: '#7d4f9c',
      skills: [
        { name: 'Flutter / Dart', category: 'mobile', level: 'Learning', color: '#02569b', icon: 'flutter' },
        { name: 'C Programming', category: 'mobile', level: 'Proficient', color: '#5c6bc0', icon: 'c' },
        { name: 'Manual Testing', category: 'mobile', level: 'Proficient', color: '#22744a', icon: 'check' },
        { name: 'OOP & DSA', category: 'mobile', level: 'Core', color: '#edb32a', icon: 'dsa' }
      ]
    }
  ]
};

export const FALLBACK_HOBBIES: HobbyStop[] = [
  { id: 'java-craft', title: 'Backend Craft', badge: 'Spring Boot', description: 'Deep-diving into Spring Boot 3 internals, security filters, clean layered architecture, and high-throughput REST APIs.', color: '#1e5ba8', x: -10, z: -8 },
  { id: 'angular-ui', title: 'UI & Motion', badge: 'Angular + TS', description: 'Exploring Angular signals, reactive forms, neobrutalist design systems, and real-time Three.js 3D experiences on the web.', color: '#dd0031', x: 10, z: -8 },
  { id: 'ai-builds', title: 'AI Experiments', badge: 'Spring AI', description: 'Pairing Java services with Google Gemini and modern LLMs to automate tedious workflows like resume scoring and job matching.', color: '#e2661b', x: -12, z: 8 },
  { id: 'open-source', title: 'Shipping Code', badge: 'GitHub sauban13', description: 'Learning in public by shipping real projects—from C contact managers and Java ATMs to deployed React & Spring Boot platforms.', color: '#23252a', x: 12, z: 8 },
  { id: 'coffee-bengaluru', title: 'Bengaluru Café Life', badge: 'Filter Coffee', description: 'Late-evening coding sessions powered by strong filter coffee, discovering tech meetups, and sketching new product ideas.', color: '#edb32a', x: 0, z: -16 },
  { id: 'rvscet-roots', title: 'Jamshedpur Roots', badge: "RVSCET '26", description: 'Grateful for the engineering foundation, campus collaborations, and problem-solving habits built during my B.Tech years.', color: '#22744a', x: 0, z: 15 }
];

export const FALLBACK_SPECS: TechSpec[] = [
  { name: 'Angular 22', role: 'Frontend SPA Framework', category: 'Frontend', detail: 'Standalone components, signals, lazy routing, and strict TypeScript architecture.' },
  { name: 'TypeScript', role: 'Static Typing & Safety', category: 'Frontend', detail: 'Strongly typed models shared across the 3D engine, API service, and UI components.' },
  { name: 'Three.js', role: 'Interactive 3D Engine', category: 'Graphics', detail: 'Three WebGL worlds, custom ocean water shader, procedural Sauban avatar, radar map, and adaptive quality tiers.' },
  { name: 'Java 17', role: 'Backend Runtime', category: 'Backend', detail: 'LTS runtime powering clean immutable records, validation, and RESTful portfolio endpoints.' },
  { name: 'Spring Boot 3.4', role: 'REST API Server', category: 'Backend', detail: 'Serves /api/profile, /api/projects, /api/skills, /api/hobbies, /api/specs, and validated POST /api/contact.' },
  { name: 'Web Audio API', role: 'Synthesized SFX', category: 'Audio', detail: 'Lightweight zero-asset ambient ocean breeze, sail click, dock chime, and radar ping sounds.' },
  { name: 'Neobrutalist CSS', role: 'Sticker Design System', category: 'Design', detail: 'Exact warm cream #f2eee5, graphite #23252a ink, 3px borders, offset shadows, and zero external web fonts for instant paint.' },
  { name: 'Graceful Fallback', role: 'Resilience & A11y', category: 'Architecture', detail: 'Complete readable list & case study views work seamlessly offline, with reduced motion, or without running the backend.' }
];
