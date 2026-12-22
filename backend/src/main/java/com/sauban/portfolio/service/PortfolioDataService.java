package com.sauban.portfolio.service;

import com.sauban.portfolio.model.PortfolioModels.*;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class PortfolioDataService {

    private final Profile profile;
    private final List<Project> projects;
    private final SkillsPayload skills;
    private final List<HobbyStop> hobbies;
    private final List<TechSpec> specs;

    public PortfolioDataService() {
        List<ExperienceItem> highlights = List.of(
                new ExperienceItem(
                        "Full Stack Developer Intern",
                        "KodNest Technologies",
                        "Bengaluru, India",
                        "2025 – 2026",
                        "Internship",
                        "Intensive Java & Python full-stack engineering training covering Spring Boot REST APIs, Angular/TypeScript frontends, SQL, DSA, and manual testing.",
                        "#1e5ba8"
                ),
                new ExperienceItem(
                        "B.Tech in Computer Science & Engineering",
                        "RVS College of Engineering & Technology (RVSCET)",
                        "Jamshedpur, India",
                        "2022 – 2026",
                        "Education",
                        "Built full-stack web apps, a college Certificate Verification System, and foundational software in Java, C, and JavaScript.",
                        "#22744a"
                ),
                new ExperienceItem(
                        "Java + Spring Boot Backend Architecture",
                        "Core Specialty",
                        "REST APIs · Security · AI",
                        "Spring Boot 3",
                        "Focus",
                        "Designing scalable Spring Boot microservices with Spring Security (JWT/OAuth2), Spring Data JPA, MySQL, Docker, and Spring AI (Gemini).",
                        "#e2661b"
                ),
                new ExperienceItem(
                        "Angular + TypeScript Frontends",
                        "Core Specialty",
                        "SPA · RxJS · Three.js",
                        "Modern Web",
                        "Focus",
                        "Building responsive, strongly typed Angular & TypeScript web applications with reactive state management, clean architecture, and interactive 3D UIs.",
                        "#edb32a"
                )
        );

        this.profile = new Profile(
                "Sauban Adil Khan",
                "SAK",
                "Sauban Adil Khan, full-stack engineer",
                "Building scalable Java Spring Boot backends & Angular experiences!",
                "Java Full Stack Developer based in Bengaluru, India with a B.Tech in Computer Science from RVSCET Jamshedpur (2022–2026) and Full Stack internship experience at KodNest Technologies. I craft reliable Spring Boot APIs, Angular & TypeScript interfaces, and AI-powered web applications.",
                "Bengaluru, India",
                "🎯",
                "/assets/sauban-avatar.svg",
                "https://github.com/sauban13",
                "https://www.linkedin.com/in/sauban-adil-khan-433114256",
                List.of(
                        new SocialLink("GitHub", "https://github.com/sauban13", "github"),
                        new SocialLink("LinkedIn", "https://www.linkedin.com/in/sauban-adil-khan-433114256", "linkedin")
                ),
                highlights
        );

        this.projects = List.of(
                new Project(
                        "resume-analyser-ai",
                        1,
                        "AI Resume Analyser",
                        "Resume Analyser",
                        "AI-powered full-stack resume analysis platform built with Spring Boot 3.5, Spring AI (Google Gemini), JWT/OAuth2, MySQL, and Docker.",
                        "An intelligent full-stack career tool that parses resumes, extracts technical skills, scores ATS compatibility, recommends tailored improvements using Google Gemini via Spring AI, and fetches matching jobs through the Adzuna API. Features Google Sign-In OAuth2, JWT authentication, Brevo email verification, password reset flows, and containerized deployment.",
                        "Bengaluru, India",
                        2026,
                        "Full Stack Development",
                        "Full Stack",
                        "Java",
                        List.of("Java", "Spring Boot", "Spring AI", "MySQL", "Spring Security", "Docker", "JavaScript", "Maven"),
                        "https://github.com/sauban13/Resume-Analyser-",
                        null,
                        "/assets/project-resume-analyser.svg",
                        "#1e5ba8",
                        "RA",
                        List.of(
                                "Integrated Google Gemini via Spring AI 1.0.1 for structured resume critiques and skill gap analysis",
                                "Implemented dual authentication with Google OAuth2 Sign-In, JWT tokens, and email verification via Brevo API",
                                "Connected Adzuna Jobs API for live role recommendations based on extracted resume skills",
                                "Containerized with Dockerfile and Maven for repeatable cloud deployment on Render"
                        ),
                        new IslandCoord(0, -18, "#4f9a5b", "#1e5ba8", "tower")
                ),
                new Project(
                        "sauban-3d-portfolio",
                        2,
                        "Interactive 3D Portfolio",
                        "3D Portfolio",
                        "This exact neobrutalist sticker-book portfolio engineered with Angular, TypeScript, Three.js, and a Java Spring Boot REST API.",
                        "A playful multi-world 3D portfolio featuring an archipelago of project islands, an underwater skills reef with glowing jellyfish, and a waterfront hobbies promenade—complete with a custom procedural 3D avatar modeled after my real photo, radar navigation with autopilot, Web Audio sound effects, and a clean accessible list view backed by Spring Boot.",
                        "Bengaluru, India",
                        2026,
                        "Design + Full Stack",
                        "Full Stack",
                        "TypeScript",
                        List.of("Angular", "TypeScript", "Three.js", "Java", "Spring Boot", "REST API", "HTML", "CSS"),
                        "https://github.com/sauban13",
                        null,
                        "/assets/project-portfolio-3d.svg",
                        "#edb32a",
                        "SP",
                        List.of(
                                "Built three interactive Three.js 3D worlds with adaptive quality tiers and keyboard/touch controls",
                                "Designed a procedural low-poly 3D avatar matching my glasses, wavy side-parted hair, beard, and navy check shirt",
                                "Powered project, skill, and contact workflows with a validated Java 17 + Spring Boot 3.4 REST API"
                        ),
                        new IslandCoord(18, -10, "#5fa65a", "#edb32a", "lighthouse")
                ),
                new Project(
                        "desi-etsy",
                        3,
                        "Desi-Etsy Marketplace",
                        "Desi-Etsy",
                        "Full-stack artisan e-commerce marketplace inspired by Etsy for South Asian handcrafted goods with Stripe checkout and admin dashboard.",
                        "A complete multi-role marketplace built for discovering and selling South Asian artisan products. Includes user auth, product catalog search & filtering, shopping cart, Stripe payment checkout, order tracking, profile management, Multer image uploads, Nodemailer email alerts, and a full seller/admin management panel.",
                        "India",
                        2026,
                        "Full Stack Development",
                        "Full Stack",
                        "JavaScript",
                        List.of("React", "Node.js", "Express", "MongoDB", "Stripe", "TailwindCSS", "JWT"),
                        "https://github.com/sauban13/Desi-Etsy-",
                        null,
                        "/assets/project-desi-etsy.svg",
                        "#e2661b",
                        "DE",
                        List.of(
                                "Built complete storefront, cart, Stripe checkout flow, and order confirmation emails with Nodemailer",
                                "Implemented JWT & Bcrypt authentication with role-based admin inventory management",
                                "Styled responsive artisan cards and animations using TailwindCSS, Framer Motion, and React Slick"
                        ),
                        new IslandCoord(-19, -9, "#6aa84f", "#e2661b", "market")
                ),
                new Project(
                        "certificate-verification-system",
                        4,
                        "Certificate Verification System",
                        "Cert Verify",
                        "Tamper-evident digital certificate generation, storage, and instant verification portal built for RVSCET Jamshedpur.",
                        "Designed to replace manual paper-based academic verification at RVS College of Engineering & Technology. Authorized admins generate and store digital certificates in Firebase while students and employers can instantly download and verify authenticity online.",
                        "Jamshedpur, India",
                        2026,
                        "Design + Development",
                        "Web Apps",
                        "React",
                        List.of("React", "TypeScript", "Firebase", "TailwindCSS", "Vite", "Vercel"),
                        "https://github.com/sauban13/Certificate-Verification-System-",
                        "https://certificate-verification-system-eight.vercel.app/",
                        "/assets/project-certificate-verifier.svg",
                        "#22744a",
                        "CV",
                        List.of(
                                "Live production deployment hosted on Vercel for RVSCET certificate verification",
                                "Cloud Firestore, Storage, and Authentication back instant tamper-evident lookups",
                                "Clean responsive verification UI with zero-friction lookup workflow"
                        ),
                        new IslandCoord(22, 12, "#4a9160", "#22744a", "hall")
                ),
                new Project(
                        "connect-4dot-game",
                        5,
                        "Connect 4-Dot AI Game",
                        "Connect 4",
                        "Interactive browser Connect Four game featuring both local two-player mode and an intelligent AI opponent.",
                        "A crisp, responsive web implementation of the classic Connect Four strategy game with win-direction detection across rows, columns, and diagonals, animated piece drops, turn tracking, and a solo play-vs-AI mode.",
                        "Jamshedpur, India",
                        2024,
                        "Frontend Development",
                        "Frontend",
                        "JavaScript",
                        List.of("JavaScript", "HTML", "CSS"),
                        "https://github.com/sauban13/connect-4Dot-game",
                        null,
                        "/assets/project-connect4.svg",
                        "#1e5ba8",
                        "C4",
                        List.of(
                                "Supports both head-to-head local multiplayer and computer AI opponent modes",
                                "Accurate 4-in-a-row win detection for horizontal, vertical, and diagonal combinations"
                        ),
                        new IslandCoord(-23, 14, "#579e5e", "#1e5ba8", "arcade")
                ),
                new Project(
                        "blog-website",
                        6,
                        "Interactive Blog Platform",
                        "Blog Web",
                        "Clean multi-page blogging site supporting article reading views and dynamic new-post publishing.",
                        "A multi-page web publishing platform featuring a homepage feed, individual article reader views, and a dedicated post composer interface with responsive CSS layout and modular JavaScript.",
                        "Jamshedpur, India",
                        2024,
                        "Frontend Development",
                        "Web Apps",
                        "CSS",
                        List.of("HTML", "CSS", "JavaScript"),
                        "https://github.com/sauban13/Blog-website",
                        null,
                        "/assets/project-blog.svg",
                        "#e2661b",
                        "BW",
                        List.of(
                                "Dedicated reader and post-creation views with consistent editorial styling",
                                "Modular JavaScript handlers powering post rendering and navigation"
                        ),
                        new IslandCoord(10, 27, "#63a358", "#d97736", "cottage")
                ),
                new Project(
                        "registration-form",
                        7,
                        "Registration & Auth Form",
                        "Auth Form",
                        "Full-stack user login and registration flow connecting frontend validation to MongoDB storage.",
                        "A practical authentication module demonstrating form validation, password handling, and MongoDB database persistence with clean responsive HTML, CSS, and JavaScript.",
                        "Jamshedpur, India",
                        2024,
                        "Full Stack Development",
                        "Web Apps",
                        "JavaScript",
                        List.of("JavaScript", "MongoDB", "HTML", "CSS"),
                        "https://github.com/sauban13/Registration-form",
                        null,
                        "/assets/project-auth.svg",
                        "#22744a",
                        "RF",
                        List.of(
                                "Client-side validation paired with MongoDB document persistence",
                                "Smooth toggle between Sign Up and Sign In user flows"
                        ),
                        new IslandCoord(-12, 29, "#529b5b", "#22744a", "kiosk")
                ),
                new Project(
                        "atm-interface",
                        8,
                        "Java ATM Interface",
                        "ATM Java",
                        "Core Java banking simulator implementing PIN verification, deposits, withdrawals, transfers, and transaction history.",
                        "An object-oriented Java application modeling real-world ATM banking operations including account balance tracking, safe input validation, transaction ledger history, and modular service logic.",
                        "Jamshedpur, India",
                        2024,
                        "Software Development",
                        "Java & C",
                        "Java",
                        List.of("Java"),
                        "https://github.com/sauban13/ATM-Interface",
                        null,
                        "/assets/project-java-atm.svg",
                        "#1e5ba8",
                        "AT",
                        List.of(
                                "Clean OOP design modeling banking workflows in Core Java",
                                "Handles balance checks, deposits, withdrawals, and invalid-input guards"
                        ),
                        new IslandCoord(33, -3, "#4d9857", "#1e5ba8", "bank")
                ),
                new Project(
                        "contact-management",
                        9,
                        "Contact Management System",
                        "Contacts C",
                        "Fast procedural C program for adding, searching, editing, and deleting structured contact records.",
                        "A systems-programming exercise in C demonstrating file-backed or structured record management with full CRUD operations (create, list, search, update, delete) and clean CLI menus.",
                        "Jamshedpur, India",
                        2024,
                        "Software Development",
                        "Java & C",
                        "C",
                        List.of("C"),
                        "https://github.com/sauban13/Contact-management",
                        null,
                        "/assets/project-c-contacts.svg",
                        "#23252a",
                        "CM",
                        List.of(
                                "Implements full CRUD operations over structured contact records in C",
                                "Fast terminal menu interface with clean search and update flows"
                        ),
                        new IslandCoord(-34, -2, "#5b9e59", "#3a4556", "kiosk")
                ),
                new Project(
                        "temperature-converter",
                        10,
                        "Java Temperature Converter",
                        "Temp Conv",
                        "Precision Java utility converting cleanly across Celsius, Fahrenheit, and Kelvin scales.",
                        "A foundational Java utility reinforcing clean control flow, numeric precision, formula encapsulation, and user-friendly input prompts across all three major temperature scales.",
                        "Jamshedpur, India",
                        2024,
                        "Software Development",
                        "Java & C",
                        "Java",
                        List.of("Java"),
                        "https://github.com/sauban13/Temperature-converter",
                        null,
                        "/assets/project-temp.svg",
                        "#e2661b",
                        "TC",
                        List.of(
                                "Accurate bidirectional conversions across Celsius, Fahrenheit, and Kelvin",
                                "Simple, readable Java architecture built for maintainability"
                        ),
                        new IslandCoord(2, -37, "#64a75c", "#e2661b", "tower")
                ),
                new Project(
                        "to-do-list-and-calc",
                        11,
                        "To-Do List & Calculator Suite",
                        "Task & Calc",
                        "Everyday productivity web mini-apps featuring persistent task tracking and an expression calculator.",
                        "Combines two crisp vanilla web utilities from my GitHub profile: To-Do-List for organizing daily tasks cleanly, and calci-project for fast arithmetic evaluation with graceful error handling.",
                        "Jamshedpur, India",
                        2024,
                        "Frontend Development",
                        "Frontend",
                        "HTML",
                        List.of("HTML", "CSS", "JavaScript"),
                        "https://github.com/sauban13/To-Do-List",
                        null,
                        "/assets/project-todo.svg",
                        "#edb32a",
                        "TD",
                        List.of(
                                "Task creation, completion toggles, and deletion with crisp CSS feedback",
                                "Includes calci-project arithmetic calculator with error handling"
                        ),
                        new IslandCoord(-29, 27, "#56a05e", "#edb32a", "cottage")
                )
        );

        List<ExperienceItem> plaques = List.of(
                new ExperienceItem("KodNest Technologies", "Full Stack Developer Intern", "Bengaluru", "2025–2026", "Experience", "Java & Spring Boot, Angular, TypeScript, SQL, DSA & Testing", "#1e5ba8"),
                new ExperienceItem("RVSCET Jamshedpur", "B.Tech Computer Science", "Jamshedpur", "2022–2026", "Education", "Core CS, OOP, DBMS, Web Development & Software Engineering", "#22744a"),
                new ExperienceItem("AI Resume Analyser", "Flagship Spring Boot Project", "Java 21 + Gemini", "2026", "Project", "Spring AI, OAuth2 Google Sign-In, JWT, MySQL & Docker", "#e2661b"),
                new ExperienceItem("Desi-Etsy Marketplace", "Full-Stack E-Commerce", "MERN + Stripe", "2026", "Project", "Artisan marketplace with Stripe checkout & admin dashboard", "#edb32a"),
                new ExperienceItem("Certificate Verification", "RVSCET Digital Portal", "React + Firebase", "2026", "Project", "Live Vercel app replacing manual paper verification", "#22744a"),
                new ExperienceItem("Java + Angular Stack", "Primary Engineering Focus", "Full Stack", "2026", "Stack", "Clean REST APIs, typed SPAs, and interactive web apps", "#1e5ba8")
        );

        List<SkillCategory> categories = List.of(
                new SkillCategory("frontend", "Frontend (Angular & TypeScript)", "#edb32a", List.of(
                        new SkillItem("Angular", "frontend", "Core", "#dd0031", "angular"),
                        new SkillItem("TypeScript", "frontend", "Core", "#3178c6", "typescript"),
                        new SkillItem("RxJS", "frontend", "Proficient", "#b7178c", "rxjs"),
                        new SkillItem("Three.js", "frontend", "Creative", "#23252a", "threejs"),
                        new SkillItem("HTML5", "frontend", "Core", "#e34f26", "html"),
                        new SkillItem("CSS3 / SCSS", "frontend", "Core", "#1572b6", "css"),
                        new SkillItem("JavaScript (ES6+)", "frontend", "Core", "#f7df1e", "javascript"),
                        new SkillItem("React", "frontend", "Proficient", "#087ea4", "react"),
                        new SkillItem("TailwindCSS", "frontend", "Proficient", "#06b6d4", "tailwind")
                )),
                new SkillCategory("backend", "Backend (Java & Spring Boot)", "#1e5ba8", List.of(
                        new SkillItem("Java (17/21)", "backend", "Core", "#e76f00", "java"),
                        new SkillItem("Spring Boot", "backend", "Core", "#6db33f", "springboot"),
                        new SkillItem("Spring Security", "backend", "Proficient", "#6db33f", "security"),
                        new SkillItem("Spring Data JPA", "backend", "Core", "#599e2d", "jpa"),
                        new SkillItem("REST APIs", "backend", "Core", "#1e5ba8", "api"),
                        new SkillItem("Hibernate", "backend", "Proficient", "#59666c", "hibernate"),
                        new SkillItem("Python & Django", "backend", "Proficient", "#3776ab", "python"),
                        new SkillItem("Node.js & Express", "backend", "Proficient", "#339933", "node")
                )),
                new SkillCategory("data", "Data & Persistence", "#22744a", List.of(
                        new SkillItem("MySQL", "data", "Core", "#4479a1", "mysql"),
                        new SkillItem("SQL", "data", "Core", "#00618a", "sql"),
                        new SkillItem("MongoDB", "data", "Proficient", "#47a248", "mongodb"),
                        new SkillItem("Firebase Firestore", "data", "Proficient", "#f5820d", "firebase")
                )),
                new SkillCategory("ai", "AI & Cloud Integrations", "#e2661b", List.of(
                        new SkillItem("Spring AI", "ai", "Proficient", "#6db33f", "ai"),
                        new SkillItem("Google Gemini API", "ai", "Proficient", "#1e5ba8", "gemini"),
                        new SkillItem("OAuth2 & JWT", "ai", "Core", "#23252a", "lock"),
                        new SkillItem("Stripe Checkout", "ai", "Proficient", "#635bff", "stripe")
                )),
                new SkillCategory("devops", "Build, DevOps & Tools", "#3b6e8c", List.of(
                        new SkillItem("Maven", "devops", "Core", "#c71a36", "maven"),
                        new SkillItem("Docker", "devops", "Proficient", "#2496ed", "docker"),
                        new SkillItem("Git & GitHub", "devops", "Core", "#23252a", "git"),
                        new SkillItem("Vercel & Render", "devops", "Proficient", "#23252a", "cloud"),
                        new SkillItem("Postman", "devops", "Core", "#ff6c37", "postman")
                )),
                new SkillCategory("mobile", "Mobile & Foundations", "#7d4f9c", List.of(
                        new SkillItem("Flutter / Dart", "mobile", "Learning", "#02569b", "flutter"),
                        new SkillItem("C Programming", "mobile", "Proficient", "#5c6bc0", "c"),
                        new SkillItem("Manual Testing", "mobile", "Proficient", "#22744a", "check"),
                        new SkillItem("OOP & DSA", "mobile", "Core", "#edb32a", "dsa")
                ))
        );

        this.skills = new SkillsPayload(plaques, categories);

        this.hobbies = List.of(
                new HobbyStop("java-craft", "Backend Craft", "Spring Boot", "Deep-diving into Spring Boot 3 internals, security filters, clean layered architecture, and high-throughput REST APIs.", "#1e5ba8", -10, -8),
                new HobbyStop("angular-ui", "UI & Motion", "Angular + TS", "Exploring Angular signals, reactive forms, neobrutalist design systems, and real-time Three.js 3D experiences on the web.", "#dd0031", 10, -8),
                new HobbyStop("ai-builds", "AI Experiments", "Spring AI", "Pairing Java services with Google Gemini and modern LLMs to automate tedious workflows like resume scoring and job matching.", "#e2661b", -12, 8),
                new HobbyStop("open-source", "Shipping Code", "GitHub sauban13", "Learning in public by shipping real projects—from C contact managers and Java ATMs to deployed React & Spring Boot platforms.", "#23252a", 12, 8),
                new HobbyStop("coffee-bengaluru", "Bengaluru Café Life", "Filter Coffee", "Late-evening coding sessions powered by strong filter coffee, discovering tech meetups, and sketching new product ideas.", "#edb32a", 0, -16),
                new HobbyStop("rvscet-roots", "Jamshedpur Roots", "RVSCET '26", "Grateful for the engineering foundation, campus collaborations, and problem-solving habits built during my B.Tech years.", "#22744a", 0, 15)
        );

        this.specs = List.of(
                new TechSpec("Angular 20", "Frontend SPA Framework", "Frontend", "Standalone components, signals, lazy routing, and strict TypeScript architecture."),
                new TechSpec("TypeScript", "Static Typing & Safety", "Frontend", "Strongly typed models shared across the 3D engine, API service, and UI components."),
                new TechSpec("Three.js", "Interactive 3D Engine", "Graphics", "Three WebGL worlds, custom ocean water shader, procedural Sauban avatar, radar map, and adaptive quality tiers."),
                new TechSpec("Java 17", "Backend Runtime", "Backend", "LTS runtime powering clean immutable records, validation, and RESTful portfolio endpoints."),
                new TechSpec("Spring Boot 3.4", "REST API Server", "Backend", "Serves /api/profile, /api/projects, /api/skills, /api/hobbies, /api/specs, and validated POST /api/contact."),
                new TechSpec("Web Audio API", "Synthesized SFX", "Audio", "Lightweight zero-asset ambient ocean breeze, sail click, dock chime, and radar ping sounds."),
                new TechSpec("Neobrutalist CSS", "Sticker Design System", "Design", "Exact warm cream #f2eee5, graphite #23252a ink, 3px borders, offset shadows, and zero external web fonts for instant paint."),
                new TechSpec("Graceful Fallback", "Resilience & A11y", "Architecture", "Complete readable list & case study views work seamlessly offline, with reduced motion, or without running the backend.")
        );
    }

    public Profile getProfile() {
        return profile;
    }

    public List<Project> getProjects(String category) {
        if (category == null || category.isBlank() || category.equalsIgnoreCase("All")) {
            return projects;
        }
        return projects.stream()
                .filter(p -> p.category().equalsIgnoreCase(category))
                .toList();
    }

    public Optional<Project> getProjectBySlug(String slug) {
        return projects.stream()
                .filter(p -> p.slug().equalsIgnoreCase(slug))
                .findFirst();
    }

    public SkillsPayload getSkills() {
        return skills;
    }

    public List<HobbyStop> getHobbies() {
        return hobbies;
    }

    public List<TechSpec> getSpecs() {
        return specs;
    }
}
